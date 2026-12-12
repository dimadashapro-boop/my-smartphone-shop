/* data.js */
const DB = {
    phones: [
        // Бюджетный сегмент (1-10)
        {id:1,name:"Redmi 12C",emoji:"📱",refresh:60,cpu:"basic",ram:4,storage:64,camera:"basic",battery:5000,price:3500},
        {id:2,name:"Realme C51",emoji:"📱",refresh:60,cpu:"basic",ram:4,storage:128,camera:"basic",battery:5000,price:3900},
        {id:3,name:"Samsung A05s",emoji:"📱",refresh:60,cpu:"basic",ram:4,storage:128,camera:"basic",battery:5000,price:4200},
        {id:4,name:"Tecno Spark 10",emoji:"📱",refresh:60,cpu:"basic",ram:8,storage:128,camera:"basic",battery:5000,price:4500},
        {id:5,name:"Infinix Hot 30",emoji:"📱",refresh:90,cpu:"basic",ram:8,storage:128,camera:"basic",battery:5000,price:4800},
        {id:6,name:"Redmi 12",emoji:"📱",refresh:60,cpu:"basic",ram:6,storage:128,camera:"basic",battery:5000,price:4999},
        {id:7,name:"Realme C55",emoji:"📱",refresh:90,cpu:"basic",ram:8,storage:128,camera:"basic",battery:5000,price:6200},
        {id:8,name:"Samsung A15",emoji:"📱",refresh:90,cpu:"basic",ram:6,storage:128,camera:"basic",battery:5000,price:5800},
        {id:9,name:"Moto G54",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:128,camera:"ois",battery:5000,price:6500},
        {id:10,name:"Poco M6 Pro",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:256,camera:"ois",battery:5000,price:7200},
        // Средний сегмент (11-25)
        {id:11,name:"Samsung A25",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:128,camera:"ois",battery:5000,price:8500},
        {id:12,name:"Xiaomi Note 13",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:256,camera:"ois",battery:5000,price:9100},
        {id:13,name:"Realme 11 Pro",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:256,camera:"ois",battery:5000,price:9800},
        {id:14,name:"Samsung A35",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:256,camera:"ois",battery:5000,price:11500},
        {id:15,name:"Nothing CMF 1",emoji:"📱",refresh:120,cpu:"mid",ram:8,storage:128,camera:"basic",battery:5000,price:8900},
        {id:16,name:"Motorola Edge 40",emoji:"📱",refresh:144,cpu:"mid",ram:8,storage:256,camera:"ois",battery:4500,price:12000},
        {id:17,name:"Samsung A55",emoji:"📱",refresh:120,cpu:"mid",ram:12,storage:256,camera:"ois",battery:5000,price:15700},
        {id:18,name:"Xiaomi 13T",emoji:"📱",refresh:144,cpu:"flagship",ram:12,storage:256,camera:"tele",battery:5000,price:18600},
        {id:19,name:"Realme 12 Pro+",emoji:"📱",refresh:120,cpu:"mid",ram:12,storage:256,camera:"tele",battery:5000,price:17400},
        {id:20,name:"OnePlus Nord 3",emoji:"📱",refresh:120,cpu:"flagship",ram:16,storage:256,camera:"ois",battery:5000,price:16500},
        {id:21,name:"Pixel 7a",emoji:"📱",refresh:90,cpu:"flagship",ram:8,storage:128,camera:"ois",battery:4300,price:14500},
        {id:22,name:"iPhone SE 2022",emoji:"📱",refresh:60,cpu:"flagship",ram:4,storage:128,camera:"basic",battery:2000,price:13500},
        {id:23,name:"Honor 90",emoji:"📱",refresh:120,cpu:"mid",ram:12,storage:512,camera:"basic",battery:5000,price:14000},
        {id:24,name:"Vivo V29",emoji:"📱",refresh:120,cpu:"mid",ram:12,storage:256,camera:"ois",battery:4600,price:15000},
        {id:25,name:"Oppo Reno 10",emoji:"📱",refresh:120,cpu:"mid",ram:12,storage:256,camera:"tele",battery:4600,price:15500},
        // Флагманы (26-40)
        {id:26,name:"Xiaomi 14",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:512,camera:"tele",battery:4500,price:31000},
        {id:27,name:"iPhone 15",emoji:"📱",refresh:60,cpu:"flagship",ram:8,storage:256,camera:"ois",battery:4500,price:32700},
        {id:28,name:"Samsung S24",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:256,camera:"tele",battery:4000,price:36800},
        {id:29,name:"Pixel 8",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:256,camera:"ois",battery:4500,price:28500},
        {id:30,name:"OnePlus 12",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:512,camera:"tele",battery:5400,price:32700},
        {id:31,name:"iPhone 15 Pro",emoji:"📱",refresh:120,cpu:"flagship",ram:8,storage:512,camera:"tele",battery:4500,price:45100},
        {id:32,name:"Samsung S24 Ultra",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:512,camera:"tele",battery:5000,price:52000},
        {id:33,name:"Xiaomi 14 Ultra",emoji:"📱",refresh:120,cpu:"flagship",ram:16,storage:512,camera:"tele",battery:5000,price:48000},
        {id:34,name:"Pixel 8 Pro",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:512,camera:"tele",battery:5000,price:38000},
        {id:35,name:"iPhone 16",emoji:"📱",refresh:60,cpu:"flagship",ram:8,storage:256,camera:"ois",battery:4500,price:35000},
        {id:36,name:"iPhone 16 Pro",emoji:"📱",refresh:120,cpu:"flagship",ram:8,storage:512,camera:"tele",battery:4500,price:48000},
        {id:37,name:"Samsung S25",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:256,camera:"tele",battery:4000,price:39000},
        {id:38,name:"Galaxy Z Flip 6",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:256,camera:"ois",battery:4000,price:42000},
        {id:39,name:"Galaxy Z Fold 6",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:512,camera:"tele",battery:4400,price:65000},
        {id:40,name:"Huawei Pura 70",emoji:"📱",refresh:120,cpu:"flagship",ram:12,storage:512,camera:"tele",battery:4800,price:37000}
    ],
    laptops: [
        {id:101,name:"MacBook Air M1",emoji:"💻",cpu:"mid",ram:8,storage:256,screen:13,battery:5000,price:32000},
        {id:102,name:"MacBook Air M2",emoji:"💻",cpu:"flagship",ram:8,storage:256,screen:13,battery:5000,price:42000},
        {id:103,name:"MacBook Air M3",emoji:"💻",cpu:"flagship",ram:16,storage:512,screen:15,battery:6000,price:55000},
        {id:104,name:"MacBook Pro 14 M3",emoji:"💻",cpu:"flagship",ram:16,storage:512,screen:14,battery:5000,price:65000},
        {id:105,name:"MacBook Pro 16 M3 Max",emoji:"💻",cpu:"flagship",ram:32,storage:1024,screen:16,battery:6000,price:95000},
        {id:106,name:"ASUS Zenbook 14",emoji:"💻",cpu:"mid",ram:16,storage:512,screen:14,battery:4000,price:28000},
        {id:107,name:"Lenovo IdeaPad Slim 5",emoji:"💻",cpu:"mid",ram:16,storage:512,screen:15,battery:4500,price:22000},
        {id:108,name:"HP Pavilion 15",emoji:"💻",cpu:"basic",ram:8,storage:256,screen:15,battery:4000,price:18000},
        {id:109,name:"Dell XPS 13 Plus",emoji:"💻",cpu:"flagship",ram:16,storage:512,screen:13,battery:4000,price:48000},
        {id:110,name:"ASUS ROG Strix G16",emoji:"💻",cpu:"flagship",ram:32,storage:1024,screen:16,battery:3000,price:52000}
    ],
    puzzle: {
        screen:[{value:60,label:"60 Гц",price:0},{value:90,label:"90 Гц",price:600},{value:120,label:"120 Гц",price:1600},{value:144,label:"144 Гц",price:2900}],
        cpu:[{value:"basic",label:"Базовый",price:0},{value:"mid",label:"Средний",price:2000},{value:"flagship",label:"Флагманский",price:8300}],
        ram:[{value:"4/64",label:"4/64 ГБ",ram:4,storage:64,price:0},{value:"6/128",label:"6/128 ГБ",ram:6,storage:128,price:800},{value:"8/256",label:"8/256 ГБ",ram:8,storage:256,price:1600},{value:"12/256",label:"12/256 ГБ",ram:12,storage:256,price:3300},{value:"12/512",label:"12/512 ГБ",ram:12,storage:512,price:5800},{value:"16/512",label:"16/512 ГБ",ram:16,storage:512,price:7000}],
        camera:[{value:"basic",label:"Основная",price:0},{value:"ois",label:"ОИС",price:1200},{value:"tele",label:"Телевик",price:3700}],
        battery:[{value:3000,label:"3000 мАч",price:-500},{value:4000,label:"4000 мАч",price:0},{value:4500,label:"4500 мАч",price:200},{value:5000,label:"5000 мАч",price:400},{value:6000,label:"6000 мАч",price:1200}]
    },
    dict: {
        greetings: ["Привет! Я помогу собрать идеальный гаджет.","Добро пожаловать в SmartPuzzle Одесса!","Здравствуйте! Какой девайс ищем сегодня?"],
        acks: ["Понял вас.","Отличный выбор!","Принято.","Записал.","Уловил мысль."],
        connectors: ["Смотрите, что получилось:","Вот подходящие варианты:","По вашим критериям нашлось:","Идеально подходят:","Рекомендую обратить внимание на:"],
        conflictExplain: ["К сожалению, правило «{rule}» отсекло все модели.","Увы, сочетание «{rule}» невозможно в текущем каталоге.","Такой конфигурации нет, правило «{rule}» блокирует выбор."],
        alternatives: ["Попробуйте ослабить условие — например, {alt}.","Ближайшая альтернатива — {alt}.","Могу предложить {alt} как компромисс.","Как насчет {alt}? Это ближе к реальности."],
        tips: ["Совет: для видео лучше брать ОИС или телевик.","Для игр важен флагманский процессор и 120+ Гц.","Если важна автономность — смотрите на батарею 5000+ мАч.","Не переплачивайте за 144 Гц, если не играете в тяжелые игры.","Телевик реально нужен только если снимаете портреты или животных.","Флагманский CPU в бюджетном корпусе — маркетинг, берите средний.","8/256 ГБ сейчас золотой стандарт, меньше брать не советую.","Проверяйте наличие NFC, если планируете платить телефоном."],
        noMatch: ["По таким строгим критериям ничего не нашлось.","Увы, моделей под такой запрос в каталоге нет.","Слишком жесткие условия, попробуйте убрать один фильтр.","Ничего не подходит. Может, расширим поиск?"],
        unexpected: [
            "Кстати, в Одессе сейчас сезон скидок на Xiaomi.","Знаете ли вы, что 144 Гц ест батарею на 20% быстрее?","iPhone 17 еще не вышел, но мы уже готовы его добавить!","Не забывайте про чехол, экраны сейчас дорогие.","В нашем сервисе на Дерибасовской делают диагностику бесплатно.","Android 15 выйдет скоро, старые модели могут не получить обновление.","Стекло Gorilla Glass Victus 2 выдерживает падение с 2 метров.","LPDDR5X память работает в 2 раза быстрее обычной DDR4.","Snapdragon 8 Gen 3 греется меньше предшественника.","Если берете телефон для родителей, им хватит и 60 Гц.","OLED экраны выгорают со временем, AMOLED надежнее.","Камера 200 Мп не всегда лучше 50 Мп, важнее размер сенсора.","Быстрая зарядка 120W заряжает телефон за 15 минут.","Водозащита IP68 спасет, если уроните в море на пляже.","Bluetooth 5.3 стабильнее держит наушники.","Wi-Fi 7 пока избыточен, Wi-Fi 6E хватит на 5 лет вперед.","UWB чип поможет найти ключи через телефон.","eSIM удобнее физической, но не все операторы поддерживают.","Always-On Display удобен, но тратит 1% батареи в час.","Спутниковая связь есть только в iPhone 14+ и Huawei.","Телефоны на Android живут дольше без замены батареи.","iOS 18 принесет кастомизацию иконок, ждем.","Qualcomm доминирует на рынке, MediaTek наступает на пятки.","Складные телефоны стали надежнее, шарнир выдерживает 400к циклов.","Перископная камера дает 5x оптический зум без потери качества.","NFC работает даже при разряженном телефоне (часы).","Темная тема экономит батарею только на OLED экранах.","Герцовка экрана влияет на плавность, но не на производительность.","RAM 16 ГБ нужно только если вы монтируете видео на телефоне.","Storage UFS 4.0 быстрее SSD в некоторых ноутбуках.","Ceramic Shield прочнее любого стекла, но царапается.","Titanium корпус легче стали, но скользит из рук.","Action Button на iPhone можно настроить под камеру.","Dynamic Island заменяет челку, но занимает место.","ProMotion адаптирует герцовку от 1 до 120 автоматически.","MagSafe магниты слабеют через 2 года использования.","FaceID работает в темноте, TouchID — нет.","Ultra Wideband точен до 10 см при поиске устройств.","Satellite SOS отправляет координаты без сети.","AOD показывает уведомления, не включая экран полностью."
        ]
    }
};
