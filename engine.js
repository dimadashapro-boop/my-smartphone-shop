/* engine.js */
const State = {
    puzzle: { screen:null, cpu:null, ram:null, camera:null, battery:null },
    maxPrice: null, filtered: [], cart: JSON.parse(localStorage.getItem("sp_cart")||"[]"),
    seed: 42, theme: localStorage.getItem("sp_theme")||"light", chatHistory: []
};

// Детерминированный RNG
function rng(a){return function(){a=a+0x6D2B79F5|0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function pick(arr, r){const total=arr.reduce((s,x)=>typeof x==='object'?s+x.w:s+1,0);let v=r()*total;for(const i of arr){v-=typeof i==='object'?i.w:1;if(v<=0)return typeof i==='object'?i.t:i}return arr[arr.length-1]}
function botSay(tpl, vars={}){
    const r=rng(State.seed+State.chatHistory.length);
    let txt = Array.isArray(tpl) ? pick(tpl, r) : tpl;
    for(const k in vars) txt=txt.replace(`{${k}}`,vars[k]);
    return txt;
}

// Жесткие правила
const RULES = {
    screen:{label:"Частота экрана",apply:(l,v)=>{if(!v)return{l};const o=l.filter(p=>p.refresh>=v);return{l:o,reason:o.length?null:`нужно ≥${v} Гц`}}},
    cpu:{label:"Процессор",apply:(l,v)=>{if(!v)return{l};const o=l.filter(p=>p.cpu===v);return{l:o,reason:o.length?null:`нет CPU «${v}»`}}},
    ram:{label:"Память",apply:(l,v)=>{if(!v)return{l};const s=DB.puzzle.ram.find(r=>r.value===v);if(!s)return{l};const o=l.filter(p=>p.ram>=s.ram&&p.storage>=s.storage);return{l:o,reason:o.length?null:`нет ≥${s.ram}/${s.storage}`}}},
    camera:{label:"Камера",apply:(l,v)=>{if(!v)return{l};const t={basic:0,ois:1,tele:2};const o=l.filter(p=>t[p.camera]>=t[v]);return{l:o,reason:o.length?null:`нет камеры «${v}»`}}},
    battery:{label:"Батарея",apply:(l,v)=>{if(!v)return{l};const o=l.filter(p=>p.battery>=v);return{l:o,reason:o.length?null:`нет батареи ≥${v}`}}},
    price:{label:"Бюджет",apply:(l,v)=>{if(!v)return{l};const o=l.filter(p=>p.price<=v);return{l:o,reason:o.length?null:`в бюджете до ${v}₴ пусто`}}}
};

function applyRules(sourceList) {
    const log=[]; let list=[...sourceList]; const total=list.length;
    for(const k in RULES){
        const v=k==="price"?State.maxPrice:State.puzzle[k]; const before=list.length;
        const res=RULES[k].apply(list,v); list=res.list;
        if(v!=null) log.push({rule:RULES[k].label,value:k==="price"?`≤${v}₴`:v,cut:before-list.length,conflict:res.reason});
    }
    State.filtered=list; return {log,total,cut:total-list.length,left:list.length};
}

// Парсер чата
function parseChat(text) {
    const t=text.toLowerCase(); const ch={}; let sp=[];
    const hz=t.match(/(\d{2,3})\s*гц/); 
    if(hz){const v=parseInt(hz[1]);const a=[60,90,120,144];ch.screen=a.reduce((c,b)=>Math.abs(b-v)<Math.abs(c-v)?b:c);sp.push(`экран ${ch.screen} Гц`)}
    
    if(/\b(флагман|топ|мощн|про)\b/.test(t)){ch.cpu="flagship";sp.push("флагманский CPU")}
    else if(/\b(средн|норм|офис)\b/.test(t)){ch.cpu="mid";sp.push("средний CPU")}
    else if(/\b(базов|прост|дешево)\b/.test(t)){ch.cpu="basic";sp.push("базовый CPU")}
    
    const rm=t.match(/(\d{1,2})\s*[\/\\]\s*(\d{2,4})/);
    if(rm){const k=`${rm[1]}/${rm[2]}`;if(DB.puzzle.ram.find(r=>r.value===k)){ch.ram=k;sp.push(`память ${k}`)}}
    
    if(/\b(телевик|зум|портрет)\b/.test(t)){ch.camera="tele";sp.push("камера с телевиком")}
    else if(/\b(стабилиз|оис|видео)\b/.test(t)){ch.camera="ois";sp.push("камера с ОИС")}
    else if(/\b(камер|фото|снимать)\b/.test(t)&&!ch.camera){ch.camera="ois";sp.push("хорошая камера")}
    
    const bat=t.match(/(\d{4})\s*(мач|ma)/);
    if(bat){const v=parseInt(bat[1]);const a=[3000,4000,4500,5000,6000];ch.battery=a.reduce((c,b)=>Math.abs(b-v)<Math.abs(c-v)?b:c);sp.push(`батарея ${ch.battery} мАч`)}
    
    const pr=t.match(/до\s*(\d{2,6})\s*(грн|тыс|₴)?/);
    if(pr){let p=parseInt(pr[1]);if(pr[2]==="тыс"||(p<1000&&!pr[2]))p*=1000;if(p>=2000){State.maxPrice=p;sp.push(`бюджет до ${p}₴`)}}
    
    return {changes:ch, spoken:sp};
}

function suggestAlt(k) {
    const idx={screen:[60,90,120,144],cpu:["basic","mid","flagship"],ram:["4/64","6/128","8/256","12/256","12/512","16/512"],camera:["basic","ois","tele"],battery:[3000,4000,4500,5000,6000]}[k];
    const cur=State.puzzle[k]; const i=idx.indexOf(cur);
    if(i>0){const l=idx[i-1];const o=DB.puzzle[k].find(x=>x.value===l);return o?o.label:l}
    return "сбросить это условие";
}
