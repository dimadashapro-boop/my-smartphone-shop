/* main.js */
document.addEventListener('DOMContentLoaded', () => {
    // Тема
    document.documentElement.setAttribute('data-theme', State.theme);
    const themeBtn = document.getElementById('themeToggle');
    if(themeBtn) {
        themeBtn.textContent = State.theme==='dark'?'☀️':'🌙';
        themeBtn.onclick = () => {
            State.theme = State.theme==='dark'?'light':'dark';
            document.documentElement.setAttribute('data-theme', State.theme);
            themeBtn.textContent = State.theme==='dark'?'☀️':'🌙';
            localStorage.setItem('sp_theme', State.theme);
        };
    }

    // Живой фон
    const canvas = document.getElementById('live-bg');
    if(canvas) {
        const ctx = canvas.getContext('2d');
        let w,h, blobs=[];
        function resizeBg(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight;}
        window.addEventListener('resize', resizeBg); resizeBg();
        
        for(let i=0;i<5;i++) blobs.push({x:Math.random()*w,y:Math.random()*h,r:100+Math.random()*200,dx:(Math.random()-0.5)*0.5,dy:(Math.random()-0.5)*0.5,c:['#6366f1','#ec4899','#10b981','#f59e0b','#8b5cf6'][i]});
        
        function drawBg(){
            ctx.clearRect(0,0,w,h);
            blobs.forEach(b=>{
                b.x+=b.dx; b.y+=b.dy;
                if(b.x<-b.r)b.x=w+b.r; if(b.x>w+b.r)b.x=-b.r;
                if(b.y<-b.r)b.y=h+b.r; if(b.y>h+b.r)b.y=-b.r;
                const g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);
                g.addColorStop(0, b.c+'40'); g.addColorStop(1, b.c+'00');
                ctx.fillStyle=g; ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,Math.PI*2); ctx.fill();
            });
            requestAnimationFrame(drawBg);
        }
        drawBg();
    }

    // Рендер аккордеонов
    function renderControls() {
        const wrap = document.getElementById('controls');
        if(!wrap) return;
        wrap.innerHTML='';
        const groups = [
            {k:'screen',t:'📺 Экран',opts:DB.puzzle.screen},
            {k:'cpu',t:'⚡ Процессор',opts:DB.puzzle.cpu},
            {k:'ram',t:'💾 Память',opts:DB.puzzle.ram},
            {k:'camera',t:'📷 Камера',opts:DB.puzzle.camera},
            {k:'battery',t:'🔋 Батарея',opts:DB.puzzle.battery}
        ];
        groups.forEach(g=>{
            const acc=document.createElement('div');
            acc.className='accordion'+(State.puzzle[g.k]!=null?' open':'');
            acc.innerHTML=`<div class="acc-header"><span>${g.t}</span><span class="acc-arrow">▼</span></div><div class="acc-body"><div class="options-grid"></div></div>`;
            const row=acc.querySelector('.options-grid');
            g.opts.forEach(o=>{
                const b=document.createElement('button');
                b.className='opt-btn'+(State.puzzle[g.k]===o.value?' active':'');
                b.textContent=o.label;
                b.onclick=(e)=>{
                    e.stopPropagation();
                    State.puzzle[g.k]=State.puzzle[g.k]===o.value?null:o.value;
                    refreshAll('puzzle'); renderControls();
                };
                row.appendChild(b);
            });
            acc.querySelector('.acc-header').onclick=()=>acc.classList.toggle('open');
            wrap.appendChild(acc);
        });
    }

    // Рендер каталога
    function renderCatalog() {
        const grid=document.getElementById('catalog');
        const count=document.getElementById('count');
        if(!grid) return;
        grid.innerHTML='';
        if(State.filtered.length===0){
            grid.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-dim)">😕 Ничего не найдено. Ослабьте фильтры.</div>';
            count.textContent='0'; return;
        }
        count.textContent=State.filtered.length;
        State.filtered.forEach(p=>{
            const c=document.createElement('div'); c.className='card';
            const cl={basic:'Основная',ois:'ОИС',tele:'Телевик'}[p.camera];
            const pl={basic:'Базовый',mid:'Средний',flagship:'Флагман'}[p.cpu];
            c.innerHTML=`<div class="card-img">${p.emoji}</div><div class="card-name">${p.name}</div><div class="card-specs">${p.refresh||''} Гц · ${pl}<br>${p.ram}/${p.storage} ГБ · ${cl}<br>${p.battery||''} мАч</div><div class="card-footer"><div class="card-price">${p.price.toLocaleString()} ₴</div><button class="card-add" data-id="${p.id}">В корзину</button></div>`;
            c.querySelector('.card-add').onclick=e=>{e.stopPropagation();addToCart(p.id)};
            c.onclick=()=>addMsg('bot',`${p.name} — отличный выбор! ${p.refresh||''} Гц, ${pl}, ${cl}. Цена: ${p.price.toLocaleString()} ₴.`);
            grid.appendChild(c);
        });
    }

    // Обновление всего
    function refreshAll(src) {
        const res=applyRules(window.currentList || DB.phones);
        renderCatalog();
        const priceTag=document.getElementById('price');
        if(priceTag) {
            let sum=0;
            for(const k in State.puzzle){const v=State.puzzle[k];if(!v)continue;const o=DB.puzzle[k].find(x=>x.value===v);if(o)sum+=o.price;}
            priceTag.textContent=sum.toLocaleString()+' ₴';
        }
        
        // Обновление 3D цвета под CPU
        const colors={basic:0x4b5563,mid:0x10b981,flagship:0x8b5cf6};
        if(typeof update3DColor==='function') update3DColor(colors[State.puzzle.cpu]||0x4b5563);

        // Ответ бота при клике по пазлу
        if(src==='puzzle') {
            const v=State.puzzle.screen||State.puzzle.cpu||State.puzzle.ram||State.puzzle.camera||State.puzzle.battery;
            if(v) {
                // Находим какое правило сработало последним
                const lastRule=res.log[res.log.length-1];
                if(lastRule && lastRule.conflict) {
                    addMsg('bot',`${botSay(DB.dict.acks)} ${botSay(DB.dict.conflictExplain,{rule:lastRule.rule})} ${botSay(DB.dict.alternatives,{alt:suggestAlt(Object.keys(State.puzzle).find(k=>State.puzzle[k]===v)||'cpu')})}`);
                } else if(res.left>0) {
                    addMsg('bot',`${botSay(DB.dict.acks)} ${botSay(DB.dict.connectors)} ${res.left} моделей. Топ — ${State.filtered[0].name}.`);
                } else {
                    addMsg('bot',botSay(DB.dict.noMatch));
                }
            }
        }
    }

    // Чат
    function addMsg(w,t) {
        const wr=document.getElementById('chat-msgs');
        if(!wr) return;
        const d=document.createElement('div'); d.className='msg '+w; d.textContent=t;
        wr.appendChild(d); wr.scrollTop=wr.scrollHeight;
        State.chatHistory.push({w,t});
    }

    function handleChat(text) {
        if(!text.trim()) return;
        addMsg('user',text);
        const {changes,spoken}=parseChat(text); let applied=0;
        for(const k in changes){if(State.puzzle[k]!==changes[k]){State.puzzle[k]=changes[k];applied++}}
        
        if(applied>0){
            refreshAll('chat'); renderControls();
            addMsg('bot',`${botSay(DB.dict.acks)} ${spoken.join(', ')}. ${botSay(DB.dict.connectors)} ${State.filtered.length} моделей.`);
            if(State.filtered.length===0) addMsg('bot',botSay(DB.dict.noMatch));
        } else {
            // Логика ответов бота
            if(/привет|здрав|добр|хай/.test(text)) addMsg('bot',botSay(DB.dict.greetings));
            else if(/сброс|очист|заново|reset/.test(text)) {
                State.puzzle={screen:null,cpu:null,ram:null,camera:null,battery:null}; State.maxPrice=null;
                refreshAll(); renderControls(); addMsg('bot','Сбросил все правила.');
            }
            else if(/совет|подскаж|лайфхак/.test(text)) addMsg('bot',botSay(DB.dict.tips));
            else if(/неожидан|факт|интересн|знал/.test(text)) addMsg('bot',botSay(DB.dict.unexpected));
            else addMsg('bot','Попробуйте конкретнее: частота (120 гц), память (8/256), камера (стабилизация), батарея (5000) или бюджет (до 30000). Или спросите "неожиданный факт"!');
        }
    }

    // Корзина
    function renderCart() {
        const badge=document.getElementById('cart-badge');
        if(badge) badge.textContent=State.cart.length||'';
        const content=document.getElementById('cart-content');
        if(!content) return;
        if(State.cart.length===0){content.innerHTML='<div style="text-align:center;padding:40px;color:var(--text-dim)">Корзина пуста</div>';return}
        let t=0;
        content.innerHTML=State.cart.map((id,i)=>{
            const p=(window.currentList||DB.phones).find(x=>x.id===id); if(!p)return''; t+=p.price;
            return`<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)"><div><div style="font-weight:600">${p.emoji} ${p.name}</div><div style="color:var(--accent);font-weight:700">${p.price.toLocaleString()} ₴</div></div><button onclick="rmCart(${i})" style="background:none;border:none;color:#ef4444;cursor:pointer;font-size:18px">×</button></div>`
        }).join('');
        content.innerHTML+=`<div style="margin-top:16px;padding-top:16px;border-top:2px solid var(--border);display:flex;justify-content:space-between;font-size:18px;font-weight:700"><span>Итого:</span><span>${t.toLocaleString()} ₴</span></div>`;
    }
    window.rmCart = (i) => { State.cart.splice(i,1); localStorage.setItem('sp_cart',JSON.stringify(State.cart)); renderCart(); };
    function addToCart(id){State.cart.push(id);localStorage.setItem('sp_cart',JSON.stringify(State.cart));renderCart();toast('Добавлено в корзину')}
    function toast(t){const x=document.getElementById('toast');if(!x)return;x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2000)}

    // Инициализация
    window.currentList = DB.phones; // По умолчанию телефоны
    if(document.getElementById('canvas-container')) init3D('canvas-container');
    renderControls();
    refreshAll();
    
    // Кнопки
    const resetBtn=document.getElementById('reset');
    if(resetBtn) resetBtn.onclick=()=>{State.puzzle={screen:null,cpu:null,ram:null,camera:null,battery:null};State.maxPrice=null;renderControls();refreshAll();addMsg('sys','Правила сброшены')};
    
    const addAllBtn=document.getElementById('add-all');
    if(addAllBtn) addAllBtn.onclick=()=>{
        if(State.filtered.length===0){toast('Нечего добавлять');return}
        State.filtered.forEach(p=>State.cart.push(p.id));
        localStorage.setItem('sp_cart',JSON.stringify(State.cart));renderCart();
        toast(`Добавлено ${State.filtered.length} моделей`);
    };

    const logicBtn=document.getElementById('logic-toggle');
    const logicPanel=document.getElementById('logic-panel');
    if(logicBtn && logicPanel) {
        logicBtn.onclick=()=>logicPanel.classList.toggle('open');
        logicPanel.querySelector('#logic-close').onclick=()=>logicPanel.classList.remove('open');
    }

    const cartBtn=document.getElementById('cart-toggle');
    const cartModal=document.getElementById('cart-modal');
    if(cartBtn && cartModal) {
        cartBtn.onclick=()=>{renderCart();cartModal.classList.add('open')};
        document.getElementById('cart-close').onclick=()=>cartModal.classList.remove('open');
        document.getElementById('cart-checkout').onclick=()=>{
            if(State.cart.length===0){toast('Корзина пуста');return}
            toast('Заказ оформлен! 🎉 Доставка по Одессе');
            State.cart=[];localStorage.setItem('sp_cart',JSON.stringify(State.cart));renderCart();cartModal.classList.remove('open');
        };
        cartModal.onclick=e=>{if(e.target===cartModal)cartModal.classList.remove('open')};
    }

    const chatInput=document.getElementById('chat-input');
    const chatSend=document.getElementById('chat-send');
    if(chatInput && chatSend) {
        chatSend.onclick=()=>{const v=chatInput.value;chatInput.value='';handleChat(v)};
        chatInput.onkeydown=e=>{if(e.key==='Enter')chatSend.click()};
    }

    // Быстрые кнопки
    const quickWrap=document.getElementById('chat-quick');
    if(quickWrap) {
        ["120 гц и хорошая камера","до 30000 гривен","флагман с телевиком","большая батарея 5000 мач","базовый до 15000","неожиданный факт","сброс"].forEach(q=>{
            const b=document.createElement('button');b.className='quick-btn';b.textContent=q;
            b.onclick=()=>handleChat(q);quickWrap.appendChild(b);
        });
    }

    addMsg('bot',botSay(DB.dict.greetings)+' Кликайте по параметрам или пишите в чат. Крутите 3D-модель пальцем!');
});
