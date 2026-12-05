{
// ---------- constants from the scan (meters, Z-up, Blender axes) ----------
const YW = -8.1;          // house wall line
const T = 0.035;          // deck top height (existing deck surface)
const XL0 = -9.75;        // existing left end
const FT = 0.3048;
const PWm=()=>(S.psize===6?0.14:0.089);
const BOARD = 0.14, GAP = 0.006, BT = 0.025; let RIM = 0.28;

// ---------- i18n ----------
const L = {
 ru:{title:'Конфигуратор дека',tag:'Новый дек',loading:'Загрузка скана…',area:'Площадь дека',rail:'Перила',skirtA:'Обшивка снизу',steps:'Ступени',
  shape:'Форма и размер',len:'Длина вдоль дома',depth:'Глубина от дома',bump:'Выступ (бамп-аут)',bpos:'Начало выступа от левого края',bw:'Ширина выступа',bd:'Глубина выступа',
  boards:'Доски',dir:'Направление досок',frame:'Рамка по краю (picture frame)',dcol:'Цвет досок',fcol:'Цвет рамки',
  rails:'Перила',rstyle:'Тип перил',rcol:'Цвет столбов и поручня',rh:'Высота',sides:'Где перила',left:'Левый торец',front:'Перед',bumpS:'Выступ',right:'Правый торец',lights:'Подсветка на столбах',
  stairs:'Лестница и ступень',stairOn:'Обычная лестница',land:'Угловая ступень справа от выступа (как было)',lw:'Ширина ступени у дома',sedge:'Сторона',spos:'Положение',sw:'Ширина',
  skirt:'Закрыть низ (скиртинг)',sstyle:'Панели',scol:'Цвет панелей',fascia:'Цвет торцевой доски (fascia)',fsec:'Торцевая доска (fascia)',fh:'Высота доски',fst:'Вид',fcol2:'Цвет полосы / планок',pspace:'Расстояние между столбами',psize:'Размер столбов',
  lor:'Листы решётки 4×8',lo:{h:'Горизонтально (8 ft вдоль)',v:'Вертикально (8 ft вверх)'},
  fs:{flat:'Одна доска',band:'С полосой сверху',batten:'С вертикальными планками',double:'Две доски'},
  tb:{mat:'Материалы',renders:'Мои дизайны',shape:'Размер',boards:'Декинг',rails:'Перила',stairs:'Ступени',skirt:'Низ',fsec:'Fascia',view:'Дом и вид',code:'Код'},
  fam:{white:'Белые',gray:'Серые',beige:'Бежевые',brown:'Коричневые',black:'Чёрные',blue:'Синие',green:'Зелёные',red:'Красные',orange:'Оранжевые',yellow:'Жёлтые'},
  mat:'Расчёт материалов',blen:'Длина досок',waste:'Запас на обрезки',mnote:'Расчёт по текущему дизайну и размерам со скана. Это оценка: перед заказом проверь на месте.',mcopy:'Скопировать список',
  renders:'Мои дизайны',orig:'Вернуть оригинал',origh:'Первая версия дека, как я её сделал по скану.',dname:'Название дизайна',dsave:'Сохранить дизайн',dsaved:'Сохранено',dopen:'Открыть',ddel:'Удалить',dlist:'Сохранённые дизайны',dnone:'Пока ничего не сохранено.',rsec:'Рендеры',rbtn:'Рендер: 4 вида',rhelp:'Кнопка снимает 4 вида (спереди, сбоку, угол, сверху) с твоими цветами и материалами и сохраняет запрос. Потом напиши Claude в чате «рендер», и он сделает фото-рендеры через Codex. Готовые картинки появятся здесь.',rsaving:'Снимаю виды…',rsaved:'Запрос сохранён. Напиши Claude «рендер».',rnone:'Пока нет запросов.',rno:'Сохранение недоступно в этом просмотре.',st:{requested:'Ждёт рендера',working:'Рендерится',done:'Готово',failed:'Ошибка'},views:'Виды из 3D',results:'Рендеры',
  env:'Фон вокруг дома',envs:{none:'Без фона',sea:'Трава, пальмы и море'},
  view:'Дом и вид',scan:'Показать дом (скан)',wall3d:'Стена у дека в 3D (вместо скана)',wcol:'Цвет стены',old:'Показать старый дек',code:'Код дизайна',copy:'Скопировать код',apply:'Загрузить код',reset:'Сбросить',
  copied:'Скопировано',bad:'Код не читается',note:'Размеры сняты со скана Polycam. Цен пока нет: только количество.',
  v:{front:'Спереди',side:'Сбоку (как на фото)',corner:'Угол',top:'Сверху'},
  dirs:{par:'Вдоль дома',perp:'Поперёк',d45:'Диагональ 45°',d135:'Диагональ 135°',herr:'Ёлочка'},
  rs:{modern:'Модерн: кедр + горизонтальные планки',wood:'Деревянные балясины',alum:'Чёрные металлические',cable:'Тросовые',glass:'Стекло',horiz:'Горизонтальные доски',none:'Без перил'},
  ss:{none:'Открыто',vboard:'Вертикальные доски',hboard:'Горизонтальные доски',latd:'Решётка диагональ',lats:'Решётка квадрат',slat:'Рейки с зазором',bb:'Доска и планка',stone:'Камень'},
  se:{frontR:'Перед, справа от выступа',frontL:'Перед, слева от выступа',bumpF:'Перед выступа',bumpR:'Правый бок выступа',bumpL:'Левый бок выступа',right:'Правый торец',left:'Левый торец'},
  c:{tan:'Как сейчас',sage:'Шалфей',navy:'Тёмно-синий',gray:'Серый',walnut:'Орех',cedar:'Кедр',teak:'Тик',charcoal:'Графит',pt:'Обычная сосна PT',white:'Белый',black:'Чёрный',bronze:'Бронза',deck:'Как доски',stone:'Камень'}},
 en:{title:'Deck configurator',tag:'New deck',loading:'Loading scan…',area:'Deck area',rail:'Railing',skirtA:'Skirting',steps:'Steps',
  shape:'Shape and size',len:'Length along house',depth:'Depth from house',bump:'Bump-out',bpos:'Bump-out start from left end',bw:'Bump-out width',bd:'Bump-out depth',
  boards:'Decking',dir:'Board direction',frame:'Picture-frame border',dcol:'Board color',fcol:'Border color',
  rails:'Railing',rstyle:'Railing style',rcol:'Post and rail color',rh:'Height',sides:'Where railing goes',left:'Left end',front:'Front',bumpS:'Bump-out',right:'Right end',lights:'Post cap lights',
  stairs:'Stairs and step',stairOn:'Regular stairs',land:'Angled step right of bump-out (as existing)',lw:'Step width at house side',sedge:'Side',spos:'Position',sw:'Width',
  skirt:'Skirting (close the gap)',sstyle:'Panels',scol:'Panel color',fascia:'Fascia color',fsec:'Fascia board',fh:'Board height',fst:'Style',fcol2:'Band / batten color',pspace:'Post spacing',psize:'Post size',
  lor:'Lattice 4×8 sheets',lo:{h:'Horizontal (8 ft along)',v:'Vertical (8 ft up)'},
  fs:{flat:'Single board',band:'Top band',batten:'Vertical battens',double:'Two boards'},
  tb:{mat:'Materials',renders:'My designs',shape:'Size',boards:'Decking',rails:'Railing',stairs:'Stairs',skirt:'Skirting',fsec:'Fascia',view:'House & view',code:'Code'},
  fam:{white:'Whites',gray:'Grays',beige:'Beiges',brown:'Browns',black:'Blacks',blue:'Blues',green:'Greens',red:'Reds',orange:'Oranges',yellow:'Yellows'},
  mat:'Material takeoff',blen:'Board length',waste:'Waste allowance',mnote:'Calculated from the current design and the scan sizes. An estimate: check on site before ordering.',mcopy:'Copy list',
  renders:'My designs',orig:'Back to original',origh:'The first version of the deck, built from the scan.',dname:'Design name',dsave:'Save design',dsaved:'Saved',dopen:'Open',ddel:'Delete',dlist:'Saved designs',dnone:'Nothing saved yet.',rsec:'Renders',rbtn:'Render: 4 views',rhelp:'The button captures 4 views (front, side, corner, top) with your colors and materials and saves a request. Then tell Claude "render" in the chat; the photo renders are made with Codex and show up here.',rsaving:'Capturing views…',rsaved:'Request saved. Tell Claude "render".',rnone:'No requests yet.',rno:'Saving is not available in this view.',st:{requested:'Waiting',working:'Rendering',done:'Done',failed:'Failed'},views:'3D views',results:'Renders',
  env:'Surroundings',envs:{none:'None',sea:'Lawn, palms and sea'},
  view:'House & view',scan:'Show house (scan)',wall3d:'Wall by the deck in 3D (instead of scan)',wcol:'Wall color',old:'Show old deck',code:'Design code',copy:'Copy code',apply:'Load code',reset:'Reset',
  copied:'Copied',bad:'Code not readable',note:'Sizes are taken from the Polycam scan. No prices yet: quantities only.',
  v:{front:'Front',side:'Side (as in photo)',corner:'Corner',top:'Top'},
  dirs:{par:'Along house',perp:'Across',d45:'Diagonal 45°',d135:'Diagonal 135°',herr:'Herringbone'},
  rs:{modern:'Modern: cedar + horizontal bars',wood:'Wood balusters',alum:'Black metal balusters',cable:'Cable',glass:'Glass',horiz:'Horizontal boards',none:'No railing'},
  ss:{none:'Open',vboard:'Vertical boards',hboard:'Horizontal boards',latd:'Diagonal lattice',lats:'Square lattice',slat:'Spaced slats',bb:'Board and batten',stone:'Stone'},
  se:{frontR:'Front, right of bump-out',frontL:'Front, left of bump-out',bumpF:'Front of bump-out',bumpR:'Right side of bump-out',bumpL:'Left side of bump-out',right:'Right end',left:'Left end'},
  c:{tan:'As is',sage:'Sage',navy:'Navy',gray:'Gray',walnut:'Walnut',cedar:'Cedar',teak:'Teak',charcoal:'Charcoal',pt:'Pressure-treated',white:'White',black:'Black',bronze:'Bronze',deck:'Match boards',stone:'Stone'}}
};
let lang; try{lang=localStorage.getItem('deckLang')}catch(e){} lang=lang||(window.DECK_PUBLIC&&!/^ru/i.test(navigator.language||'')?'en':'ru');
const t=k=>k.split('.').reduce((o,p)=>o&&o[p],L[lang])||k;

// Sherwin-Williams: 50 popular colors (number, name, hex)
const SWF={"white": [["7757", "High Reflective White", "#F7F7F1"], ["7006", "Extra White", "#EEEFEA"], ["7566", "Westhighland White", "#F3EEE3"], ["7005", "Pure White", "#EDECE6"], ["7004", "Snowbound", "#EDEAE5"], ["7551", "Greek Villa", "#F0ECE2"], ["7008", "Alabaster", "#EDEAE0"], ["6385", "Dover White", "#F0EADC"], ["7012", "Creamy", "#EFE8DB"], ["7042", "Shoji White", "#E6DFD3"]], "gray": [["7064", "Passive", "#CBCCC9"], ["7015", "Repose Gray", "#CCC9C0"], ["0055", "Light French Gray", "#C2C0BB"], ["7641", "Colonnade Gray", "#C6C0B6"], ["7016", "Mindful Gray", "#BCB7AD"], ["7017", "Dorian Gray", "#ACA79E"], ["7066", "Gray Matters", "#A7A8A2"], ["7019", "Gauntlet Gray", "#78736E"], ["7075", "Web Gray", "#616669"], ["7068", "Grizzle Gray", "#636562"]], "beige": [["9109", "Natural Linen", "#DFD3C3"], ["7531", "Canvas Tan", "#DCD1BF"], ["7029", "Agreeable Gray", "#D1CBC1"], ["7036", "Accessible Beige", "#D1C7B8"], ["7043", "Worldly Gray", "#CEC6BB"], ["6106", "Kilim Beige", "#D7C5AE"], ["6142", "Macadamia", "#CCB79B"], ["7037", "Balanced Beige", "#C0B2A2"], ["7038", "Tony Taupe", "#B1A290"], ["6108", "Latte", "#BAA185"]], "brown": [["7031", "Mega Greige", "#ADA295"], ["6039", "Poised Taupe", "#8C7E78"], ["7039", "Virtual Taupe", "#8A7A6A"], ["7509", "Tiki Hut", "#826F5E"], ["7048", "Urbane Bronze", "#54504A"], ["7034", "Status Bronze", "#5C4D3C"], ["6041", "Otter", "#56433B"], ["7675", "Sealskin", "#48423C"], ["6076", "Turkish Coffee", "#4D3930"], ["6006", "Black Bean", "#403330"]], "black": [["7674", "Peppercorn", "#585858"], ["7020", "Black Fox", "#4F4842"], ["7076", "Cyberspace", "#44484D"], ["7069", "Iron Ore", "#434341"], ["7083", "Darkroom", "#443E40"], ["6994", "Greenblack", "#373A3A"], ["6992", "Inkwell", "#31363A"], ["6991", "Black Magic", "#323132"], ["6990", "Caviar", "#313031"], ["6258", "Tricorn Black", "#2F2F30"]], "blue": [["6239", "Upward", "#BFC9D0"], ["6247", "Krypton", "#B8C0C3"], ["6242", "Bracing Blue", "#768B9A"], ["6243", "Distance", "#5D6F7F"], ["7604", "Smoky Blue", "#596E79"], ["7602", "Indigo Batik", "#3E5063"], ["2739", "Charcoal Blue", "#3D4450"], ["6244", "Naval", "#2F3D4C"], ["9178", "In the Navy", "#283849"], ["0064", "Blue Peacock", "#014E4C"]], "green": [["6204", "Sea Salt", "#CDD2CA"], ["6206", "Oyster Bay", "#AEB3A9"], ["6164", "Svelte Sage", "#B2AC96"], ["6178", "Clary Sage", "#ACAD97"], ["9130", "Evergreen Fog", "#95978A"], ["6207", "Retreat", "#7A8076"], ["6208", "Pewter Green", "#5E6259"], ["2816", "Rookwood Dark Green", "#565C4A"], ["6209", "Ripe Olive", "#44483D"], ["6216", "Jasper", "#343B36"]], "red": [["9081", "Redend Point", "#AE8E7E"], ["6868", "Real Red", "#BF2D32"], ["6871", "Positive Red", "#AD2C34"], ["6866", "Heartthrob", "#A82E33"], ["7600", "Bolero", "#903934"], ["0008", "Cajun Red", "#8D422F"], ["6335", "Fired Brick", "#83382A"], ["2839", "Roycroft Copper Red", "#7B3728"], ["7585", "Sun Dried Tomato", "#692B2B"], ["9182", "Rojo Marrón", "#4B3029"]], "orange": [["6675", "Afternoon", "#FBCB78"], ["6339", "Persimmon", "#D9987C"], ["6887", "Navel", "#EC8430"], ["6628", "Robust Orange", "#C4633E"], ["6884", "Obstinate Orange", "#D7552A"], ["7701", "Cavern Clay", "#AC6B53"], ["6635", "Determined Orange", "#C56639"], ["6356", "Copper Mountain", "#A6613C"], ["7703", "Earthen Jug", "#A85E39"], ["2803", "Rookwood Terra Cotta", "#975840"]], "yellow": [["6680", "Friendly Yellow", "#F5E0B1"], ["6681", "Butter Up", "#F6DDA3"], ["6901", "Daffodil", "#FAD97A"], ["6913", "Funky Yellow", "#EDD26F"], ["6909", "Lemon Twist", "#FED95D"], ["6689", "Overjoy", "#EEC25F"], ["6683", "Bee", "#F1BA55"], ["6697", "Nugget", "#DBB04A"], ["6691", "Glitzy Gold", "#D6A02B"], ["6911", "Confident Yellow", "#FECB01"]]};
const SWOLD=[["7005", "Pure White", "#EDECE6"], ["7006", "Extra White", "#EEEFEA"], ["7008", "Alabaster", "#EDEAE0"], ["7757", "High Reflective White", "#F7F7F1"], ["7004", "Snowbound", "#EDEAE5"], ["7551", "Greek Villa", "#F0ECE2"], ["7042", "Shoji White", "#E6DFD3"], ["7012", "Creamy", "#EFE8DB"], ["7014", "Eider White", "#E2DED8"], ["6385", "Dover White", "#F0EADC"], ["7566", "Westhighland White", "#F3EEE3"], ["9109", "Natural Linen", "#DFD3C3"], ["6119", "Antique White", "#E8DCC6"], ["7029", "Agreeable Gray", "#D1CBC1"], ["7015", "Repose Gray", "#CCC9C0"], ["7036", "Accessible Beige", "#D1C7B8"], ["7037", "Balanced Beige", "#C0B2A2"], ["7038", "Tony Taupe", "#B1A290"], ["7043", "Worldly Gray", "#CEC6BB"], ["7016", "Mindful Gray", "#BCB7AD"], ["7017", "Dorian Gray", "#ACA79E"], ["7018", "Dovetail", "#908A83"], ["7019", "Gauntlet Gray", "#78736E"], ["9166", "Drift of Mist", "#DCD8D0"], ["7671", "On the Rocks", "#D0CEC8"], ["7030", "Anew Gray", "#BFB6AA"], ["7641", "Colonnade Gray", "#C6C0B6"], ["7064", "Passive", "#CBCCC9"], ["7072", "Online", "#B0B5B5"], ["7073", "Network Gray", "#A0A5A7"], ["7074", "Software", "#7F8486"], ["7067", "Cityscape", "#7F817E"], ["7023", "Requisite Gray", "#B9B2A9"], ["6073", "Perfect Greige", "#B7AB9F"], ["6258", "Tricorn Black", "#2F2F30"], ["7069", "Iron Ore", "#434341"], ["7048", "Urbane Bronze", "#54504A"], ["7020", "Black Fox", "#4F4842"], ["7674", "Peppercorn", "#585858"], ["6244", "Naval", "#2F3D4C"], ["7076", "Cyberspace", "#44484D"], ["7068", "Grizzle Gray", "#636562"], ["6204", "Sea Salt", "#CDD2CA"], ["9130", "Evergreen Fog", "#95978A"], ["6178", "Clary Sage", "#ACAD97"], ["6208", "Pewter Green", "#5E6259"], ["6207", "Retreat", "#7A8076"], ["2739", "Charcoal Blue", "#3D4450"], ["7701", "Cavern Clay", "#AC6B53"], ["6215", "Rocky River", "#5E706A"]];
const SWC=[].concat(...Object.values(SWF));;
const COL={tan:'#cdbb98',sage:'#8f9a7f',navy:'#2f3d4f',gray:'#8d8a84',walnut:'#6b4a33',cedar:'#a8683c',teak:'#9a7348',charcoal:'#4a4846',pt:'#a99671',white:'#f2f0ea',black:'#1d1d1f',bronze:'#5a4632'};
for(const[n,,h]of SWC.concat(SWOLD))COL['sw'+n]=h;
const SWN=Object.fromEntries(SWC.concat(SWOLD).map(([n,nm])=>['sw'+n,'SW '+n+' '+nm]));
const DECKC=['gray','walnut','cedar','teak','charcoal','pt'];
const RAILC=['white','black','bronze','deck','gray','charcoal'];
const SKC=['deck','white','gray','charcoal','black','cedar'];

// ---------- state ----------
const DEF={len:15.55,depth:2.3,bump:true,bpos:9.1,bw:4.5,bd:1.95,dir:'par',frame:true,dcol:'gray',fcol:'charcoal',
 rail:'alum',rcol:'white',rh:0.91,sides:{left:true,front:true,bump:true,right:false},lights:false,
 stairs:false,landing:true,lw:1.4,sedge:'frontR',spos:0.5,sw:1.5,skirt:'hboard',scol:'deck',fascia:'deck',fh:0.235,fst:'flat',env:'none',fcol2:'white',pspace:6,psize:4,hdDeck:'ww',prices:{},lor:'h',blen:16,waste:10,scan:true,old:false,wall3d:true,wcol:'tan'};
let S=JSON.parse(JSON.stringify(DEF));
// public link: a design Nazar picked is the starting point; a returning visitor keeps their own last design
const START=(()=>{try{if(!window.DECK_START)return null;return JSON.parse(decodeURIComponent(escape(atob(String(window.DECK_START).trim().replace(/^DECK1\./,'')))))}catch(e){return null}})();
const BASE=()=>Object.assign(JSON.parse(JSON.stringify(DEF)),START||{});
if(START)S=BASE();
let HADLOCAL=false;try{const s=JSON.parse(localStorage.getItem('deckState2')||'null'); if(s){S=Object.assign(S,s);HADLOCAL=true}}catch(e){}

// ---------- three setup (Z-up world inside a rotated group) ----------
const cv=document.getElementById('cv');
let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(err){document.getElementById('load').textContent='3D is not available in this browser (WebGL is off). / 3D недоступно в этом браузере.';throw err}
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.outputEncoding=THREE.sRGBEncoding; R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(45,1,0.1,4000);
const ctr=new THREE.OrbitControls(cam,cv); ctr.enableDamping=true; ctr.maxPolarAngle=Math.PI*0.495;
const B=(x,y,z)=>new THREE.Vector3(x,z,-y);
const W=new THREE.Group(); W.rotation.x=-Math.PI/2; scene.add(W);
scene.add(new THREE.HemisphereLight(0xeef4ff,0x6b6250,0.75));
const sun=new THREE.DirectionalLight(0xfff3e0,1.0); sun.position.copy(B(-14,-24,22)); sun.target.position.copy(B(-2,-10,0));
sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:10,bottom:-10,near:1,far:80}); sun.shadow.bias=-0.0006;
scene.add(sun,sun.target);
let scanG=new THREE.Group(), oldG=new THREE.Group(), wallScanG=new THREE.Group(); scene.add(scanG,oldG,wallScanG);
let houseG=new THREE.Group(); W.add(houseG);
let envG=new THREE.Group(); W.add(envG);
let deckG=new THREE.Group(); W.add(deckG);
let ground=null;

function resize(){const r=cv.getBoundingClientRect();R.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix();dirty=true}
let dirty=true; ctr.addEventListener('change',()=>dirty=true);
new ResizeObserver(resize).observe(cv);

const VIEWS={front:[B(-2,-27,4),B(-2,-10,-0.5)],side:[B(-25,-13,2.5),B(-4,-10,-0.5)],corner:[B(-17,-24,9),B(-2,-10,-0.5)],top:[B(-2,-10.6,24),B(-2,-10.5,0)]};
let curView='corner';
function setView(k){curView=k;const v=VIEWS[k];cam.position.copy(v[0]);ctr.target.copy(v[1]);if(k==='top')cam.up.set(0,1,0);ctr.update();dirty=true;drawViews()}

// ---------- scan loading ----------
function b64(s,T){const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new T(u.buffer)}
async function loadScan(){
 const el=document.getElementById('load');
 const res=await fetch('scan.json'); const rd=res.body.getReader(); const parts=[]; let n=0;
 for(;;){const {done,value}=await rd.read(); if(done)break; parts.push(value); n+=value.length; el.textContent=t('loading')+' '+(n/1048576).toFixed(1)+' MB'}
 const all=new Uint8Array(n); let o=0; for(const p of parts){all.set(p,o);o+=p.length}
 const J=JSON.parse(new TextDecoder().decode(all));
 const texL=new THREE.TextureLoader(); const mats={};
 const mk=(arr,grp,dim)=>{for(const m of arr){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(b64(m.p,Float32Array),3));
  g.setAttribute('uv',new THREE.BufferAttribute(b64(m.uv,Float32Array),2));
  g.setIndex(new THREE.BufferAttribute(b64(m.i,Uint32Array),1));
  const key=m.tex+(dim?'d':'');
  if(!mats[key]){const tx=texL.load(m.tex,()=>dirty=true);tx.encoding=THREE.sRGBEncoding;
   mats[key]=new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide,color:dim?0xffc8a0:0xffffff})}
  grp.add(new THREE.Mesh(g,mats[key]))}};
 mk(J.keep,scanG,false); mk(J.old,oldG,true); if(J.wall)mk(J.wall,wallScanG,false);
 ground=J.ground; el.hidden=true; build();
}
function gz(x){ // ground height under x (profile along x)
 if(!ground)return -1; const g=ground; let f=(x-g.x0)/g.c-0.5; const i=Math.max(0,Math.min(g.nx-2,Math.floor(f))); const a=Math.max(0,Math.min(1,f-i));
 const row=Math.floor(g.ny/2)*g.nx; return g.h[row+i]*(1-a)+g.h[row+i+1]*a}

// ---------- textures ----------
function rnd(seed){let s=seed;return()=>((s=Math.imul(s^s>>>15,2246822507)+0x6d2b79f5|0)>>>0)/4294967296}
const texCache={};
function woodTex(hex,seed){
 const k=hex+seed; if(texCache[k])return texCache[k];
 const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');const r=rnd(seed*97+7);
 x.fillStyle=hex;x.fillRect(0,0,1024,128);
 for(let i=0;i<70;i++){const y=r()*128,d=r()<.5;x.strokeStyle=d?'rgba(0,0,0,'+(0.05+r()*0.12)+')':'rgba(255,255,255,'+(0.03+r()*0.07)+')';x.lineWidth=0.5+r()*2;
  x.beginPath();x.moveTo(0,y);for(let s=0;s<=1024;s+=64)x.lineTo(s,y+Math.sin(s/90+i)*1.6*r());x.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
 return texCache[k]=tx}
function skirtTex(style){
 if(texCache['sk2'+style])return texCache['sk2'+style];
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const r=rnd(5);
 // canvas = 1 m x 1 m of skirting
 const px=256;
 if(style==='vboard'||style==='hboard'){x.fillStyle='#fff';x.fillRect(0,0,px,px);const w=px*0.14;
  for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,.45)';style==='vboard'?x.fillRect(i*w,0,2,px):x.fillRect(0,i*w,px,2);
   for(let k=0;k<12;k++){x.fillStyle='rgba(0,0,0,'+(r()*0.05)+')';style==='vboard'?x.fillRect(i*w+r()*w,0,1,px):x.fillRect(0,i*w+r()*w,px,1)}}}
 else if(style==='bb'){x.fillStyle='#fff';x.fillRect(0,0,px,px);for(let i=0;i<3;i++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*px/3+px/6-9,0,3,px);x.fillRect(i*px/3+px/6+9,0,3,px)}}
 else if(style==='slat'){x.clearRect(0,0,px,px);const p=px*0.11;for(let i=0;i<10;i++){x.fillStyle='#fff';x.fillRect(0,i*p,px,p*0.78);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,i*p+p*0.75,px,2)}}
 else if(style==='latd'||style==='lats'){x.clearRect(0,0,px,px);x.fillStyle='#fff';const s=px/6,w=s*0.38;
  if(style==='lats'){for(let i=0;i<6;i++){x.fillRect(i*s,0,w,px);x.fillRect(0,i*s,px,w)}}
  else{ // diagonal lattice: two families of lines with a wrap-safe period
   x.lineWidth=7;x.strokeStyle='#fff';const per=px/10;for(let i=-12;i<24;i++){x.beginPath();x.moveTo(i*per-px,0);x.lineTo(i*per,px);x.stroke();x.beginPath();x.moveTo(i*per+px,0);x.lineTo(i*per,px);x.stroke()}}}
 else if(style==='stone'){x.fillStyle='#6f6b66';x.fillRect(0,0,px,px);let y=0;while(y<px){const h=18+r()*22;let xx=-r()*40;while(xx<px){const w=30+r()*50;const g=120+r()*70|0;x.fillStyle=`rgb(${g},${g-6|0},${g-14|0})`;x.fillRect(xx+2,y+2,w-4,h-4);xx+=w}y+=h}
  for(let n=0;n<2;n++){x.drawImage(c,0,0)}}
 const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
 return texCache['sk2'+style]=tx}

// ---------- geometry helpers ----------
function clipRect(poly,a,b,c,d){ // Sutherland-Hodgman against x in [a,b], y in [c,d]
 const edges=[[p=>p[0]>=a,(p,q)=>{const k=(a-p[0])/(q[0]-p[0]);return[a,p[1]+k*(q[1]-p[1])]}],
  [p=>p[0]<=b,(p,q)=>{const k=(b-p[0])/(q[0]-p[0]);return[b,p[1]+k*(q[1]-p[1])]}],
  [p=>p[1]>=c,(p,q)=>{const k=(c-p[1])/(q[1]-p[1]);return[p[0]+k*(q[0]-p[0]),c]}],
  [p=>p[1]<=d,(p,q)=>{const k=(d-p[1])/(q[1]-p[1]);return[p[0]+k*(q[0]-p[0]),d]}]];
 for(const[inside,cut]of edges){const out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];const ip=inside(p),iq=inside(q);
  if(ip){out.push(p);if(!iq)out.push(cut(p,q))}else if(iq)out.push(cut(p,q))}poly=out;if(!poly.length)break}
 return poly}
function clipConvex(poly,clip){for(let i=0;i<clip.length;i++){const A=clip[i],Bq=clip[(i+1)%clip.length];
  const side=p=>(Bq[0]-A[0])*(p[1]-A[1])-(Bq[1]-A[1])*(p[0]-A[0]);const out=[];
  for(let j=0;j<poly.length;j++){const p=poly[j],q=poly[(j+1)%poly.length],sp=side(p),sq=side(q);
   if(sp>=0)out.push(p);if((sp>=0)!==(sq>=0)){const k=sp/(sp-sq);out.push([p[0]+k*(q[0]-p[0]),p[1]+k*(q[1]-p[1])])}}
  poly=out;if(!poly.length)break}return poly}
const rp=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
function area(p){let s=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];s+=p[i][0]*q[1]-q[0]*p[i][1]}return s/2}
const buckets={}; // key -> {mat, geos:[]}
function addGeo(key,mat,g){(buckets[key]=buckets[key]||{mat,geos:[]}).geos.push(g)}
function merge(geos){
 let n=0;const gs=geos.map(g=>{g=g.index?g.toNonIndexed():g;n+=g.attributes.position.count;return g});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;
 for(const g of gs){if(!g.attributes.normal)g.computeVertexNormals();P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);
  if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose()}
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('uv',new THREE.BufferAttribute(U,2));return m}
function boardPoly(poly,z0,z1){const sh=new THREE.Shape(poly.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(sh,{depth:z1-z0,bevelEnabled:false});g.translate(0,0,z0);return g}
// unit box instanced via merged transformed geometries
const _box=new THREE.BoxGeometry(1,1,1), _cyl=new THREE.CylinderGeometry(0.5,0.5,1,10).rotateX(Math.PI/2);
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler();
function box(key,mat,cx,cy,cz,sx,sy,sz,head=0,pitch=0,cyl=false){
 _e.set(0,-pitch,head,'ZYX');_q.setFromEuler(_e);_m.compose(new THREE.Vector3(cx,cy,cz),_q,new THREE.Vector3(sx,sy,sz));
 const g=(cyl?_cyl:_box).clone().applyMatrix4(_m);
 // world-ish uv for long boxes: keep box uv scaled by length so wood grain does not stretch
 const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(sx,sz),uv.getY(i)*Math.min(sy,sz));
 addGeo(key,mat,g)}
function seg(key,mat,p0,z0,p1,z1,w,h,cyl=false){ // box running from p0,z0 to p1,z1 (center line), width w, height h
 const dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy),dz=z1-z0,len=Math.hypot(L,dz);
 box(key,mat,(p0[0]+p1[0])/2,(p0[1]+p1[1])/2,(z0+z1)/2,len,w,h,Math.atan2(dy,dx),Math.atan2(dz,L),cyl)}

// ---------- materials ----------
const MC={};
function std(key,opts){if(MC[key])return MC[key];return MC[key]=new THREE.MeshStandardMaterial(Object.assign({roughness:0.8,metalness:0},opts))}
function woodMat(colKey,rot,seed){const hex=COL[colKey]||colKey;const k='w'+hex+rot.toFixed(3)+seed;if(MC[k])return MC[k];
 const tx=woodTex(hex,seed).clone();tx.needsUpdate=true;tx.repeat.set(0.5,7);tx.rotation=rot;tx.center.set(0,0);
 return MC[k]=new THREE.MeshStandardMaterial({map:tx,roughness:0.85})}
function solid(colKey){const hex=COL[colKey]||colKey;return std('s'+hex,{color:new THREE.Color(hex).convertSRGBToLinear(),roughness:0.6})}

// ---------- house wall behind the deck (measured from the scan, front face y=-8.02) ----------
function sidingTex(){if(texCache.sid)return texCache.sid;const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');const r=rnd(11);
 x.fillStyle='#fff';x.fillRect(0,0,512,256);for(let i=0;i<300;i++){x.fillStyle='rgba(0,0,0,'+(r()*0.04)+')';x.fillRect(r()*512,0,1+r()*2,256)}
 for(let i=0;i<5;i++){x.fillStyle='rgba(0,0,0,.42)';x.fillRect(i*102.4,0,3,256);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(i*102.4+3,0,1,256)}
 const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;tx.repeat.set(1,1);return texCache.sid=tx}
const WY=-8.02;
const OPEN=[ // x0,x1,z0,z1,type
 [-7.42,-5.68,0.06,2.14,'slide'],[-2.72,-1.08,0.06,2.12,'slide'],[1.03,1.87,0.06,2.18,'door'],[2.25,5.19,1.12,2.55,'bank']];
const ROOF=[[-10.25,-5.45,3.05],[-3.65,0.15,3.05],[0.15,5.5,2.68]];
function buildWall(){
 houseG.traverse(o=>{if(o.geometry)o.geometry.dispose()});W.remove(houseG);houseG=new THREE.Group();W.add(houseG);
 const add=(g,m,sh=true)=>{const me=new THREE.Mesh(g,m);me.castShadow=sh;me.receiveShadow=true;houseG.add(me);return me};
 const wc=new THREE.Color(COL[S.wcol]).convertSRGBToLinear();
 const sid=new THREE.MeshStandardMaterial({map:sidingTex(),color:wc,roughness:0.9});
 const trim=new THREE.MeshStandardMaterial({color:new THREE.Color('#ece7da').convertSRGBToLinear(),roughness:0.6});
 const glass=new THREE.MeshStandardMaterial({color:new THREE.Color('#33414d').convertSRGBToLinear(),roughness:0.12,metalness:0.6});
 const frame=new THREE.MeshStandardMaterial({color:new THREE.Color('#5b5b58').convertSRGBToLinear(),roughness:0.5,metalness:0.3});
 const doorM=new THREE.MeshStandardMaterial({color:new THREE.Color('#6e1d18').convertSRGBToLinear(),roughness:0.55});
 const roofM=new THREE.MeshStandardMaterial({color:new THREE.Color('#4a4d52').convertSRGBToLinear(),roughness:0.95,side:THREE.DoubleSide});
 const gut=new THREE.MeshStandardMaterial({color:new THREE.Color('#aab2ba').convertSRGBToLinear(),roughness:0.5,metalness:0.2});
 // wall outline with steps in the top line, openings as holes
 const top=[[-10.12,3.05],[-5.45,3.05],[-5.45,3.45],[-3.65,3.45],[-3.65,3.05],[0.15,3.05],[0.15,2.68],[5.36,2.68]];
 const sh=new THREE.Shape();sh.moveTo(-10.12,-0.3);sh.lineTo(5.36,-0.3);for(let i=top.length-1;i>=0;i--)sh.lineTo(top[i][0],top[i][1]);sh.lineTo(-10.12,-0.3);
 for(const[x0,x1,z0,z1]of OPEN){const h=new THREE.Path();h.moveTo(x0,z0);h.lineTo(x0,z1);h.lineTo(x1,z1);h.lineTo(x1,z0);h.lineTo(x0,z0);sh.holes.push(h)}
 const wg=new THREE.ExtrudeGeometry(sh,{depth:0.12,bevelEnabled:false});
 const uv=wg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/1.024,uv.getY(i)/2.0);
 wg.rotateX(Math.PI/2);wg.translate(0,WY+0.12,0);add(wg,sid);
 // a box in wall coordinates: x range, z range, depth out from the wall face (negative y)
 const bx=(m,x0,x1,z0,z1,d0,d1)=>add(new THREE.BoxGeometry(x1-x0,d1-d0,z1-z0).translate((x0+x1)/2,WY-(d0+d1)/2,(z0+z1)/2),m);
 for(const[x0,x1,z0,z1,ty]of OPEN){const c=0.09,p=0.03;
  bx(trim,x0-c,x0,z0,z1+c,-0.005,p);bx(trim,x1,x1+c,z0,z1+c,-0.005,p);bx(trim,x0-c,x1+c,z1,z1+c,-0.005,p);
  if(ty==='bank'){bx(trim,x0-c-0.03,x1+c+0.03,z0-0.06,z0,-0.005,p+0.03);}
  if(ty==='door'){bx(doorM,x0,x1,z0,z1,0.04,0.08);
   for(const[zz0,zz1]of[[0.25,0.95],[1.15,1.95]])for(const k of[0,1]){const a=x0+0.1+k*(x1-x0-0.2)/2+0.02,b=a+(x1-x0-0.2)/2-0.04;bx(doorM,a,b,zz0,zz1,0.035,0.045)}
   add(new THREE.SphereGeometry(0.03,12,8).translate(x1-0.09,WY-0.03,1.0),gut)}
  else{const n=ty==='bank'?5:2;const w=(x1-x0)/n;bx(glass,x0,x1,z0,z1,0.04,0.05);
   for(let i=0;i<n;i++){const a=x0+i*w,b=a+w,f=0.05;bx(frame,a,a+f,z0,z1,0.02,0.06);bx(frame,b-f,b,z0,z1,0.02,0.06);bx(frame,a,b,z0,z0+f,0.02,0.06);bx(frame,a,b,z1-f,z1,0.02,0.06);
    if(ty==='bank')bx(frame,a,b,(z0+z1)/2-0.025,(z0+z1)/2+0.025,0.02,0.06)}
   if(ty==='slide')bx(trim,x0,x1,z0,z0+0.03,-0.02,0.04)}}
 // eaves: soffit, fascia with gutter, sloped roof strip
 for(const[x0,x1,ze]of ROOF){const o=0.78,L=1.4;
  bx(trim,x0,x1,ze-0.01,ze+0.01,0.0,o);
  bx(gut,x0,x1,ze-0.02,ze+0.17,o,o+0.05);bx(gut,x0,x1,ze+0.02,ze+0.14,o+0.05,o+0.15);
  const g=new THREE.BoxGeometry(x1-x0,L,0.05);g.rotateX(Math.atan(0.36));g.translate((x0+x1)/2,WY-o+L/2*Math.cos(Math.atan(0.36)),ze+0.2+L/2*Math.sin(Math.atan(0.36)));add(g,roofM)}
 // downspout at the left corner
 add(new THREE.CylinderGeometry(0.04,0.04,3.4,10).rotateX(Math.PI/2).translate(-10.0,WY-0.08,1.35),gut);
 houseG.visible=S.wall3d;wallScanG.visible=S.scan&&!S.wall3d;
}

// ---------- surroundings: lawn, palms, beach and sea in front of the deck (just for fun) ----------
function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.encoding=THREE.sRGBEncoding;if(rep)tx.repeat.set(rep,rep);tx.anisotropy=8;return tx}
function buildEnv(){
 envG.traverse(o=>{if(o.geometry)o.geometry.dispose()});W.remove(envG);envG=new THREE.Group();W.add(envG);
 const sea=S.env==='sea';const view=document.querySelector('.view');
 if(!sea){scene.background=null;scene.fog=null;view.style.background='';dirty=true;return}
 const r=rnd(42);
 const sky=canvasTex(8,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5d9bd6');g.addColorStop(0.55,'#a9d0ee');g.addColorStop(1,'#e6f1f6');x.fillStyle=g;x.fillRect(0,0,w,h)});
 scene.background=sky;scene.fog=new THREE.Fog(0xcfe4f0,150,1600);view.style.background='#a9d0ee';
 const grass=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#5f8f3a';x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=r();x.fillStyle=v<.5?'rgba(40,80,20,.35)':'rgba(150,190,90,.3)';x.fillRect(r()*w,r()*h,1,2+r()*3)}},60);
 const sand=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#e3cfa0';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle=r()<.5?'rgba(120,100,60,.15)':'rgba(255,255,255,.2)';x.fillRect(r()*w,r()*h,1,1)}},40);
 const add=(g,m,sh)=>{const me=new THREE.Mesh(g,m);me.receiveShadow=true;me.castShadow=!!sh;envG.add(me);return me};
 const G0=-1.95;
 // lawn around the house (just below the scanned ground), a sand slope, then the sea
 add(new THREE.PlaneGeometry(400,180).translate(0,-40+90,G0),new THREE.MeshStandardMaterial({map:grass,roughness:1}));
 const sl=new THREE.PlaneGeometry(400,30);sl.rotateX(Math.atan(6.5/30));sl.translate(0,-55,G0-3.25);add(sl,new THREE.MeshStandardMaterial({map:sand,roughness:1}));
 add(new THREE.PlaneGeometry(400,30).translate(0,-85,G0-6.6),new THREE.MeshStandardMaterial({map:sand,roughness:1}));
 add(new THREE.PlaneGeometry(6000,3000).translate(0,-90-1500,G0-6.8),new THREE.MeshStandardMaterial({color:new THREE.Color('#1f6f93').convertSRGBToLinear(),roughness:0.25,metalness:0.35}));
 // gentle hills far behind the house
 const hill=new THREE.MeshStandardMaterial({color:new THREE.Color('#4e7a3a').convertSRGBToLinear(),roughness:1});
 for(let i=0;i<7;i++){const g=new THREE.SphereGeometry(60+r()*50,24,12,0,Math.PI*2,0,Math.PI/2);g.scale(1,0.6,0.35);g.translate(-300+i*100+r()*40,180+r()*80,G0-2);add(g,hill)}
 // palms
 const trunkM=new THREE.MeshStandardMaterial({color:new THREE.Color('#8a6a48').convertSRGBToLinear(),roughness:0.9});
 const leafM=new THREE.MeshStandardMaterial({color:new THREE.Color('#3f7d2c').convertSRGBToLinear(),roughness:0.8,side:THREE.DoubleSide});
 const tg=[],lg=[];
 const palm=(x,y,z,hgt)=>{const lean=(r()-.5)*0.5,dir=r()*Math.PI*2;let px=x,py=y,pz=z;const n=8;
  for(let i=0;i<n;i++){const f=(i+1)/n,nx=x+Math.cos(dir)*lean*hgt*f*f,ny=y+Math.sin(dir)*lean*hgt*f*f,nz=z+hgt*f;const L=Math.hypot(nx-px,ny-py,nz-pz);
   const c=new THREE.CylinderGeometry(0.16-0.05*f,0.2-0.05*f,L,8);c.rotateX(Math.PI/2);c.lookAt(new THREE.Vector3(nx-px,ny-py,nz-pz));c.translate((px+nx)/2,(py+ny)/2,(pz+nz)/2);tg.push(c);px=nx;py=ny;pz=nz}
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2+r()*0.3,len=3+r()*1.5;const p=new THREE.PlaneGeometry(len,0.7,6,1);const pa=p.attributes.position;
   for(let i=0;i<pa.count;i++){const u=(pa.getX(i)+len/2)/len;pa.setZ(i,-1.6*u*u);pa.setY(i,pa.getY(i)*(1-u*0.8))}
   p.translate(len/2,0,0);p.rotateZ(a);p.translate(px,py,pz);lg.push(p)}};
 for(let i=0;i<34;i++){const x=-80+r()*160,y=-22-r()*40;if(y>-30&&x>-16&&x<10)continue;const z=y<-40?G0-Math.min(6.5,(-40-y)*0.22):G0;palm(x,y,z,6+r()*4)}
 for(const[x,y]of[[-16,-12],[9,-14],[-20,-4],[12,-5],[-24,6],[16,8]])palm(x,y,G0+0.3,7+r()*2);
 add(merge(tg),trunkM,true);add(merge(lg),leafM,true);
 dirty=true}

// ---------- build the deck ----------
let Q={},MT={};
function build(){
 for(const k in buckets)delete buckets[k];
 deckG.traverse(o=>{if(o.geometry)o.geometry.dispose()});W.remove(deckG);deckG=new THREE.Group();W.add(deckG);
 const xL=XL0,xR=XL0+S.len,yF=YW-S.depth;
 let bump=S.bump, bw=Math.min(S.bw,S.len), bx=Math.max(xL,Math.min(xR-bw,xL+S.bpos)), yB=yF-S.bd;
 const fw=S.frame?BOARD+GAP:0;
 // ---- edges (outward normals) ----
 const E=[];const ed=(id,side,a,b,n,o={})=>E.push(Object.assign({id,side,a,b,n,len:Math.hypot(b[0]-a[0],b[1]-a[1]),zt:T},o));
 const land=S.landing&&bump&&xR-bx-bw>0.3;const xb=bx+bw,wT=land?Math.min(S.lw,xR-xb):0,wB=wT*0.46,TL=T-0.155;
 ed('left','left',[xL,YW],[xL,yF],[-1,0]);
 if(bump){ if(bx-xL>0.05)ed('frontL','front',[xL,yF],[bx,yF],[0,-1]);
  ed('bumpL','bump',[bx,yF],[bx,yB],[-1,0]);ed('bumpF','bump',[bx,yB],[bx+bw,yB],[0,-1]);ed('bumpR','bump',[bx+bw,yB],[bx+bw,yF],[1,0],land?{noSkirt:1,noRail:1}:{});
  if(land){ed('frontRL','front',[xb,yF],[xb+wT,yF],[0,-1],{noSkirt:1,noRail:1});
   const dx=wB-wT,dy=yB-yF,dl=Math.hypot(dx,dy);ed('landD','land',[xb+wT,yF],[xb+wB,yB],[-dy/dl,dx/dl],{zt:TL,noRail:1});ed('landF','land',[xb+wB,yB],[xb,yB],[0,-1],{zt:TL,noRail:1});
   if(xR-xb-wT>0.05)ed('frontR','front',[xb+wT,yF],[xR,yF],[0,-1])}
  else if(xR-bx-bw>0.05)ed('frontR','front',[bx+bw,yF],[xR,yF],[0,-1]);}
 else ed('frontR','front',[xL,yF],[xR,yF],[0,-1]);
 ed('right','right',[xR,yF],[xR,YW],[1,0]);
 const P=(e,s)=>[e.a[0]+(e.b[0]-e.a[0])*s/e.len,e.a[1]+(e.b[1]-e.a[1])*s/e.len];

 // ---- decking ----
 const rects=[{p:rp(xL+fw,xR-fw,yF+fw,YW+0.02),z:T}]; if(bump)rects.push({p:rp(bx+fw,bx+bw-fw,yB+fw,yF+fw),z:T});
 const LP=land?[[xb,yB],[xb+wB,yB],[xb+wT,yF],[xb,yF]]:null; if(land)rects.push({p:LP,z:TL});
 const ang={par:0,perp:Math.PI/2,d45:Math.PI/4,d135:3*Math.PI/4}[S.dir];
 let boardLen=0;MT={row:{},frame:[],tread:[],runs:[],posts:{},bal:0,fas:[],batt:0,sk:[]};
 const addField=(rc,th,tag)=>{const u=[Math.cos(th),Math.sin(th)],v=[-Math.sin(th),Math.cos(th)];
  const cs=rc.p;
  const pv=cs.map(p=>p[0]*v[0]+p[1]*v[1]),pu=cs.map(p=>p[0]*u[0]+p[1]*u[1]);
  const v0=Math.min(...pv),v1=Math.max(...pv),u0=Math.min(...pu),u1=Math.max(...pu);const pitch=BOARD+GAP;let k=0;
  for(let vv=v0;vv<v1;vv+=pitch,k++){const LB=(S.blen||16)*FT;let s=u0-((k*1.63)%LB);
   for(;s<u1;s+=LB){const a=s,b=s+LB-GAP,c=vv,d=Math.min(vv+BOARD,v1);
    const poly=[[a,c],[b,c],[b,d],[a,d]].map(([uu,w])=>[u[0]*uu+v[0]*w,u[1]*uu+v[1]*w]);
    const cp=clipConvex(poly,rc.p);if(cp.length<3||Math.abs(area(cp))<1e-4)continue;
    const sd=(k*7+Math.floor(s))%3;boardLen+=Math.abs(area(cp))/BOARD;{const rk=tag+th.toFixed(2)+'|'+k+'|'+rc.p[0][0].toFixed(2);MT.row[rk]=(MT.row[rk]||0)+Math.abs(area(cp))/BOARD}
    addGeo('deck'+tag+sd+th,woodMat(S.dcol,th,sd+1),boardPoly(cp,rc.z-BT,rc.z))}}};
 if(S.dir==='herr'){ // herringbone: alternate 45/135 in 0.6 m bands across the length
  for(const rc of rects){const xs=rc.p.map(p=>p[0]),ys=rc.p.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),bandW=0.9;let i=0;
   for(let x=x0;x<x1;x+=bandW,i++){const cp=clipConvex(rc.p,rp(x,Math.min(x1,x+bandW-0.004),Math.min(...ys),Math.max(...ys)));if(cp.length>2)addField({p:cp,z:rc.z},i%2?Math.PI/4:3*Math.PI/4,'h')}}}
 else for(const rc of rects)addField(rc,ang,'f');
 // picture frame boards along exposed edges
 if(S.frame){const fm0=woodMat(S.fcol,0,4),fm9=woodMat(S.fcol,Math.PI/2,4);
  const fr=(a,b,c,d)=>{if(b-a<0.02||d-c<0.02)return;const horiz=(b-a)>(d-c);boardLen+=Math.max(b-a,d-c);MT.frame.push(Math.max(b-a,d-c));addGeo('fr'+horiz,horiz?fm0:fm9,boardPoly([[a,c],[b,c],[b,d],[a,d]],T-BT,T))};
  fr(xL,xL+fw,yF,YW+0.02);fr(xR-fw,xR,yF,YW+0.02);
  if(bump){fr(xL+fw,bx,yF,yF+fw);fr(bx+bw,xR-fw,yF,yF+fw);fr(bx,bx+fw,yB,yF+fw);fr(bx+bw-fw,bx+bw,yB,yF+fw);fr(bx+fw,bx+bw-fw,yB,yB+fw)}
  else fr(xL+fw,xR-fw,yF,yF+fw)}
 // dark underlay so board gaps read
 const under=std('under',{color:0x1a1714});
 addGeo('under',under,boardPoly([[xL,yF],[xR,yF],[xR,YW],[xL,YW]],T-BT-0.03,T-BT-0.005));
 if(bump)addGeo('under',under,boardPoly([[bx,yB],[bx+bw,yB],[bx+bw,yF],[bx,yF]],T-BT-0.03,T-BT-0.005));
 if(land)addGeo('under',under,boardPoly(LP,TL-BT-0.03,TL-BT-0.005));

 // ---- framing: rim/fascia, joists, beam, posts ----
 const ptw=std('ptw',{color:new THREE.Color('#7d6a4c').convertSRGBToLinear()});
 RIM=S.fh||0.235;
 const fasc=S.fascia==='deck'?woodMat(S.dcol,0,9):solid(S.fascia);const fasc2=S.fcol2==='deck'?woodMat(S.dcol,0,8):solid(S.fcol2);
 const zr=T-BT, zrb=zr-RIM;
 for(const e of E){const ex=e.b[0]-e.a[0],ey=e.b[1]-e.a[1];const o=[e.n[0]*0.0125,e.n[1]*0.0125];
  const z=e.zt-BT,A=[e.a[0]+o[0],e.a[1]+o[1]],Bq=[e.b[0]+o[0],e.b[1]+o[1]];seg('fascia',fasc,A,z-RIM/2,Bq,z-RIM/2,0.025,RIM);MT.fas.push(e.len);
  const o2=[e.n[0]*0.03,e.n[1]*0.03],A2=[e.a[0]+o2[0],e.a[1]+o2[1]],B2=[e.b[0]+o2[0],e.b[1]+o2[1]];
  if(S.fst==='band')seg('fascia2',fasc2,A2,z-0.045,B2,z-0.045,0.02,0.09);
  if(S.fst==='double'){seg('fascia2',fasc2,A2,z-RIM*0.25,B2,z-RIM*0.25,0.02,RIM*0.5-0.008)}
  if(S.fst==='batten'){const n=Math.max(1,Math.round(e.len/1.22));MT.batt+=n+1;for(let k=0;k<=n;k++){const f=Math.min(e.len-0.03,Math.max(0.03,e.len*k/n));const p=P(e,f);box('fascia2',fasc2,p[0]+o2[0],p[1]+o2[1],z-RIM/2,0.06,0.02,RIM,Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0]))}}}
 if(land){for(let y=yB+0.2;y<yF;y+=0.406){const f=(y-yB)/(yF-yB);seg('joist',ptw,[xb,y],TL-BT-0.1,[xb+wB+(wT-wB)*f-0.05,y],TL-BT-0.1,0.04,0.19)}
  for(const p of[[xb+wB-0.1,yB+0.1],[xb+0.1,yB+0.1]]){const g=gz(p[0]),zb=TL-BT-RIM;if(zb-g>0.05)box('joist',ptw,p[0],p[1],(zb+g)/2,0.14,0.14,zb-g)}}
 for(let x=xL+0.2;x<xR-0.1;x+=0.406){const inB=bump&&x>bx&&x<bx+bw;seg('joist',ptw,[x,YW],zr-0.1,[x,(inB?yB:yF)+0.05],zr-0.1,0.04,0.19)}
 const posts=[];const beamLine=(x0,x1,y)=>{seg('joist',ptw,[x0,y+0.3],zrb+0.02,[x1,y+0.3],zrb+0.02,0.09,0.25);const n=Math.ceil((x1-x0)/2.4);for(let i=0;i<=n;i++)posts.push([x0+0.1+(x1-x0-0.2)*i/n,y+0.3])};
 if(bump){if(bx-xL>0.3)beamLine(xL,bx,yF);if(xR-bx-bw>0.3)beamLine(bx+bw,xR,yF);beamLine(bx,bx+bw,yB)}else beamLine(xL,xR,yF);
 if(bump)beamLine(bx,bx+bw,yF);
 for(const p of posts){const g=gz(p[0]);if(zrb-g>0.1)box('joist',ptw,p[0],p[1],(zrb+g)/2,0.14,0.14,zrb-g)}

 // ---- stairs ----
 let stairInfo=null;const cuts={};
 if(S.stairs){const e=E.find(e=>e.id===S.sedge)||E.find(e=>e.side==='front')||E[1];
  const w=Math.min(S.sw,e.len-0.1);const s0=w/2+(e.len-w)*S.spos;
  const c=P(e,s0),tv=[(e.b[0]-e.a[0])/e.len,(e.b[1]-e.a[1])/e.len],n=e.n;
  let rise=T-gz(c[0]+n[0]*0.8);let N=Math.max(1,Math.ceil(rise/0.19));const run=0.28;
  rise=T-gz(c[0]+n[0]*N*run*0.6);N=Math.max(1,Math.ceil(rise/0.19));const rr=rise/N;
  cuts[e.id]=[s0-w/2,s0+w/2];stairInfo={N,rise};
  const head=Math.atan2(tv[1],tv[0]);
  for(let i=1;i<N;i++){const z=T-i*rr;const d=(i-0.5)*run;const cx=c[0]+n[0]*d,cy=c[1]+n[1]*d;
   for(let b=0;b<2;b++){const off=(b-0.5)*0.145;addGeo('tread',woodMat(S.dcol,head,2),boardPoly(rectPts(cx+n[0]*off,cy+n[1]*off,w,0.14,tv),z-BT,z));boardLen+=w;MT.tread.push(w)}
   box('fascia',fasc,c[0]+n[0]*(i-1)*run+n[0]*0.012,c[1]+n[1]*(i-1)*run+n[1]*0.012,z+rr/2-BT/2,0.02,w,rr,head+Math.PI/2)}
  box('fascia',fasc,c[0]+n[0]*(N-1)*run+n[0]*0.012,c[1]+n[1]*(N-1)*run+n[1]*0.012,T-N*rr+rr/2-BT/2,0.02,w,rr,head+Math.PI/2);
  for(const k of[-0.5,0,0.5]){const p0=[c[0]+tv[0]*k*(w-0.06),c[1]+tv[1]*k*(w-0.06)];const p1=[p0[0]+n[0]*N*run,p0[1]+n[1]*N*run];
   seg('joist',ptw,p0,zr-0.12,p1,T-rise,0.04,0.24)}
  // stair rails when 4 or more risers
  if(N>=4&&S.rail!=='none')for(const k of[-0.5,0.5]){const p0=[c[0]+tv[0]*k*(w+0.05),c[1]+tv[1]*k*(w+0.05)];const p1=[p0[0]+n[0]*(N-1)*run,p0[1]+n[1]*(N-1)*run];
   railRun(p0,T,p1,T-(N-1)*rr,true,[tv[0]*Math.sign(k),tv[1]*Math.sign(k)])}
 }
 function rectPts(cx,cy,w,d,tv){const nv=[-tv[1],tv[0]];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[cx+tv[0]*a*w/2+nv[0]*b*d/2,cy+tv[1]*a*w/2+nv[1]*b*d/2])}

 // ---- railing ----
 let railLen=0;
 function railRun(p0,z0,p1,z1,stair,nrm=[0,0],ext={b0:0,b1:0,c0:0,c1:0}){const pw=PWm();
  const H=S.rh,L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);if(L<0.15)return;if(!stair)railLen+=L;
  {const n=Math.max(1,Math.ceil(L/(S.pspace*FT)-1e-6));MT.runs.push({L,n,stair,H});for(let i=0;i<=n;i++){const x=p0[0]+(p1[0]-p0[0])*i/n,y=p0[1]+(p1[1]-p0[1])*i/n;MT.posts[x.toFixed(1)+','+y.toFixed(1)]=1}}
  const pc=S.rcol==='deck'?woodMat(S.dcol,0,3):solid(S.rcol);
  if(S.rail==='modern'){ // cedar 6x6 posts and flat cedar cap, dark horizontal bars running through
   const ced=woodMat('cedar',Math.atan2(p1[1]-p0[1],p1[0]-p0[0]),5),cedP=woodMat('cedar',Math.PI/2,5),bar=S.rcol==='deck'?woodMat(S.dcol,0,3):solid(S.rcol);
   const nP=Math.max(1,Math.ceil(L/(S.pspace*FT)-1e-6));const at=f=>[p0[0]+(p1[0]-p0[0])*f,p0[1]+(p1[1]-p0[1])*f];const zt=f=>z0+(z1-z0)*f;
   for(let i=0;i<=nP;i++){const p=at(i/nP),z=zt(i/nP);box('mpost',cedP,p[0],p[1],z+(H-0.02)/2,pw,pw,H-0.02)}
   const dl=Math.hypot(p1[0]-p0[0],p1[1]-p0[1])||1,dv=[(p1[0]-p0[0])/dl,(p1[1]-p0[1])/dl];
   const ex=(p,k,s)=>[p[0]+dv[0]*k*s,p[1]+dv[1]*k*s];
   seg('mcap',ced,ex(p0,-1,ext.c0),z0+H,ex(p1,1,ext.c1),z1+H,0.19,0.04);
   const off=pw/2+0.0125,q0=ex([p0[0]+nrm[0]*off,p0[1]+nrm[1]*off],-1,ext.b0),q1=ex([p1[0]+nrm[0]*off,p1[1]+nrm[1]*off],1,ext.b1);
   for(let h=0.1;h<H-0.08;h+=0.115)seg('bal',bar,q0,z0+h,q1,z1+h,0.025,0.045);
   return}
  const nP=Math.max(1,Math.ceil(L/(S.pspace*FT)-1e-6));const at=f=>[p0[0]+(p1[0]-p0[0])*f,p0[1]+(p1[1]-p0[1])*f];const zt=f=>z0+(z1-z0)*f;
  for(let i=0;i<=nP;i++){const p=at(i/nP),z=zt(i/nP);box('post',pc,p[0],p[1],z+(H+0.05)/2,pw,pw,H+0.05);
   box('post',pc,p[0],p[1],z+H+0.06,pw+0.04,pw+0.04,0.03);
   if(S.lights)box('light',std('light',{color:0xfff1c8,emissive:0xffd890,emissiveIntensity:1.4}),p[0],p[1],z+H+0.085,0.07,0.07,0.02)}
  const tr=[p0[0],p0[1]],ta=[p1[0],p1[1]];
  seg('post',pc,tr,z0+H+0.03,ta,z1+H+0.03,0.14,0.035);
  if(S.rail!=='glass'&&S.rail!=='cable')seg('post',pc,tr,z0+0.09,ta,z1+0.09,0.06,0.04);
  const dz=z1-z0;
  if(S.rail==='wood'||S.rail==='alum'){const sp=S.rail==='wood'?0.14:0.12;const n=Math.floor(L/sp);
   MT.bal+=Math.max(0,n-1);for(let i=1;i<n;i++){const f=i/n,p=at(f),zb=zt(f)+0.11,ztp=zt(f)+H+0.012;
    if(S.rail==='wood')box('bal',pc,p[0],p[1],(zb+ztp)/2,0.038,0.038,ztp-zb);else box('bal',solid('black'),p[0],p[1],(zb+ztp)/2,0.018,0.018,ztp-zb,0,0,true)}}
  if(S.rail==='cable'){const steel=std('steel',{color:0xb8bcc0,metalness:0.9,roughness:0.3});for(let h=0.1;h<H-0.02;h+=0.08)seg('bal',steel,tr,z0+h,ta,z1+h,0.006,0.006,true)}
  if(S.rail==='horiz'){for(let h=0.13;h<H-0.05;h+=0.13)seg('bal',pc,tr,z0+h,ta,z1+h,0.025,0.09)}
  if(S.rail==='glass'){const gl=MC.glass||(MC.glass=new THREE.MeshPhysicalMaterial({color:0xcfe6ee,transparent:true,opacity:0.28,roughness:0.05,metalness:0}));
   for(let i=0;i<nP;i++){const a=at(i/nP+0.008),b=at((i+1)/nP-0.008);seg('glass',gl,a,zt(i/nP)+0.06+(H-0.1)/2,b,zt((i+1)/nP)+0.06+(H-0.1)/2,0.012,H-0.12)}}
 }
 const dirOf=e=>[(e.b[0]-e.a[0])/e.len,(e.b[1]-e.a[1])/e.len];
 const corner=(e1,e2)=>{if(!e1||!e2||Math.hypot(e1.b[0]-e2.a[0],e1.b[1]-e2.a[1])>1e-3)return 0;const d1=dirOf(e1),d2=dirOf(e2);const c=d1[0]*d2[1]-d1[1]*d2[0];return Math.abs(c)<1e-3?0:(c>0?1:-1)};
 if(S.rail!=='none')E.forEach((e,i)=>{if(e.noRail||!S.sides[e.side])return;const cut=cuts[e.id];
  const ivs=cut?[[0,cut[0]],[cut[1],e.len]]:[[0,e.len]];
  const cs=corner(E[i-1],e),ce=corner(e,E[i+1]);
  // inset runs from the edge; at corners both runs share one post (convex 1, concave -1)
  const ins=0.06;for(let[s0,s1]of ivs){if(s1-s0<0.2)continue;const ext={b0:0,b1:0,c0:0,c1:0};
   const hp=PWm()/2;if(s0===0&&cs){s0+=cs*ins;ext.b0=cs>0?hp+0.0145:-hp;ext.c0=hp+0.025}
   if(s1===e.len&&ce){s1-=ce*ins;ext.b1=ce>0?hp+0.0145:-hp;ext.c1=hp+0.025}
   const a=P(e,s0),b=P(e,s1);const o=[-e.n[0]*ins,-e.n[1]*ins];
   railRun([a[0]+o[0],a[1]+o[1]],T,[b[0]+o[0],b[1]+o[1]],T,false,e.n,ext)}});

 // ---- skirting ----
 let skA=0;
 if(S.skirt!=='none'){
  const tx=skirtTex(S.skirt);const col=S.skirt==='stone'?'#ffffff':(S.scol==='deck'?COL[S.dcol]:COL[S.scol]);
  const open=['latd','lats','slat'].includes(S.skirt);
  const mat=std('sk'+S.skirt+col,{map:tx,color:new THREE.Color(col).convertSRGBToLinear(),alphaTest:open?0.5:0,side:THREE.DoubleSide,roughness:0.85});
  const back=std('skback',{color:0x0d0d0c,side:THREE.DoubleSide});
  const trim=S.scol==='deck'?woodMat(S.dcol,0,6):solid(S.scol);
  for(const e of E){if(e.noSkirt)continue;const zrb=e.zt-BT-RIM;const st=Math.max(2,Math.ceil(e.len/0.2));const pos=[],uv=[],bpos=[];const o=[e.n[0]*0.0,e.n[1]*0.0];
   for(let i=0;i<st;i++){for(const f of[i/st,(i+1)/st]){}
    const f0=i/st,f1=(i+1)/st,p0=P(e,f0*e.len),p1=P(e,f1*e.len);const g0=gz(p0[0])+0.03,g1=gz(p1[0])+0.03;const top=zrb+0.02;
    if(top-g0<0.04&&top-g1<0.04)continue;const b0=Math.min(g0,top),b1=Math.min(g1,top);
    const q=[[p0,b0,f0],[p1,b1,f1],[p1,top,f1],[p0,top,f0]];const tri=[0,1,2,0,2,3];
    for(const k of tri){const[p,z,f]=q[k];pos.push(p[0]+o[0],p[1]+o[1],z);uv.push(f*e.len,z);bpos.push(p[0]-e.n[0]*0.25,p[1]-e.n[1]*0.25,z)}
    skA+=((top-b0)+(top-b1))/2*(f1-f0)*e.len}
   {let mh=0;for(let i=0;i<=st;i++){const p=P(e,e.len*i/st);mh=Math.max(mh,zrb+0.02-(gz(p[0])+0.03))}MT.sk.push({len:e.len,mh})}
   if(!pos.length)continue;
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();addGeo('skirt',mat,g);
   if(open){const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(bpos,3));g2.computeVertexNormals();addGeo('skback',back,g2)}
   if(open||S.skirt==='bb'){seg('sktrim',trim,[e.a[0]+e.n[0]*0.012,e.a[1]+e.n[1]*0.012],zrb-0.03,[e.b[0]+e.n[0]*0.012,e.b[1]+e.n[1]*0.012],zrb-0.03,0.025,0.09)}
   if(S.skirt==='latd'||S.skirt==='lats'){ // 4x8 ft sheets: vertical seam strips every 8 ft, horizontal seam 4 ft below the top
    const SW=(S.lor==='v'?4:8)*FT,SH=(S.lor==='v'?8:4)*FT,top=zrb+0.02,hd=Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0]),on=(s0)=>{const p=P(e,s0);return[p[0]+e.n[0]*0.014,p[1]+e.n[1]*0.014]};
    const vs=[0.03];for(let k=1;k*SW<e.len-0.1;k++)vs.push(k*SW);vs.push(e.len-0.03);
    for(const s0 of vs){const p=on(s0),g=gz(p[0])+0.03;if(top-g>0.05)box('sktrim',trim,p[0],p[1],(top+g)/2,0.064,0.02,top-g,hd)}
    const zs=top-SH,st=Math.max(2,Math.ceil(e.len/0.2));
    for(let i=0;i<st;i++){const s0=e.len*i/st,s1=e.len*(i+1)/st,p0=on(s0),p1=on(s1);if(gz(p0[0])+0.06<zs-0.032&&gz(p1[0])+0.06<zs-0.032)seg('sktrim',trim,p0,zs,p1,zs,0.02,0.064)}}
  }
 }

 // ---- merge buckets into meshes ----
 for(const k in buckets){const b=buckets[k];const m=new THREE.Mesh(merge(b.geos),b.mat);m.castShadow=k!=='glass'&&k!=='under';m.receiveShadow=true;deckG.add(m)}
 const deckArea=(S.len*S.depth+(bump?bw*S.bd:0))+(land?Math.abs(area(LP)):0);
 const posts2=0;
 Q={area:deckArea/(FT*FT),rail:railLen/FT,skirt:skA/(FT*FT),steps:stairInfo?stairInfo.N:0,boards:boardLen/FT};
 scanG.visible=S.scan;oldG.visible=S.old;
 if(houseG.userData.c!==S.wcol){buildWall();houseG.userData.c=S.wcol}
 if(envG.userData.k!==S.env){buildEnv();envG.userData.k=S.env}houseG.visible=S.wall3d;wallScanG.visible=S.scan&&!S.wall3d;
 drawSum();drawMat();dirty=true;save();
}

// ---------- UI ----------
const ftin=m=>{const tot=Math.round(m/FT*12);return Math.floor(tot/12)+'′ '+(tot%12)+'″'};
function save(){try{localStorage.setItem('deckState2',JSON.stringify(S))}catch(e){}}
function drawSum(){const s=document.getElementById('sum');
 const it=[[Math.round(Q.area)+' ft²',t('area')],[Math.round(Q.rail)+' ft',t('rail')],[Math.round(Q.skirt)+' ft²',t('skirtA')],[Q.steps+(S.stairs?'':' —'),t('steps')]];
 s.innerHTML=it.map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}
function drawViews(){document.getElementById('views').innerHTML=Object.keys(VIEWS).map(k=>`<button class="vb${k===curView?' on':''}" data-v="${k}">${t('v.'+k)}</button>`).join('')}
function pills(key,opts,lab){return `<div class="pills" data-k="${key}">${opts.map(o=>`<button data-o="${o}" class="${S[key]===o?'on':''}">${t(lab+'.'+o)}</button>`).join('')}</div>`}
const swOpen=new Set(),swFam={};
const famOf=c=>{for(const k in SWF)if(SWF[k].some(x=>'sw'+x[0]===c))return k;return 'white'};
const cname=o=>SWN[o]||t('c.'+o);
function sw(key,opts){const cur=S[key],isSW=String(cur).startsWith('sw');
 const btn=o=>`<button data-o="${o}" class="${cur===o?'on':''}" title="${cname(o)}" aria-label="${cname(o)}" style="background:${o==='deck'?'linear-gradient(135deg,'+COL[S.dcol]+' 50%,#fff 50%)':COL[o]}"></button>`;
 return `<div class="sw" data-k="${key}">${opts.map(btn).join('')}<button class="swt${isSW?' on':''}" data-swk="${key}" aria-expanded="${swOpen.has(key)}">SW ${swOpen.has(key)?'▴':'▾'}</button></div>`+
  `<div class="cn">${cur&&COL[cur]?cname(cur):''}</div>`+
  (swOpen.has(key)?(()=>{const fm=swFam[key]||famOf(cur);return `<div class="pills fam">${Object.keys(SWF).map(f=>`<button data-fam="${f}" data-fk="${key}" class="${f===fm?'on':''}">${t('fam.'+f)}</button>`).join('')}</div><div class="sw sw50" data-k="${key}">${SWF[fm].map(([n])=>btn('sw'+n)).join('')}</div>`})():'')}
function rng(key,min,max,step,fmt){return `<div class="lb"><span>${t(key==='len'?'len':key)}</span><output id="o_${key}">${fmt(S[key])}</output></div><input type="range" data-r="${key}" min="${min}" max="${max}" step="${step}" value="${S[key]}">`}
function ck(key,lab,sub){const v=sub?S.sides[key]:S[key];return `<label class="chk"><input type="checkbox" data-c="${key}" ${sub?'data-sub="1"':''} ${v?'checked':''}>${t(lab)}</label>`}
const PUB=!!window.DECK_PUBLIC;let OWN=false;const ALLT=['shape','boards','rails','stairs','skirt','fsec','mat','view','renders','code'];let TABS=ALLT.filter(x=>!PUB||x!=='mat');
let tab;try{tab=localStorage.getItem('deckTab')}catch(e){} if(!TABS.includes(tab))tab='shape';
const PDES=()=>(DS.length?DS:(window.DECK_DESIGNS||[]));
const pubLab=()=>lang==='ru'?'Дизайны':'Designs';
function pubDesigns(){return `<p class="note">${lang==='ru'?'Готовые варианты дека. Нажми, чтобы открыть, потом меняй что хочешь.':'Ready-made deck designs. Tap one to open it, then change anything you like.'}</p><div class="row" style="flex-wrap:wrap">${PDES().map((d,i)=>`<button class="btn" data-pd="${i}">${esc(d.name)}</button>`).join('')}<button class="btn" data-orig="1">${lang==='ru'?'Оригинал со скана':'Original from the scan'}</button></div>`}
function sec(id,body){const cl=PUB&&!OWN&&id==='renders';if(cl)body=pubDesigns();return id===tab?`<section class="sec" data-s="${id}"><h2>${cl?pubLab():t(id)}</h2>${body}</section>`:''}
function drawCtl(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
 const se=['frontR','frontL','bumpF','bumpR','bumpL','right','left'].filter(k=>(S.bump||!k.startsWith('bump')&&k!=='frontL')&&!(S.bump&&S.landing&&k==='bumpR'));
 document.getElementById('ctl').innerHTML=`<nav class="tabs" role="tablist">${TABS.map(k=>`<button role="tab" data-tab="${k}" aria-selected="${k===tab}" class="${k===tab?'on':''}">${PUB&&!OWN&&k==='renders'?pubLab():t('tb.'+k)}</button>`).join('')}</nav>`+
 sec('shape',rng('len',8,20,0.05,ftin)+rng('depth',1.5,4.5,0.05,ftin)+ck('bump','bump')+(S.bump?rng('bpos',0,16,0.05,ftin)+rng('bw',1.5,8,0.05,ftin)+rng('bd',0.6,4,0.05,ftin):''))+
 sec('boards',`<div class="lb"><span>${t('dir')}</span></div>`+pills('dir',['par','perp','d45','d135','herr'],'dirs')+`<div class="lb"><span>${t('dcol')}</span></div>`+sw('dcol',DECKC)+ck('frame','frame')+(S.frame?`<div class="lb"><span>${t('fcol')}</span></div>`+sw('fcol',DECKC):''))+
 sec('rails',`<div class="lb"><span>${t('rstyle')}</span></div>`+pills('rail',['modern','alum','wood','cable','glass','horiz','none'],'rs')+
  (S.rail!=='none'?`<div class="lb"><span>${t('rcol')}</span></div>`+sw('rcol',RAILC)+`<div class="lb"><span>${t('rh')}</span></div><div class="pills" data-k="rh">${[0.91,1.07].map(v=>`<button data-o="${v}" class="${S.rh===v?'on':''}">${v===0.91?'36″':'42″'}</button>`).join('')}</div>`+
  `<div class="lb"><span>${t('pspace')}</span></div><div class="pills" data-k="pspace">${[4,6,8,10].map(v=>`<button data-o="${v}" class="${S.pspace===v?'on':''}">${v} ft</button>`).join('')}</div>`+`<div class="lb"><span>${t('psize')}</span></div><div class="pills" data-k="psize">${[4,6].map(v=>`<button data-o="${v}" class="${S.psize===v?'on':''}">${v}×${v}</button>`).join('')}</div>`+`<div class="lb"><span>${t('sides')}</span></div>`+ck('left','left',1)+ck('front','front',1)+(S.bump?ck('bump','bumpS',1):'')+ck('right','right',1)+ck('lights','lights'):''))+
 sec('stairs',(S.bump?ck('landing','land')+(S.landing?rng('lw',0.8,2.5,0.05,ftin):''):'')+ck('stairs','stairOn')+(S.stairs?`<div class="lb"><span>${t('sedge')}</span></div>`+pills('sedge',se,'se')+rng('spos',0,1,0.01,v=>Math.round(v*100)+'%')+rng('sw',0.9,3,0.05,ftin):''))+
 sec('skirt',`<div class="lb"><span>${t('sstyle')}</span></div>`+pills('skirt',['hboard','vboard','bb','slat','latd','lats','stone','none'],'ss')+
  (S.skirt==='latd'||S.skirt==='lats'?`<div class="lb"><span>${t('lor')}</span></div>`+pills('lor',['h','v'],'lo'):'')+
  (S.skirt!=='none'&&S.skirt!=='stone'?`<div class="lb"><span>${t('scol')}</span></div>`+sw('scol',SKC):''))+
 sec('fsec',`<div class="lb"><span>${t('fh')}</span></div><div class="pills" data-k="fh">${[[0.184,'8″ (2×8)'],[0.235,'10″ (2×10)'],[0.286,'12″ (2×12)']].map(([v,l])=>`<button data-o="${v}" class="${S.fh===v?'on':''}">${l}</button>`).join('')}</div>`+
  `<div class="lb"><span>${t('fst')}</span></div>`+pills('fst',['flat','band','double','batten'],'fs')+`<div class="lb"><span>${t('fascia')}</span></div>`+sw('fascia',['deck','cedar','white','gray','charcoal','black','walnut'])+
  (S.fst!=='flat'?`<div class="lb"><span>${t('fcol2')}</span></div>`+sw('fcol2',['white','black','charcoal','cedar','deck','bronze']):''))+
 sec('renders',`<div class="row"><button class="btn" data-orig="1">${t('orig')}</button></div><p class="note">${t('origh')}</p>`+
  `<div class="lb"><span>${t('dname')}</span></div><div class="row"><input id="dn" class="inp" maxlength="60" placeholder="${t('dname')}"><button class="btn" data-dsave="1">${t('dsave')}</button></div><p class="note" id="dmsg"></p>`+
  `<h3>${t('dlist')}</h3><div id="dlist"></div><h3>${t('rsec')}</h3><button class="btn rb" data-render="1">${t('rbtn')}</button><p class="note" id="rmsg">${t('rhelp')}</p><div id="rlist"></div>`)+
 sec('mat',`<div class="lb"><span>${ml('hdDeck')}</span></div><select id="hdDeck" class="inp">${['ww','os','df','rw'].map(k=>`<option value="${k}"${(S.hdDeck||'ww')===k?' selected':''}>${esc(hdName(k))}</option>`).join('')}</select><div class="lb"><span>${t('blen')}</span></div><div class="pills" data-k="blen">${[12,16,20].map(v=>`<button data-o="${v}" class="${S.blen===v?'on':''}">${v} ft</button>`).join('')}</div>`+
  `<div class="lb"><span>${t('waste')}</span></div><div class="pills" data-k="waste">${[5,10,15].map(v=>`<button data-o="${v}" class="${S.waste===v?'on':''}">${v}%</button>`).join('')}</div>`+
  `<div id="mat"></div><div class="row"><button class="btn" id="mcp">${t('mcopy')}</button></div><p class="note" id="mmsg">${t('mnote')}</p>`)+
 sec('view',`<div class="lb"><span>${t('env')}</span></div>`+pills('env',['none','sea'],'envs')+ck('wall3d','wall3d')+(S.wall3d?`<div class="lb"><span>${t('wcol')}</span></div>`+sw('wcol',['tan','white','gray','sage','navy','charcoal']):'')+ck('scan','scan')+ck('old','old'))+
 sec('code',`<textarea id="codeT" aria-label="${t('code')}"></textarea><div class="row"><button class="btn" id="cp">${t('copy')}</button><button class="btn" id="ap">${t('apply')}</button><button class="btn" id="rs">${t('reset')}</button></div><p class="note" id="cmsg">${t('note')}</p>`);
 {const c=document.getElementById('codeT');if(c)c.value=code()}drawRenders();drawDesigns();drawMat();;
}
const code=()=>'DECK1.'+btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({},S,{scan:undefined,old:undefined})))));
// ---------- Home Depot items (links only; prices are typed in by Nazar) ----------
const HDU='https://www.homedepot.com/p/';
const HD={
 ww:{ru:'2×6×16 White Wood, Select decking (не обработанная)',en:'2x6x16 White Wood Appearance Grade Select decking (untreated)',m:'2x6x16 Sel Deck',u:HDU+'2-in-x-6-in-x-16-ft-White-Wood-Appearance-Grade-Select-Decking-Board-2x6x16-Sel-Deck/206276061'},
 os:{ru:'2×6×16 Outdoor Select, обработанная decking',en:'2x6x16 Outdoor Select pressure-treated decking',m:'10021446',u:HDU+'Outdoor-Select-2-in-x-6-in-x-16-ft-Pressure-Treated-Decking-Boards-10021446/100041541'},
 df:{ru:'2×6×16 Douglas-Fir, обработанная decking',en:'2x6x16 Douglas-Fir pressure-treated decking',m:'10021348',u:HDU+'2-in-x-6-in-x-16-ft-Douglas-Fir-Pressure-Treated-Decking-Boards-10021348/204100728'},
 rw:{ru:'2×6×16 Redwood (секвойя)',en:'2x6x16 Construction Common Redwood',m:'436429',u:HDU+'2-in-x-6-in-x-16-ft-Construction-Common-Redwood-Board-436429/206075385'},
 p4:{ru:'Столб 4×4×8',en:'4x4x8 post',m:'10021308',u:HDU+'Outdoor-Select-4-in-x-4-in-x-8-ft-Hem-Fir-Pressure-Treated-Wood-Post-10021308/100044430'},
 p6:{ru:'Столб 6×6×8',en:'6x6x8 post',m:'10021282',u:HDU+'Construction-Select-6-in-x-6-in-x-8-ft-Structural-Hem-Fir-Pressure-Treated-Wood-Post-10021282/100035211'},
 b22:{ru:'Балясина 2×2×8',en:'2x2x8 baluster stock',m:'10021298',u:HDU+'2-in-x-2-in-x-8-ft-Pressure-Treated-Lumber-10021298/100088165'},
 latd:{ru:'Решётка 4×8, диагональ',en:'4x8 diamond lattice',m:'127738',u:HDU+'4-ft-x-8-ft-Pressure-Treated-Pine-Wood-Garden-Lattice-Panel-127738/202518776'},
 lats:{ru:'Решётка 4×8, квадрат',en:'4x8 square lattice',m:'118651',u:HDU+'4-ft-x-8-ft-Pressure-Treated-Pine-Wood-Square-Privacy-Lattice-Panel-118651/202527919'},
 latv:{ru:'Виниловая решётка 4×8 (Veranda)',en:'Veranda 4x8 vinyl lattice',m:'79959',u:HDU+'Veranda-4-ft-x-8-ft-White-Square-Privacy-Vinyl-Lattice-Panel-79959/202088148'},
 ced:{ru:'Кедр (раздел Home Depot)',en:'Cedar lumber (Home Depot section)',m:'',u:'https://www.homedepot.com/b/Lumber-Composites/Cedar/N-5yc1vZbqpgZ1z0uhj8'}};
const hdName=k=>HD[k]?HD[k][lang]:'';
// ---------- material takeoff ----------
const ML={ru:{deck:'Декинг',rail:'Перила',skirt:'Низ (скиртинг)',fas:'Торцевая доска (fascia)',boards:'Доски',lf:'погонных ft',clips:'Скрытый крепёж (клипсы, лаги 16″)',fr:'из них рамка',tr:'из них ступени',posts:'Столбы',caps:'Колпаки на столбы',lights:'Подсветка на столбы',top:'Поручень',bot:'Нижний рельс',bal:'Балясины',cab:'Трос',fit:'Концевые фитинги для троса',gl:'Стеклянные панели',hb:'Горизонтальные доски',bar:'Чёрные планки',cap:'Кедровый поручень',sheet:'Листы',vb:'Вертикальные доски',hbd:'Горизонтальные доски',slat:'Рейки',bbp:'Панели 4×8',bat:'Планки (батены)',stone:'Камень (панели)',trim:'Верхняя планка',seam:'Планки на стыках',frm:'Каркас 2×4 под низ',fasb:'Fascia',fas2:'Вторая доска / полоса',fbat:'Вертикальные планки на fascia',pcs:'шт',per:'из одной',price:'Цена $ за шт',sum:'Итого по ценам, что ты вписал',hdDeck:'Доска с Home Depot',sec:'секций по',each:'каждая',none:'Нет'},
 en:{deck:'Decking',rail:'Railing',skirt:'Skirting',fas:'Fascia',boards:'Boards',lf:'linear ft',clips:'Hidden fasteners (clips, joists 16″)',fr:'of which picture frame',tr:'of which stair treads',posts:'Posts',caps:'Post caps',lights:'Post cap lights',top:'Top rail',bot:'Bottom rail',bal:'Balusters',cab:'Cable',fit:'Cable end fittings',gl:'Glass panels',hb:'Horizontal boards',bar:'Black bars',cap:'Cedar cap rail',sheet:'Sheets',vb:'Vertical boards',hbd:'Horizontal boards',slat:'Slats',bbp:'4×8 panels',bat:'Battens',stone:'Stone veneer',trim:'Top trim',seam:'Seam battens',frm:'2×4 framing for skirting',fasb:'Fascia',fas2:'Second board / band',fbat:'Fascia battens',pcs:'pcs',per:'per stick',price:'Price $ each',sum:'Total of the prices you entered',hdDeck:'Home Depot deck board',sec:'sections of',each:'each',none:'None'}};
const ml=k=>ML[lang][k];
function takeoff(){if(!MT.row)return [];const T2=[],bl=S.blen||16,w=1+(S.waste||10)/100,f=m=>m/FT,pk=lf=>Math.ceil(lf*w/bl),i=n=>Math.round(n);
 // decking
 // cut list: full boards per run, then offcuts packed first-fit-decreasing into stock boards
 const pack=lens=>{let full=0;const rem=[];for(const L0 of lens){const L=f(L0);full+=Math.floor(L/bl);const r=L-Math.floor(L/bl)*bl;if(r>0.05)rem.push(r)}
  rem.sort((a,b)=>b-a);const bins=[];for(const r of rem){const b=bins.find(x=>x>=r+0.02);if(b!==undefined)bins[bins.indexOf(b)]=b-r;else bins.push(bl-r)}return full+bins.length};
 const rowsP=pack(Object.values(MT.row)),frP=MT.frame.length?pack(MT.frame):0,trP=MT.tread.length?pack(MT.tread):0;const tot=Math.ceil((rowsP+frP+trP)*w);const lf=Q.boards;
 const D=[[ml('boards'),`${tot} ${ml('pcs')} × ${bl} ft`,`${i(lf)} ${ml('lf')}`,S.hdDeck||'ww']];if(frP)D.push(['  '+ml('fr'),`${Math.ceil(frP*w)} × ${bl} ft`,'']);if(trP)D.push(['  '+ml('tr'),`${Math.ceil(trP*w)} × ${bl} ft`,'']);
 D.push([ml('clips'),`${Math.ceil(lf/1.333*1.05)} ${ml('pcs')}`,`≈ ${Math.ceil(lf/1.333/90)} × 90`]);T2.push([ml('deck'),D]);
 // railing
 if(S.rail!=='none'&&MT.runs.length){const Rr=[];const P=Object.keys(MT.posts).length;const big=S.rail==='modern';const Hft=S.rh===0.91?36:42;
  const ps=S.psize===6?6:4;const post=`${ps}×${ps}${big?' cedar':''}`;Rr.push([ml('posts'),`${P} ${ml('pcs')}`,`${post} × 8 ft`,big?'ced':(ps===6?'p6':'p4')]);
  const secs={};let totL=0;for(const r of MT.runs){const sl=f(r.L)/r.n;const st=[4,6,8,10,12,16,20].find(x=>x>=sl+0.05)||20;secs[st]=(secs[st]||0)+r.n;totL+=f(r.L)}
  const secTxt=Object.keys(secs).sort((a,b)=>a-b).map(k=>`${secs[k]} × ${k} ft`).join(', ');
  Rr.push([big?ml('cap'):ml('top'),secTxt,`${i(totL)} ${ml('lf')}`]);
  if(!big&&S.rail!=='glass'&&S.rail!=='cable')Rr.push([ml('bot'),secTxt,`${i(totL)} ${ml('lf')}`]);
  if(S.rail==='wood'){const nb=Math.ceil(MT.bal*1.05),bl2=Hft-4,per=Math.floor(96/bl2);Rr.push([ml('bal'),`${Math.ceil(nb/per)} ${ml('pcs')} × 8 ft`,`${nb} × ${bl2}″ (${per} ${ml('per')})`,'b22'])}
  if(S.rail==='alum')Rr.push([ml('bal'),`${Math.ceil(MT.bal*1.05)} ${ml('pcs')}`,`⌀ ¾″ × ${Hft-6}″`]);
  if(S.rail==='cable'){let n=0;for(let h=0.1;h<S.rh-0.02;h+=0.08)n++;Rr.push([ml('cab'),`${i(totL*n*1.1)} ${ml('lf')}`,`${n} × ${i(totL)} ft`]);Rr.push([ml('fit'),`${MT.runs.length*n*2} ${ml('pcs')}`,'']);}
  if(S.rail==='glass'){const n=MT.runs.reduce((a,r)=>a+r.n,0);Rr.push([ml('gl'),`${n} ${ml('pcs')}`,`≈ ${Math.round(f(MT.runs[0].L)/MT.runs[0].n*12-4)}″ × ${Hft-5}″`])}
  if(S.rail==='horiz'){let n=0;for(let h=0.13;h<S.rh-0.05;h+=0.13)n++;Rr.push([ml('hb'),`${pk(totL*n)} × ${bl} ft`,`${n} × ${i(totL)} ${ml('lf')}`])}
  if(big){let n=0;for(let h=0.1;h<S.rh-0.08;h+=0.115)n++;Rr.push([ml('bar'),`${pk(totL*n)} × ${bl} ft`,`${n} × ${i(totL)} ${ml('lf')}`])}
  else Rr.push([ml('caps'),`${P} ${ml('pcs')}`,'']);
  if(S.lights)Rr.push([ml('lights'),`${P} ${ml('pcs')}`,'']);T2.push([ml('rail'),Rr])}
 // skirting
 if(S.skirt!=='none'&&MT.sk.length){const K=[];const L=MT.sk.reduce((a,e)=>a+f(e.len),0),A=Q.skirt;
  if(S.skirt==='latd'||S.skirt==='lats'){const sw=S.lor==='v'?4:8,sh=S.lor==='v'?8:4;let n=0,seams=0;for(const e of MT.sk){const c=Math.ceil(f(e.len)/sw-0.02),r=Math.ceil(f(e.mh)/sh-0.02);n+=c*r;seams+=c+1}
   K.push([ml('sheet'),`${n} ${ml('pcs')}`,`4×8 ft, ${S.lor==='v'?'↕':'↔'}`,S.skirt==='lats'&&S.scol==='white'?'latv':S.skirt]);K.push([ml('seam'),`${seams} ${ml('pcs')}`,'2½″'])}
  if(S.skirt==='vboard'){let n=0,mx=0;for(const e of MT.sk){n+=Math.ceil(e.len/0.146);mx=Math.max(mx,f(e.mh))}const st=[8,10,12,16].find(x=>x>=mx)||16;K.push([ml('vb'),`${Math.ceil(n*w)} ${ml('pcs')}`,`1×6 × ${st} ft`])}
  if(S.skirt==='hboard'||S.skirt==='slat'){const p=S.skirt==='slat'?0.11:0.14;let lf2=0;for(const e of MT.sk)lf2+=f(e.len)*Math.ceil(e.mh/p);K.push([S.skirt==='slat'?ml('slat'):ml('hbd'),`${pk(lf2)} × ${bl} ft`,`${i(lf2)} ${ml('lf')}`])}
  if(S.skirt==='bb'){let n=0;for(const e of MT.sk)n+=Math.ceil(f(e.len)/4-0.02)*Math.ceil(f(e.mh)/8-0.02);K.push([ml('bbp'),`${n} ${ml('pcs')}`,'4×8 ft']);K.push([ml('bat'),`${Math.ceil(L/1.1)} ${ml('pcs')}`,'1×3 × 8 ft'])}
  if(S.skirt==='stone')K.push([ml('stone'),`${i(A*1.1)} ft²`,'']);
  if(['latd','lats','slat','bb'].includes(S.skirt))K.push([ml('trim'),`${pk(L)} × ${bl} ft`,`${i(L)} ${ml('lf')}`]);
  let fr=0;for(const e of MT.sk)fr+=2*f(e.len)+Math.ceil(f(e.len)/2)*f(e.mh);K.push([ml('frm'),`${Math.ceil(fr*1.1/8)} ${ml('pcs')}`,'2×4 × 8 ft']);
  T2.push([ml('skirt')+` · ${i(A)} ft²`,K])}
 // fascia
 {const F=[];const sz=({0.184:'1×8',0.235:'1×10',0.286:'1×12'})[S.fh]||'1×10';let pcs=0,L=0;for(const l of MT.fas){pcs+=Math.ceil(f(l)/bl);L+=f(l)}
  F.push([ml('fasb'),`${Math.ceil(pcs*w)} × ${bl} ft`,`${sz}, ${i(L)} ${ml('lf')}`]);
  if(S.fst==='band'||S.fst==='double')F.push([ml('fas2'),`${Math.ceil(pcs*w)} × ${bl} ft`,S.fst==='band'?'1×4':'1×6']);
  if(S.fst==='batten')F.push([ml('fbat'),`${MT.batt} ${ml('pcs')}`,`1×3 × ${Math.round(S.fh/FT*12)}″`]);T2.push([ml('fas'),F])}
 return T2}
const qtyOf=r=>{const m=/^\s*(\d+)/.exec(r[1]);return m?+m[1]:0};
function drawMat(){const el=document.getElementById('mat');if(!el)return;const P=S.prices||{};let sum=0;
 el.innerHTML=takeoff().map(([h,rows])=>`<h3>${esc(h)}</h3><table class="mt">${rows.map(r=>{const k=r[3],pr=k?+P[k]||0:0;if(k&&pr)sum+=pr*qtyOf(r);
  return `<tr><td>${esc(r[0])}${k?`<div class="hd"><a href="${HD[k].u}" target="_blank" rel="noopener">${esc(hdName(k))} ↗</a>${HD[k].m?` <span>#${esc(HD[k].m)}</span>`:''}</div>`:''}</td><td class="q">${esc(r[1])}${k?`<div><input class="pin" data-pk="${k}" inputmode="decimal" placeholder="${ml('price')}" value="${P[k]||''}"></div>`:''}</td><td class="d">${esc(r[2])}</td></tr>`}).join('')}</table>`).join('')+
  `<p class="msum" id="msum">${sum?`${ml('sum')}: <b>$${sum.toFixed(2)}</b>`:''}</p>`}
function matSum(){const m=document.getElementById('msum');if(!m)return;const P=S.prices||{};let sum=0;for(const[,rows]of takeoff())for(const r of rows)if(r[3]&&+P[r[3]])sum+=+P[r[3]]*qtyOf(r);m.innerHTML=sum?`${ml('sum')}: <b>$${sum.toFixed(2)}</b>`:''}
function matText(){return takeoff().map(([h,rows])=>h+'\n'+rows.map(r=>'- '+[r[0],r[1],r[2]].filter(Boolean).join(' · ')+(r[3]?` · ${hdName(r[3])} ${HD[r[3]].u}`:'')).join('\n')).join('\n\n')}

// ---------- render requests (4 views saved to the artifact's store) ----------
let DB=null,AS=null,RD=[],DS=[];
function loadCode(c){try{const s=JSON.parse(decodeURIComponent(escape(atob(String(c).trim().replace(/^DECK1\./,'')))));S=Object.assign(JSON.parse(JSON.stringify(DEF)),s,{scan:S.scan,old:S.old});rebuild(true);return true}catch(e){return false}}
async function saveDesign(){const m=document.getElementById('dmsg');if(WEB())return webSaveDesign(m);if(!DB||!AS){m.textContent=t('rno');return}
 const nm=(document.getElementById('dn').value||'').trim()||new Date().toLocaleString();m.textContent=t('rsaving');
 try{const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(800,600,false);cam.aspect=4/3;cam.updateProjectionMatrix();R.render(scene,cam);const d=cv.toDataURL('image/jpeg',0.85);R.setPixelRatio(pr);resize();
  const bin=atob(d.split(',')[1]);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const a=await AS.upload(new Blob([u],{type:'image/jpeg'}));
  await DB.doc('designs/d'+Date.now()).set({name:nm,code:code(),thumb:a.id,created:Date.now()});m.textContent=t('dsaved')}catch(err){m.textContent=(err&&err.message)||String(err)}}
const isrc=x=>/^data:image\//.test(String(x||''))?String(x):'/_blob/'+String(x||'');
function drawDesigns(){const el=document.getElementById('dlist');if(!el)return;
 el.innerHTML=DS.length?DS.map(d=>`<div class="rq dz">${d.thumb?`<img src="${esc(isrc(d.thumb))}" alt="">`:''}<div><b>${esc(d.name)}</b><div class="note">${esc(new Date(d.created).toLocaleString())}</div><div class="row"><button class="btn" data-dopen="${esc(d._id)}">${t('dopen')}</button><button class="btn" data-ddel="${esc(d._id)}">${t('ddel')}</button></div></div></div>`).join(''):`<p class="note">${t('dnone')}</p>`}const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
async function capViews(){const pr=R.getPixelRatio(),prev=curView;R.setPixelRatio(1);R.setSize(1600,1200,false);cam.aspect=4/3;cam.updateProjectionMatrix();const out=[];
 for(const k of['front','side','corner','top']){setView(k);ctr.update();R.render(scene,cam);const d=cv.toDataURL('image/jpeg',0.9);const bin=atob(d.split(',')[1]);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);out.push([k,new Blob([u],{type:'image/jpeg'})])}
 R.setPixelRatio(pr);resize();setView(prev);return out}
async function doRender(){const m=document.getElementById('rmsg');if(WEB())return webRender(m);if(!DB||!AS){m.textContent=t('rno');return}
 m.textContent=t('rsaving');try{const shots=await capViews();const views=[];for(const[k,b]of shots){const a=await AS.upload(b);views.push({view:k,id:a.id})}
  const id='r'+Date.now();await DB.doc('renders/'+id).set({code:code(),views,status:'requested',created:Date.now(),results:[]});m.textContent=t('rsaved')}
 catch(err){m.textContent=(err&&err.message)||String(err)}}
function drawRenders(){const el=document.getElementById('rlist');if(!el)return;
 el.innerHTML=RD.length?RD.map(r=>`<div class="rq"><div class="rh">${esc(new Date(r.created).toLocaleString())} · <b>${esc(t('st.'+r.status))}</b></div>`+
  (r.results&&r.results.length?`<div class="lb"><span>${t('results')}</span></div><div class="rimg">${r.results.map(x=>`<a href="${esc(isrc(x.id))}" target="_blank"><img src="${esc(isrc(x.id))}" alt="${esc(x.view||'')}"></a>`).join('')}</div>`:'')+
  `<div class="row"><button class="btn" data-dopen="${esc(r._id)}">${t('dopen')}</button></div><div class="lb"><span>${t('views')}</span></div><div class="rimg">${(r.views||[]).map(x=>`<img src="${esc(isrc(x.id))}" alt="${esc(x.view)}">`).join('')}</div></div>`).join(''):`<p class="note">${t('rnone')}</p>`}
(async()=>{try{DB=await claude.use('db');AS=await claude.use('assets');if(DB)DB.collection('renders').orderBy('created','desc').limit(20).onSnapshot(s=>{RD=s.docs.map(d=>Object.assign({_id:d.id},d.data()));drawRenders()},()=>{});
 if(DB)DB.collection('designs').orderBy('created','desc').limit(50).onSnapshot(s=>{DS=s.docs.map(d=>Object.assign({_id:d.id},d.data()));drawDesigns()},()=>{})}catch(e){}})();

// ---------- web link (GitHub Pages): designs and renders live in Supabase; owner key unlocks the working tools ----------
const SBU='https://lbamryztsbmmprhcfsdg.supabase.co',SBK='sb_publishable_BxrxaE95_p7IXEEfwZmYhA_G9mDDQ_H';
let KEY='';try{const q=new URLSearchParams(location.search),k=q.get('key');if(k){localStorage.setItem('deckKey',k);localStorage.setItem('closetOwner','1');history.replaceState(null,'',location.pathname+location.hash)}KEY=localStorage.getItem('deckKey')||''}catch(e){}
const WEB=()=>PUB&&OWN;
async function rpc(fn,args){const r=await fetch(SBU+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify(args)});const tx=await r.text();if(!r.ok)throw new Error(tx.slice(0,200));return tx?JSON.parse(tx):null}
function shot(w,h,q){const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();R.render(scene,cam);const d=cv.toDataURL('image/jpeg',q);R.setPixelRatio(pr);resize();return d}
async function webDesigns(){try{const r=await fetch(SBU+'/rest/v1/deck_designs?select=id,name,code,thumb,created_at&order=created_at.desc&limit=60',{headers:{apikey:SBK}});if(!r.ok)return;
 DS=(await r.json()).map(d=>({_id:String(d.id),name:d.name,code:d.code,thumb:d.thumb,created:Date.parse(d.created_at)}));drawDesigns();if(PUB&&!OWN&&tab==='renders')drawCtl()}catch(e){}}
async function webRenders(){if(!OWN)return;try{RD=(await rpc('deck_list_renders',{k:KEY})||[]).map(r=>({_id:'w'+r.id,code:r.code,status:r.status,created:Date.parse(r.created_at),results:r.results||[],views:[]}));drawRenders()}catch(e){}}
async function webSaveDesign(m){const nm=(document.getElementById('dn').value||'').trim()||new Date().toLocaleString();m.textContent=t('rsaving');
 try{await rpc('deck_save_design',{k:KEY,p_name:nm,p_code:code(),p_thumb:shot(480,360,0.75)});m.textContent=t('dsaved');webDesigns()}catch(e){m.textContent=e.message}}
async function webRender(m){m.textContent=t('rsaving');
 try{const prev=curView,views=[];for(const k of['front','side','corner','top']){setView(k);ctr.update();views.push({view:k,id:shot(1280,960,0.85)})}setView(prev);
  await rpc('deck_request_render',{k:KEY,p_code:code(),p_views:views});m.textContent=t('rsaved');webRenders()}catch(e){m.textContent=e.message}}
if(PUB)(async()=>{if(KEY){try{OWN=!!(await rpc('deck_is_owner',{k:KEY}))}catch(e){}}
 if(OWN){TABS=ALLT.slice();document.documentElement.classList.add('owner')}
 await webDesigns();if(!HADLOCAL&&DS.length)loadCode(DS[0].code);
 if(OWN){webRenders();setInterval(webRenders,60000)}drawCtl()})();

let tm;function rebuild(redraw){clearTimeout(tm);tm=setTimeout(()=>{build();if(redraw)drawCtl();else {const c=document.getElementById('codeT');if(c)c.value=code()}},redraw?0:60)}
document.getElementById('ctl').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.swk){const k=b.dataset.swk;swOpen.has(k)?swOpen.delete(k):swOpen.add(k);drawCtl();return}
 if(b.dataset.fam){swFam[b.dataset.fk]=b.dataset.fam;drawCtl();return}
 if(b.dataset.render){doRender();return}
 if(b.dataset.pd!==undefined){const d=PDES()[+b.dataset.pd];if(d)loadCode(d.code);return}
 if(b.dataset.orig){S=Object.assign(JSON.parse(JSON.stringify(DEF)),{scan:S.scan,old:S.old});rebuild(true);return}
 if(b.dataset.dsave){saveDesign();return}
 if(b.dataset.dopen){const d=DS.find(x=>x._id===b.dataset.dopen)||RD.find(x=>x._id===b.dataset.dopen);if(d)loadCode(d.code);return}
 if(b.dataset.ddel){if(WEB()){if(confirm(t('ddel')+'?'))rpc('deck_delete_design',{k:KEY,p_id:+b.dataset.ddel}).then(webDesigns).catch(e=>alert(e.message));return}if(DB)DB.doc('designs/'+b.dataset.ddel).delete();return}
 if(b.dataset.tab){tab=b.dataset.tab;try{localStorage.setItem('deckTab',tab)}catch(_){}drawCtl();const n=document.querySelector('.tabs .on');n&&n.scrollIntoView({inline:'nearest',block:'nearest'});return}
 const p=b.parentElement.dataset.k;
 if(p){let v=b.dataset.o;if(['rh','pspace','psize','fh','blen','waste'].includes(p))v=+v;if(p==='rail'&&v==='modern'&&S.rail!=='modern'){S.rcol='black';S.psize=6}S[p]=v;rebuild(true);return}
 if(b.id==='mcp'){navigator.clipboard.writeText(matText()).then(()=>document.getElementById('mmsg').textContent=t('copied'),()=>{});return}
 if(b.id==='cp'){navigator.clipboard.writeText(code()).then(()=>document.getElementById('cmsg').textContent=t('copied'),()=>{document.getElementById('codeT').select()})}
 if(b.id==='ap'){if(!loadCode(document.getElementById('codeT').value))document.getElementById('cmsg').textContent=t('bad')}
 if(b.id==='rs'){S=BASE();rebuild(true)}
});

document.getElementById('ctl').addEventListener('input',e=>{if(e.target.dataset.pk){S.prices=Object.assign({},S.prices);const v=e.target.value.replace(',','.').replace(/[^0-9.]/g,'');if(v)S.prices[e.target.dataset.pk]=v;else delete S.prices[e.target.dataset.pk];save();matSum();return}const r=e.target.dataset.r;if(r){S[r]=+e.target.value;const o=document.getElementById('o_'+r);
 o.textContent=r==='spos'?Math.round(S[r]*100)+'%':ftin(S[r]);rebuild(false)}});
document.getElementById('ctl').addEventListener('change',e=>{if(e.target.id==='hdDeck'){S.hdDeck=e.target.value;save();drawMat();return}const c=e.target.dataset.c;if(c){if(e.target.dataset.sub)S.sides[c]=e.target.checked;else S[c]=e.target.checked;rebuild(true)}});
document.getElementById('views').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setView(b.dataset.v)});
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lang=b.dataset.l;try{localStorage.setItem('deckLang',lang)}catch(_){}drawCtl();drawViews();drawSum()});

drawCtl();drawViews();resize();setView('corner');
(function loop(){requestAnimationFrame(loop);if(ctr.update())dirty=true;if(dirty){R.render(scene,cam);dirty=false}})();
loadScan().catch(err=>{document.getElementById('load').textContent='Error: '+err.message});
window.__deck={takeoff:()=>takeoff(),S,build:()=>build(),setView,get Q(){return Q},get group(){return deckG},get house(){return houseG},get env(){return envG},setState:s=>{Object.assign(S,s);build();drawCtl()}};
}
