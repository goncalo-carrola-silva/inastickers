{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---------- regras do jogo ---------- */
const LOTE=5,POR_DIA=3,MAX_GUARDADAS=20,MAX_JOG=16;
const NIV=['Bronze','Silver','Gold','Legendary'];
const PESO=[1,.7,.4,.2];            // probabilidade relativa por raridade
const TROCAS=[[3,1],[5,2],[7,3]];   // cópias a mais do mesmo cromo -> raridades acima
const POS={GK:'Goalkeeper',DF:'Defender',MF:'Midfielder',FW:'Forward'};
const nivel=v=>v<75?0:v<=85?1:2;

const PARES=[['#d7263d','#ffffff'],['#0b4fa8','#ffd23f'],['#127a48','#ffffff'],['#5b2a86','#f2b632'],['#e8590c','#1d1830'],['#0f8b8d','#fff3d6'],['#1d1830','#e2321f'],['#2f9be0','#ffffff'],['#8c1c3a','#f4c9a8'],['#f0b400','#1b3a8a'],['#3d405b','#81e0c4'],['#c2185b','#ffe066'],['#14532d','#f59f00'],['#6d4c2f','#ffe8b8'],['#4361ee','#ff9f1c'],['#b8e04a','#23395b']];
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);h^=h>>>15;return Math.imul(h,2246822507)>>>0};

/* ---------- catálogo ----------
   id = posição fixa na lista completa (inclui quem ficou de fora), por isso as escolhas nunca baralham a coleção */
const EQ=[],TODOS=[];
const ROTULO={IE1:'Football Frontier',IE2:'Alius',IE3:'FFI',GO:"Saints' Way"},ger=g=>ROTULO[g.nome]||g.nome;
GERACOES.forEach((g,gi)=>g.equipas.forEach(([nome,js],ti)=>{const h=hash(nome),e={k:g.nome+'/'+nome,nome,g:gi,cor:PARES[(h>>>3)%PARES.length],pad:(h>>>9)%5,forma:(h>>>13)%4};
  if(ti&&e.cor===EQ.at(-1).cor)e.cor=PARES[((h>>>3)+5)%PARES.length];
  e.base=[{t:'e',nome:'Crest',r:2},{t:'k',nome:'Kit',r:2},...js.map(([n,p,v])=>({t:'j',nome:n,pos:p,val:v}))];
  for(const x of e.base){x.id=TODOS.length;x.e=e;TODOS.push(x)}EQ.push(e)}));
const jog=e=>e.base.slice(2);
let CROMOS=[];
const topo=(e,fora)=>{const l=jog(e).filter(x=>!fora.includes(x.nome)),m=Math.max(...l.map(x=>x.val));return l.filter(x=>x.val===m)};
/* ---------- escolhas definitivas: quem fica de fora e quem é o cromo especial nos empates ---------- */
const ESCOLHAS={fora:{"IE2/Fauxshore":["Cracker"],"IE3/Inazuma National":["Tod","Greenway"],"GO/Raimon":["Lars","Sven","Dodge"],"GO/Team Zero":["Glow"],"Orion/Inazuma National":["Fischer","Aphrodite","Billy","Jude","Axel","Donati","Aiden","Quagmire"],"Victory Road/South Cirrus":["Felicier","Winsor","Benzaie","Starla","Stretchen","Cavallo","Highton"]},
esp:{"IE1/Inazuma Kids FC":"Millie","IE1/Otaku":"Artist","IE2/Cloister Divinity":"Kik","IE2/Mary Times":"Soundtown","IE3/Inazuma National":"Mark","IE3/Dark Angels":"Destra","GO/Raimon":"Victor","GO/Royal Academy":"Remington","GO/Kirkwood":"Laurel","GO/Team Zero":"Bailong","Chrono Stone/White Deer":"Inaba","Chrono Stone/Gihl":"Mehr","Chrono Stone/Chrono Storm":"Arion","Chrono Stone/Children of the Night":"Vulpeen","Chrono Stone/Inazuma Legend National":"Mark","Galaxy/Earth Eleven":"Arion","Galaxy/Muay Tigers":"Rattana","Ares/Green Hill":"Gavin","Ares/Alpine":"Aiden","Orion/Inazuma National":"Sonny","Victory Road/Eastwind":"Yamanouchi","Victory Road/Stormridge":"Westbrook"}};
function monta(c){CROMOS=[];for(const e of EQ){const fora=(c.fora[e.k]||[]),t=topo(e,fora),esp=t.find(x=>x.nome===c.esp[e.k])||t[0];
  e.cromos=e.base.filter(x=>x.t!=='j'||!fora.includes(x.nome)).slice(0,MAX_JOG+2);
  /* numeração: emblema, equipamento, titulares (GK a FW) e só depois o banco */
  const on=onze(e);e.cromos=[...e.cromos.filter(x=>x.t!=='j'),...on,...e.cromos.filter(x=>x.t==='j'&&!on.includes(x))];let cam=0;
  for(const x of e.cromos){if(x.t==='j'){x.cam=++cam;x.r=x===esp?(x.val>90?3:2):nivel(x.val)}x.n=CROMOS.length+1;CROMOS.push(x)}}}

/* ---------- desenho dos cromos ---------- */
const claro=c=>{const n=parseInt(c.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150};
let uid=0;const IMG=new Map(),MINHA=new Set(),BASE=new Map();   // IMG: id -> imagem a mostrar; MINHA: escolhidas neste dispositivo; BASE: pacote do site
const padrao=(k,b)=>[`<path d="M60 0h20v200H60zM100 0h20v200h-20zM20 0h20v200H20zM140 0h20v200h-20z" fill="${b}"/>`,`<path d="M0 78h200v34H0z" fill="${b}"/>`,`<path d="M100 0h100v200H100z" fill="${b}"/>`,`<path d="M0 40L200 150v42L0 82z" fill="${b}"/>`,`<path d="M0 60L100 110L200 60v34L100 144L0 94z" fill="${b}"/>`,`<path d="M16 0L-2 62H16L-4 128H14L0 200H18L34 112H16L34 48H18L36 0ZM66 0L48 62H66L46 128H64L50 200H68L84 112H66L84 48H68L86 0ZM116 0L98 62H116L96 128H114L100 200H118L134 112H116L134 48H118L136 0ZM166 0L148 62H166L146 128H164L150 200H168L184 112H166L184 48H168L186 0Z" fill="${b}"/>`,`<path d="M108 -8H182L124 116H178L36 300L82 150H28Z" transform="translate(100 100) scale(.62) translate(-105 -146)" fill="${b}"/>`][k];
const CAMISA='M70 20Q100 40 130 20L160 32L190 78L160 96L150 80V186H50V80L40 96L10 78L40 32Z';
function camisa(e,num,gr){const[a,b]=gr?[e.cor[1],e.cor[0]]:e.cor,id='c'+uid++;
  return `<clipPath id="${id}"><path d="${CAMISA}"/></clipPath><path d="${CAMISA}" fill="#0003" transform="translate(7 8)"/><g clip-path="url(#${id})"><path d="M0 0h200v200H0z" fill="${a}"/>${padrao(e.pad,b)}<path d="M128 0h72v200h-56z" fill="#0002"/><path d="M66 14Q100 46 134 14L128 34Q100 54 72 34Z" fill="#0003"/></g><path d="${CAMISA}" fill="none" stroke="#1d1830" stroke-width="5" stroke-linejoin="round"/>${num==null?'':`<text x="100" y="148" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="88" fill="#fff" stroke="#1d1830" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${num}</text>`}`}
const FORMAS=['M100 8L184 34V104Q184 168 100 194Q16 168 16 104V34Z','M100 6a94 94 0 1 1-.1 0Z','M100 4L192 100L100 196L8 100Z','M54 12H146L190 72L160 188H40L10 72Z'];
/* Arte original da album: símbolos dos emblemas e retratos em papel recortado. Tudo inventado. */
const K='stroke="#1d1830" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const _p=(d,f='#fff')=>`<path d="${d}" fill="${f}" ${K}/>`,_l=(d,w=6)=>`<path d="${d}" fill="none" stroke="#1d1830" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,_c=(x,y,r,f='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${K}/>`;
const _r=(n,f)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n} 100 100)">${f}</g>`).join('');
const AM='#ffc61a',VM='#e2321f',AZ='#2f9be0',VD='#3fa35b',CZ='#d9d6e3',CA='#a8693a';
const SIMB={
sol:_r(8,_l('M100 40V26',14)+`<path d="M100 40V26" stroke="${AM}" stroke-width="6" stroke-linecap="round"/>`)+_c(100,100,40,AM)+_p('M0 132Q50 96 100 134T200 122V200H0Z')+_p('M0 160Q60 128 112 158T200 150V200H0Z',VM),
livro:_p('M100 74Q70 50 34 60V136Q70 126 100 150Q130 126 166 136V60Q130 50 100 74Z','#fffaf0')+_l('M100 74V150')+_l('M48 80Q68 76 86 88M48 100Q68 96 86 108M114 88Q132 76 152 80M114 108Q132 96 152 100',5)+_p('M92 58L70 28L86 34L100 16L114 34L130 28L108 58Z',AM),
onda:_p('M0 142C34 142 44 56 106 50C150 46 168 82 150 104C146 86 126 78 114 92C98 112 120 142 200 136V200H0Z')+_p('M0 170Q30 146 62 168T126 166T200 162V200H0Z',AZ),
elmo:_p('M52 82Q52 36 100 36Q148 36 148 82V146L100 168L52 146Z','#e4e2ec')+'<path d="M62 88H138V102H108V150H92V102H62Z" fill="#1d1830"/>'+_p('M100 36Q106 10 146 14Q134 26 122 42Z',VM),
lua:_p('M124 34A58 58 0 1 0 156 116A48 48 0 0 1 124 34Z','#ffe58a')+_p('M0 172L44 118L74 150L112 108L156 156L200 124V200H0Z','#3d405b'),
comando:_p('M58 70H142Q176 72 178 118Q178 146 158 142L134 120H66L42 142Q22 146 22 118Q24 72 58 70Z')+_l('M64 82V110M50 96H78',11)+`<circle cx="130" cy="104" r="8" fill="${VM}"/><circle cx="148" cy="88" r="8" fill="${AZ}"/>`,
papagaio:_l('M100 134Q76 150 100 164T94 192')+_p('M100 28L148 78L100 136L52 78Z',AM)+_p('M100 28L148 78H100Z',VM)+_p('M100 136L52 78H100Z',AZ),
vela:_p('M82 92H118V160H82Z','#fffaf0')+_p('M62 160H138L126 178H74Z',CZ)+_p('M100 30Q124 62 100 84Q76 62 100 30Z',AM)+_l('M118 104Q126 110 118 122'),
gota:_p('M100 30Q150 94 140 130Q130 166 100 166Q70 166 60 130Q50 94 100 30Z','#7fd0ff')+_l('M82 128Q86 146 102 148'),
pegada:_p('M100 98Q136 104 142 138Q142 164 100 156Q58 164 58 138Q64 104 100 98Z')+_c(56,92,15)+_c(82,64,16)+_c(118,64,16)+_c(144,92,15),
espiral:_l('M102 102Q112 92 114 106Q112 126 92 122Q72 112 82 88Q98 64 124 78Q148 98 134 128Q112 156 76 142Q46 118 58 78Q80 40 124 48Q160 62 164 104',22)+'<path d="M102 102Q112 92 114 106Q112 126 92 122Q72 112 82 88Q98 64 124 78Q148 98 134 128Q112 156 76 142Q46 118 58 78Q80 40 124 48Q160 62 164 104" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>',
bambu:_p('M66 30H88V180H66Z',VD)+_p('M108 20H130V180H108Z',VD)+_l('M66 76H88M66 126H88M108 64H130M108 118H130')+_p('M130 90Q164 66 172 88Q156 104 130 96Z','#8fd07a')+_p('M66 104Q32 88 28 108Q46 122 66 112Z','#8fd07a'),
trigo:_l('M100 182V70')+[[70,0],[96,1],[122,2]].map(([y])=>_p(`M100 ${y+22}Q64 ${y+16} 62 ${y-12}Q94 ${y-12} 100 ${y+22}Z`,AM)+_p(`M100 ${y+22}Q136 ${y+16} 138 ${y-12}Q106 ${y-12} 100 ${y+22}Z`,AM)).join('')+_p('M100 74Q82 48 100 22Q118 48 100 74Z',AM),
arvore:_p('M88 118H112V176H88Z',CA)+_p('M100 24L142 80H124L154 132H46L76 80H58Z',VD),
templo:_p('M30 74L100 28L170 74Z','#fffaf0')+[46,86,126].map(x=>_p(`M${x} 82H${x+28}V148H${x}Z`,'#fffaf0')).join('')+_p('M30 148H170V168H30Z','#fffaf0'),
planeta:_c(100,100,44,AM)+_l('M62 82Q100 94 140 80M58 112Q100 126 142 110',5)+'<ellipse cx="100" cy="100" rx="82" ry="20" transform="rotate(-20 100 100)" fill="none" stroke="#1d1830" stroke-width="15" stroke-dasharray="190 90" stroke-dashoffset="-6"/><ellipse cx="100" cy="100" rx="82" ry="20" transform="rotate(-20 100 100)" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="190 90" stroke-dashoffset="-6"/>',
oculos:_p('M30 82H90V104Q88 130 60 130Q32 130 30 104Z','#1d1830')+_p('M110 82H170V104Q168 130 140 130Q112 130 110 104Z','#1d1830')+_l('M90 88H110',12)+'<path d="M42 92L62 92M122 92L142 92" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
montanha:_p('M0 176L70 54L110 120L136 82L200 176V200H0Z','#8aa0c8')+_p('M70 54L92 90L78 98L66 86L50 90Z')+_p('M136 82L152 108L138 114L122 104Z'),
sino:_p('M100 34Q144 40 144 92L156 146H44L56 92Q56 40 100 34Z',AM)+_c(100,156,13,VM)+_l('M100 34V22M56 124H144'),
flor:_l('M100 120V184')+_p('M100 164Q132 138 146 158Q130 180 100 172Z',VD)+_r(6,_p('M100 96Q80 66 100 46Q120 66 100 96Z','#ff9fc0')).replace(/100 100\)/g,'100 100) translate(0 -8)')+_c(100,92,15,AM),
dado:`<g transform="rotate(-12 100 100)">${_p('M52 64Q52 52 64 52H136Q148 52 148 64V136Q148 148 136 148H64Q52 148 52 136Z')}${[[76,76],[124,76],[100,100],[76,124],[124,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${VM}"/>`).join('')}</g>`,
jornal:_p('M48 42H140V160H48Z','#fffaf0')+_p('M140 66H158V148Q158 160 148 160H140Z',CZ)+_p('M62 82H98V114H62Z',AZ)+_l('M62 62H126',10)+_l('M110 84H126M110 98H126M110 112H126M62 130H126M62 144H112',5),
chama:_p('M104 24Q152 70 146 122Q138 170 98 170Q56 168 54 122Q56 98 74 82Q78 102 90 104Q84 62 104 24Z',VM)+_p('M102 94Q126 122 118 144Q112 160 98 160Q80 156 82 136Q86 118 102 94Z',AM),
gema:_p('M58 50H142L172 88L100 166L28 88Z','#9fe3ff')+_l('M28 88H172M58 50L76 88L100 166L124 88L142 50M76 88L100 50L124 88',5),
orbita:_r(3,'<ellipse cx="100" cy="100" rx="76" ry="26" fill="none" stroke="#1d1830" stroke-width="13"/>').replace(/120 100/g,'60 100').replace(/240 100/g,'120 100')+_r(3,'<ellipse cx="100" cy="100" rx="76" ry="26" fill="none" stroke="#fff" stroke-width="5"/>').replace(/120 100/g,'60 100').replace(/240 100/g,'120 100')+_c(100,100,17,VM),
coroa:_p('M40 142L30 70L68 98L100 46L132 98L170 70L160 142Z',AM)+_p('M42 142H158V160H42Z',VM)+_c(30,66,8)+_c(100,42,8)+_c(170,66,8),
estrela:_p('M100 26L122 76L176 82L136 118L148 172L100 144L52 172L64 118L24 82L78 76Z',AM)+'<path d="M100 26L122 76L176 82L136 118L148 172L100 144Z" fill="#0002"/>',
palmeira:_p('M94 82Q112 130 100 180H122Q130 126 108 80Z',CA)+[[-1,60],[1,60],[-1,96],[1,96]].map(([s,y])=>_p(`M100 80Q${100+s*44} ${y-24} ${100+s*70} ${y+14}Q${100+s*36} ${y+2} 100 80Z`,VD)).join('')+_p('M0 178Q100 152 200 178V200H0Z',AM),
torre:_p('M54 40H76V56H90V40H110V56H124V40H146V78L134 90V168H66V90L54 78Z',CZ)+_p('M86 168V132Q86 116 100 116Q114 116 114 132V168Z',CA)+_l('M100 84V100',9),
ferradura:_p('M58 40Q30 90 48 138L70 168L90 154Q62 116 82 62Q100 48 118 62Q138 116 110 154L130 168L152 138Q170 90 142 40Q100 10 58 40Z',CZ)+[[60,70],[56,104],[140,70],[144,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#1d1830"/>`).join(''),
lira:_l('M60 40Q30 110 78 146H122Q170 110 140 40',18)+`<path d="M60 40Q30 110 78 146H122Q170 110 140 40" fill="none" stroke="${AM}" stroke-width="8" stroke-linecap="round"/>`+_l('M52 66H148',9)+_l('M82 66V144M100 66V144M118 66V144',4)+_p('M76 144H124L116 168H84Z',AM),
nuvem:_p('M58 134Q28 132 32 104Q38 82 62 86Q70 52 104 54Q136 56 140 86Q172 84 172 112Q168 134 142 134Z')+_l('M70 152L64 168M100 152L94 168M130 152L124 168',7),
tridente:_l('M100 60V180',15)+'<path d="M100 60V180" stroke="#d9d6e3" stroke-width="5"/>'+_p('M100 20L114 48H106V90H132V58H122L138 32L152 58H144V104H56V58H48L62 32L78 58H68V90H94V48H86Z',AM),
pena:_p('M150 26Q170 90 116 134Q88 154 66 148Q56 92 98 54Q124 32 150 26Z')+_l('M150 26Q96 84 48 178')+_l('M96 104L74 100M114 84L94 78M88 124L112 126M108 102L134 104',4),
tambor:_p('M44 74V134Q44 160 100 160Q156 160 156 134V74Z',VM)+_l('M44 82L72 154L100 96L128 154L156 82',5)+`<ellipse cx="100" cy="74" rx="56" ry="22" fill="#fffaf0" ${K}/>`+_l('M70 26L96 66M136 22L110 66',9),
machado:_l('M100 40V178',18)+`<path d="M100 40V178" stroke="${CA}" stroke-width="9" stroke-linecap="round"/>`+_p('M92 48Q60 60 40 38Q30 84 50 112Q66 92 92 96Z',CZ)+_p('M108 48Q140 60 160 38Q170 84 150 112Q134 92 108 96Z',CZ),
barco:_p('M104 30L158 116H104Z')+_p('M92 48V116H46Z',AM)+_p('M34 126H168L146 156H58Z',CA)+_p('M0 160Q26 146 50 160T100 160T150 160T200 160V200H0Z',AZ),
lampada:_p('M100 28Q148 32 148 80Q146 104 124 122V138H76V122Q54 104 52 80Q52 32 100 28Z',AM)+_p('M78 138H122V164L110 174H90L78 164Z',CZ)+_l('M86 130L82 92L100 104L118 92L114 130',5),
foguetao:_p('M72 112L46 146L72 142ZM128 112L154 146L128 142Z',VM)+_p('M84 146L100 184L116 146Z',AM)+_p('M100 18Q142 64 130 146H70Q58 64 100 18Z')+_c(100,84,16,AZ),
ancora:_l('M100 60V166M66 82H134M36 118Q44 166 100 168Q156 166 164 118',19)+'<path d="M100 60V166M66 82H134M36 118Q44 166 100 168Q156 166 164 118" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'+_c(100,44,17),
folha:_p('M48 156Q24 70 92 44Q132 30 166 34Q170 108 130 142Q94 168 48 156Z','#8fd07a')+_l('M34 176Q82 104 142 58M84 116L78 80M108 92L104 60M78 124L118 130M102 98L142 100',5),
olho:_p('M20 100Q100 28 180 100Q100 172 20 100Z')+_c(100,100,31,AZ)+'<circle cx="100" cy="100" r="14" fill="#1d1830"/><circle cx="107" cy="92" r="5" fill="#fff"/>',
cartola:_p('M62 44H138L132 132H68Z','#3d405b')+_p('M66 110H134L132 132H68Z',VM)+_p('M34 132H166Q166 152 100 152Q34 152 34 132Z','#3d405b')+_p('M150 40L156 54L170 60L156 66L150 80L144 66L130 60L144 54Z',AM),
bandeira:_l('M58 24V182',12)+_p('M64 34Q96 18 122 40T170 42V108Q142 124 118 106T64 104Z',VM)+_p('M64 58Q96 42 122 64T170 66V84Q142 100 118 82T64 80Z'),
corrente:_l('M44 70A30 30 0 0 1 90 58L112 82A30 30 0 0 1 90 128A30 30 0 0 1 66 118L44 92A24 24 0 0 1 44 70ZM92 112A30 30 0 0 1 134 84L156 108A30 30 0 0 1 134 156A30 30 0 0 1 112 146L92 122',21)+`<path d="M44 70A30 30 0 0 1 90 58L112 82A30 30 0 0 1 90 128A30 30 0 0 1 66 118L44 92A24 24 0 0 1 44 70ZM92 112A30 30 0 0 1 134 84L156 108A30 30 0 0 1 134 156A30 30 0 0 1 112 146L92 122" fill="none" stroke="${AM}" stroke-width="9"/>`,
floco:_r(6,_l('M100 100V30M100 58L82 42M100 58L118 42',16))+_r(6,'<path d="M100 100V30M100 58L82 42M100 58L118 42" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>'),
catavento:_l('M100 100V186',11)+['#fff',VM,'#fff',VM].map((f,i)=>`<g transform="rotate(${i*90} 100 94)">${_p('M100 94V28Q146 34 142 66Z',f)}</g>`).join('')+_c(100,94,10,AM),
relogio:_c(100,104,58,'#fffaf0')+_p('M88 22H112V44H88Z',AM)+_l('M100 104V66M100 104L126 118',9)+_l('M100 54V58M150 104H146M100 154V150M50 104H54'),
engrenagem:_r(8,_p('M88 48L92 24H108L112 48Z',CZ))+_c(100,100,54,CZ)+_c(100,100,22,VM),
ampulheta:_p('M58 48H142Q140 84 108 100Q140 116 142 152H58Q60 116 92 100Q60 84 58 48Z','#dff3ff')+_p('M76 72H124Q116 88 100 94Q84 88 76 72ZM70 152Q76 126 100 122Q124 126 130 152Z',AM)+_p('M46 32H154V50H46ZM46 150H154V168H46Z',CA),
globo:_c(100,98,62,'#7fd0ff')+_p('M60 62Q86 44 100 60Q96 82 76 84Q70 104 52 100Q48 78 60 62ZM112 96Q146 84 154 104Q146 140 122 146Q106 124 112 96Z',VD),
vulcao:_p('M18 176L74 82H126L182 176Z','#6a5a78')+_p('M74 82H126L134 110L116 102L104 126L90 102L68 110Z',VM)+_p('M84 74Q66 46 88 34Q92 16 112 26Q138 28 126 50Q134 70 112 74Z',CZ),
casa:_p('M52 94H148V166H52Z','#fffaf0')+_p('M32 98L100 36L168 98Z',VM)+_p('M86 166V122H114V166Z',CA)+_p('M60 108H78V126H60ZM122 108H140V126H122Z','#7fd0ff'),
nota:_p('M80 44L150 28V128Q150 150 126 150Q106 148 108 130Q114 114 134 118V64L96 72V146Q96 168 72 168Q52 166 54 148Q60 132 80 136Z',AM),
bussola:_c(100,100,64,'#fffaf0')+_p('M100 48L116 100H84Z',VM)+_p('M100 152L116 100H84Z',CZ)+_l('M44 100H50M156 100H150'),
ponte:_l('M20 128Q50 122 62 62Q100 132 138 62Q150 122 180 128',5)+_l('M80 90V128M100 102V128M120 90V128',4)+_p('M54 48H70V166H54ZM130 48H146V166H130Z',VM)+_p('M10 128H190V142H10Z',CZ)+_p('M0 166Q50 150 100 166T200 166V200H0Z',AZ),
balanca:_l('M100 40V158M44 60H156',9)+_l('M44 60L26 108M44 60L62 108M156 60L138 108M156 60L174 108',4)+_p('M20 108H68Q64 130 44 130Q24 130 20 108ZM132 108H180Q176 130 156 130Q136 130 132 108Z',AM)+_p('M70 158H130V174H70Z',AM)+_c(100,38,10,AM)};
const SIMBOLO={sol:'Raimon,Solaria-Zeus,Big Bang,Little Gigantes',livro:'Royal Academy,Royal Academy Redux',onda:'Big Waves',elmo:'Black Templars',lua:'Lunar Howl,Lunar Sea,Lunar Prime Academy',comando:'Otaku',papagaio:'Inazuma Kids FC,Eastwind',vela:'Occult,Nosfanatica',gota:'Umbrella,Naiadi Eleven',pegada:'Wild,Team Zoolan,Ragnah',espiral:'Brainwashing,Chaos',bambu:'Shuriken',trigo:'Farm',arvore:'Kirkwood,White Deer,Green Hill',templo:'Zeus,Almighty Faith,Mount Olympus',planeta:'Gemini Storm,Universal,Falam Medius,Epsilon',oculos:'Secret Service',montanha:'Alpine,Brocken Brigade,Stormridge',sino:'Cloister Divinity',flor:'Super Triple C,Red Matador,Rose Griffons,The Despairadoes,Orchid Academy',dado:'Fauxshore,Ace Invaders',jornal:'Mary Times',chama:'Prominence,Fire Dragon',gema:'Diamond Dust,Team D,Silica Eleven',orbita:'Genesis,Team Zero,Alia Academy,Orion Eclipse',coroa:'Dark Emperors,The Empire,The Kingdom,Los Invencibles',estrela:'Inazuma National,Neo National,Inazuma Legend National,Supernova,Star-Spangled Unicorns,Gahl',palmeira:'Desert Lions,Shamshir,Arabian Firebirds',torre:"Queen's Knights,Children of the Night,Rampart Junior High,Guardians of the Queen",ferradura:'Unicorn,Raging Bulls',lira:'Orpheus',nuvem:'Apostles from the Sky,South Cirrus',tridente:"Devil Army Z,Demon's Horn",pena:'Dark Angels,Fallen Angels',tambor:'Muay Tigers,The Sambassadors',machado:"Team Ogre,Zanark's Domain",barco:'The Cape Crusaders,Seagull FC',lampada:'Prodigy Grammar,Eternal Light',foguetao:'Milky Way Charter,Ixar Fleet,Space Rankers',ancora:'Pirates Cove',folha:'Ivy Selective,Southern Claw,Fertilia Eleven',olho:'Ancient Darkness,Gihl,Noble Insight',cartola:'Mirage,Avenging Acrobats',bandeira:'Revolutionaries,Japanese Resistance',corrente:'Dragon Link',floco:'Northern Fang,Storm Wolves',catavento:'The Sherwinds,Crosswind-Fauxshore',relogio:'Raimon Veterans,Protocol Omega,Protocol Omega 2.0,Protocol Omega 3.0',engrenagem:'Perfect Cascade,Zan,AI Academy',ampulheta:'Chrono Storm',globo:'Earth Eleven,Barcelona Orb',vulcao:'Magmavia Eleven',casa:'Everytown,West Manor',nota:'Eternal Dancers',bussola:'Polestar Academy,Pitch Perfectionists,Northbright',ponte:'Twinford',balanca:'Lawcrest'};
const SIMBDE={};for(const[k,l]of Object.entries(SIMBOLO))for(const n of l.split(','))SIMBDE[n]=k;

/* retratos: cada nome dá sempre a mesma cara */
const PELE=['#f6d0ae','#eabf98','#dba276','#c98a5c','#9a6040','#6b412c'],CABELO=['#1f1a24','#33231f','#4a2d20','#6e3f26','#8a4b26','#c4632c','#d9a441','#6d6a78'];
const LISO='M95 142C94 88 124 72 150 72C176 72 206 88 205 142C196 112 172 104 150 104C128 104 104 112 95 142Z';
const _b=(l,c)=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),_f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const CORTE=[
c=>['',_f('M94 150C88 92 120 68 152 68C190 68 212 96 206 150L198 148C198 126 188 114 170 112C140 118 116 114 104 128L102 150Z',c)],
c=>['',_f('M94 152C82 84 130 58 166 68C206 72 214 110 206 152L199 146C198 128 192 116 184 108C160 124 128 122 114 104C104 120 102 136 101 152Z',c)],
c=>['',`<path d="M97 140C98 92 122 78 150 78C178 78 202 92 203 140C196 116 182 106 150 106C118 106 104 116 97 140Z" fill="${c}" opacity=".8"/>`],
c=>['',_b([[102,128,17],[108,104,20],[128,86,22],[152,80,23],[176,88,21],[194,106,19],[200,130,16],[132,106,14],[154,104,14],[174,108,13]],c)],
c=>[`<circle cx="150" cy="122" r="84" fill="${c}"/>`,_f('M96 146C94 88 206 88 204 146C196 112 180 108 150 108C120 108 104 112 96 146Z',c)],
c=>['',_f('M92 160C80 84 122 64 150 64C178 64 220 84 208 160L200 152V132L176 138L150 130L124 138L100 132V152Z',c)],
c=>[_f('M86 150C78 62 222 62 214 150L222 246H78Z',c),_f('M94 154C90 92 128 70 150 72C172 70 210 92 206 154C198 130 170 124 146 96C130 122 104 130 94 154Z',c)],
c=>[_f('M190 92C250 84 254 150 226 206C224 170 214 142 190 128Z',c),_f(LISO,c)+'<path d="M196 96L208 124" stroke="#ffc61a" stroke-width="9" stroke-linecap="round"/>'],
c=>['',_f('M96 146C86 104 92 58 146 50C196 44 220 78 205 146C202 124 192 112 176 106C150 100 122 110 110 118C102 126 99 136 96 146Z',c)+'<path d="M112 98C128 74 158 68 186 82" fill="none" stroke="#fff3" stroke-width="7" stroke-linecap="round"/>'],
c=>[[92,108,192,208].map(x=>`<path d="M${x} 118V226" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 15"/>`).join(''),_f(LISO,c)+'<path d="M120 106V80M140 103V74M160 103V74M180 106V80" stroke="#fff3" stroke-width="4"/>'],
c=>[`<circle cx="150" cy="58" r="27" fill="${c}"/>`,_f(LISO,c)],
c=>[_f('M84 148C78 62 222 62 216 148V206Q208 218 194 208H106Q92 218 84 206Z',c),_f('M93 156C86 88 124 66 150 66C176 66 214 88 207 156L198 140Q150 116 102 140Z',c)],
c=>[_b([[92,90,24],[208,90,24]],c),_f(LISO,c)],
c=>['',_f('M95 148C92 104 108 78 150 76C192 78 208 104 205 148C200 126 190 116 176 114L168 124L156 112L146 124L134 112L124 124L114 116C104 124 98 134 95 148Z',c)],
c=>[_b([[88,150,18],[84,178,19],[88,206,18],[212,150,18],[216,178,19],[212,206,18]],c),_b([[104,122,19],[118,96,22],[144,82,23],[172,86,22],[192,106,20],[200,128,15]],c)+_f(LISO,c)],
c=>['',_f('M96 144C94 96 120 74 150 74C180 74 206 96 204 144L198 124C176 104 124 104 102 124Z',c)+`<path d="M112 92Q150 66 188 92" fill="none" stroke="#fff2" stroke-width="6"/>`],
c=>[_f('M196 150Q232 170 214 232Q196 224 198 196Z',c)+'<path d="M203 216L219 218" stroke="#e2321f" stroke-width="8" stroke-linecap="round"/>',_f('M94 150C90 88 126 68 152 70C188 70 210 96 206 154C196 126 176 116 124 100C108 114 100 130 94 150Z',c)],
c=>['','']];
const _i='#1d1830',OLHO=[x=>`<ellipse cx="${x}" cy="156" rx="10" ry="11" fill="#fff"/><circle cx="${x+1}" cy="157" r="6.5" fill="${_i}"/><circle cx="${x+3}" cy="154" r="2" fill="#fff"/>`,x=>`<path d="M${x-10} 159Q${x} 146 ${x+10} 159" fill="none" stroke="${_i}" stroke-width="5" stroke-linecap="round"/>`,x=>`<path d="M${x-11} 152H${x+11}Q${x+9} 165 ${x} 165Q${x-9} 165 ${x-11} 152Z" fill="#fff"/><circle cx="${x}" cy="157" r="5.5" fill="${_i}"/><path d="M${x-12} 152H${x+12}" stroke="${_i}" stroke-width="4.5" stroke-linecap="round"/>`,x=>`<circle cx="${x}" cy="157" r="6.5" fill="${_i}"/><circle cx="${x+2}" cy="154" r="2" fill="#fff"/>`];
const _s='fill="none" stroke="#1d1830" stroke-width="5" stroke-linecap="round"',BOCA=[`<path d="M132 196Q150 210 168 196" ${_s}/>`,'<path d="M128 192H172Q168 215 150 215Q132 215 128 192Z" fill="#7a1f2b"/><path d="M132 192H168V199H132Z" fill="#fff"/>',`<path d="M136 200H164" ${_s}/>`,`<path d="M134 202Q154 204 170 193" ${_s}/>`,'<ellipse cx="150" cy="201" rx="9" ry="8" fill="#7a1f2b"/>',`<path d="M138 197Q150 204 162 197" ${_s}/>`];
const EXTRA=['','<g fill="#0003"><circle cx="116" cy="178" r="2.6"/><circle cx="125" cy="182" r="2.6"/><circle cx="121" cy="173" r="2.6"/><circle cx="184" cy="178" r="2.6"/><circle cx="175" cy="182" r="2.6"/><circle cx="179" cy="173" r="2.6"/></g>','<g fill="#fff3" stroke="#1d1830" stroke-width="4.5"><rect x="107" y="142" width="38" height="30" rx="8"/><rect x="155" y="142" width="38" height="30" rx="8"/></g><path d="M145 154H155" stroke="#1d1830" stroke-width="4.5"/>','<g fill="#fff3" stroke="#e2321f" stroke-width="4.5"><circle cx="126" cy="157" r="18"/><circle cx="174" cy="157" r="18"/></g><path d="M144 155H156" stroke="#e2321f" stroke-width="4.5"/>','<g fill="#ff6b5a" opacity=".3"><circle cx="116" cy="182" r="11"/><circle cx="184" cy="182" r="11"/></g>','<circle cx="97" cy="178" r="4.5" fill="#ffc61a" stroke="#1d1830" stroke-width="2"/><circle cx="203" cy="178" r="4.5" fill="#ffc61a" stroke="#1d1830" stroke-width="2"/>','<circle cx="172" cy="190" r="3" fill="#1d1830"/>'];
const ROSTO=['M98 140C98 88 202 88 202 140V168C202 206 176 230 150 230C124 230 98 206 98 168Z','M98 140C98 88 202 88 202 140V178C202 208 180 226 150 226C120 226 98 208 98 178Z','M98 140C98 88 202 88 202 140V160C200 198 172 236 150 236C128 236 100 198 98 160Z'];
const NARIZ=['M150 164L144 181H153','M144 180Q150 186 156 180','M151 162Q160 178 149 182'];
/* [pele, corte, cor, olhos, boca, extra, rosto, nariz] para os nomes já decididos na amostra e outros fixos */
const FIXO={Mark:[4,4,0,0,1,0],Jack:[1,2,5,2,2,1],Nathan:[3,9,0,0,0,0],Jim:[0,3,6,1,0,1],Bobby:[2,8,0,0,3,0],Tod:[5,2,0,0,1,0],Jude:[3,3,4,0,3,0],Steve:[0,1,5,2,2,0],Timmy:[4,3,2,0,0,2],Sam:[2,10,2,1,0,0],Erik:[5,9,0,2,0,0],Axel:[3,5,0,2,3,0],Max:[0,0,7,0,1,0],Kevin:[5,4,2,2,2,0],Glass:[2,6,4,1,1,0],King:[0,6,6,2,3,0],Samford:[4,1,0,0,0,0],Shawn:[4,3,0,0,0,1],Xavier:[1,2,2,0,3,0],Caleb:[5,15,0,2,2,0],Aphrodite:[3,0,0,0,0,0],Arion:[4,13,0,0,1,0],Riccardo:[1,2,4,2,5,2],Victor:[3,9,1,0,3,0],Bailong:[4,2,0,0,2,0],Torch:[3,0,0,2,3,0],Gazelle:[5,3,0,0,5,0],Tezcat:[1,1,3,0,0,2],Fei:[2,2,1,0,1,0],Zanark:[0,5,3,0,2,1]};
const genes=n=>{if(FIXO[n])return[...FIXO[n],0,0];let h=hash('cara:'+n);const g=k=>{h=Math.imul(h^h>>>13,1540483477)>>>0;h=(h^h>>>15)>>>0;return h%k};
  const p=g(6),e=g(14);return[p,g(CORTE.length*4)%(CORTE.length-(g(6)?1:0)),p>3?g(4):g(8),g(4),g(6),e<7?e:0,g(3),g(3)]};
function retrato(x){const[p,k,h,o,b,ex,ro,na]=genes(x.nome),pe=PELE[p],[tras,frente]=CORTE[k](CABELO[h]),id='c'+uid++,[a,c]=x.pos==='GK'?[x.e.cor[1],x.e.cor[0]]:x.e.cor,OMB='M50 310Q52 262 112 250Q150 276 188 250Q248 262 250 310Z',R=ROSTO[ro],sob=o===2?['140','143','137']:['131','139','137'];
 return `<g transform="translate(0 6)"><g transform="translate(6 6)" opacity=".18"><path d="${R}"/><path d="${OMB}"/></g>${tras}<path d="M128 206H172V256Q150 280 128 256Z" fill="${pe}"/><path d="M128 226Q150 246 172 226V240Q150 258 128 240Z" fill="#0002"/><clipPath id="${id}"><path d="${OMB}"/></clipPath><g clip-path="url(#${id})"><path d="M40 240h220v80H40z" fill="${a}"/><g transform="translate(50 200)">${padrao(x.e.pad,c)}</g><path d="M190 240h70v80h-70z" fill="#0002"/></g><path d="M110 250Q150 284 190 250" fill="none" stroke="${c}" stroke-width="10"/><circle cx="97" cy="162" r="12" fill="${pe}"/><circle cx="203" cy="162" r="12" fill="${pe}"/><path d="${R}" fill="${pe}"/><path d="M168 98C190 106 202 120 202 140V166C202 206 176 226 152 228C176 214 186 180 168 98Z" fill="#0001"/>${OLHO[o](126)}${OLHO[o](174)}<path d="M113 139Q126 ${sob[0]} 138 ${o===2?sob[1]:137}M187 139Q174 ${sob[0]} 162 ${o===2?sob[1]:137}" fill="none" stroke="${h>5?'#5c4a3a':CABELO[h]}" stroke-width="6" stroke-linecap="round"/><path d="${NARIZ[na]}" fill="none" stroke="#0004" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>${BOCA[b]}${EXTRA[ex]}${frente}</g>`}
function emblema(e){const id='c'+uid++,f=FORMAS[e.forma];return `<clipPath id="${id}"><path d="${f}"/></clipPath><path d="${f}" fill="#0003" transform="translate(6 7)"/><g clip-path="url(#${id})"><path d="M0 0h200v200H0z" fill="${e.cor[0]}"/><path d="M100 0h100v200H100z" fill="${e.cor[1]}" opacity=".35"/><g transform="translate(${e.forma===2?'14 14':'5 5'}) scale(${e.forma===2?.86:.95})">${SIMB[SIMBDE[e.nome]||'estrela']}</g></g><path d="${f}" fill="none" stroke="#1d1830" stroke-width="13" stroke-linejoin="round"/><path d="${f}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`}
/* emblema como no cromo Crest: a imagem do álbum, se houver, ou o desenho */
const brasao=e=>{const i=e.base[0].id;return IMG.has(i)?`<img src="${IMG.get(i)}" alt="">`:`<svg viewBox="0 0 200 200" aria-hidden="true">${emblema(e)}</svg>`};
const raios=(c)=>Array.from({length:12},(_,i)=>`<path d="M150 170L${150+400*Math.cos(i*Math.PI/6)} ${170+400*Math.sin(i*Math.PI/6)}L${150+400*Math.cos(i*Math.PI/6+.26)} ${170+400*Math.sin(i*Math.PI/6+.26)}Z" fill="${c}"/>`).join('');
const FUNDO=['#edc9a2','#dfe4ea','#ffd24a','#5a2468'];
function cromo(x){if(x.s)return cromoS(x);const fs=x.nome.length>13?31:x.nome.length>10?37:x.nome.length>8?43:48,arte=IMG.has(x.id)?(x.t==='j'?`<image href="${IMG.get(x.id)}" width="300" height="316" preserveAspectRatio="xMidYMin slice"/>`:`<image href="${IMG.get(x.id)}" x="30" y="30" width="240" height="260"/>`):x.t==='j'?`<g transform="translate(0 6)">${retrato(x)}</g>`:`<g transform="translate(25 32) scale(1.25)">${x.t==='e'?emblema(x.e):camisa(x.e)}</g>`;
  return `<span class="cromo r${x.r}"><svg viewBox="0 0 300 400" role="img" aria-label="${esc(x.nome+', '+x.e.nome)}"><path d="M0 0h300v320H0z" fill="${FUNDO[x.r]}"/>${x.r>1?raios(x.r===3?'#8d4fa0':'#ffe58a'):''}${arte}<path d="M0 316h300v84H0z" fill="#ffffff"/><text x="150" y="374" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="${fs}" fill="#0b2a52">${esc(x.nome)}</text></svg></span>`}
const cromoS=x=>{const u='s'+uid++,fs=x.nome.length>10?40:x.nome.length>8?46:52,arte=IMG.has(x.id)?`<image href="${IMG.get(x.id)}" width="300" height="326" preserveAspectRatio="xMidYMid slice"/>`:`<g transform="translate(0 16)">${retrato(x)}</g>`;
  return `<span class="cromo r3 ss"><svg viewBox="0 0 300 400" role="img" aria-label="${esc(x.todo)}, Superstar"><defs><linearGradient id="${u}" x2="1" y2="1"><stop stop-color="#ffe08a"/><stop offset=".25" stop-color="#ff9ec9"/><stop offset=".5" stop-color="#a7b8ff"/><stop offset=".75" stop-color="#8df0dd"/><stop offset="1" stop-color="#ffe08a"/></linearGradient><linearGradient id="${u}b"><stop stop-color="#c98a00"/><stop offset=".3" stop-color="#ffd86b"/><stop offset=".5" stop-color="#fff3c4"/><stop offset=".7" stop-color="#ffd86b"/><stop offset="1" stop-color="#c98a00"/></linearGradient></defs><path d="M0 0h300v400H0z" fill="url(#${u})"/><g opacity=".5">${raios('#ffffff')}</g>${arte}<path d="M0 326h300v74H0z" fill="url(#${u}b)"/><text x="150" y="380" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="${fs}" fill="#3a2300">${esc(x.nome)}</text></svg></span>`};
/* avaliação geral na carta: só em My Team e Match */
const cromoO=x=>cromo(x).replace(/<\/span>$/,`<span class="ov" aria-label="Overall ${x.val}">${x.val}</span></span>`),media=l=>l.length?Math.round(l.reduce((s,x)=>s+x.val,0)/l.length):0,chapaO=l=>`<span class="ovT"><b>${media(l)}</b> team overall</span>`;
const legenda=x=>x.s?'<span class="leg">Superstar</span>':`<span class="leg">${esc(x.e.nome)}</span>`;
const verso=`<span class="cromo"><svg viewBox="0 0 300 400" aria-hidden="true"><path d="M0 0h300v400H0z" fill="#1f4fa3"/><g transform="translate(150 200) scale(1.38) translate(-105 -146)"><path d="M108 -8H182L124 116H178L36 300L82 150H28Z" transform="translate(9 7)" fill="#163a7a"/><path d="M108 -8H182L124 116H178L36 300L82 150H28Z" fill="#ffc93c"/><path d="M108 -8H126L52 150H28Z" fill="#ffe48a"/></g><path d="M7 7h286v386H7z" fill="none" stroke="#fff8e6" stroke-width="14"/></svg></span>`;
const pack=()=>`<svg viewBox="0 0 200 290" aria-hidden="true"><clipPath id="pk1"><path d="M4 44H196V282l-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7Z"/></clipPath><clipPath id="pk2"><path d="M4 8l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6V46H4Z"/></clipPath><g class="corpo"><path d="M4 44H196V282l-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7Z" fill="#1f4fa3"/><g clip-path="url(#pk1)"><path d="M108 -8H182L124 116H178L36 300L82 150H28Z" transform="translate(9 7)" fill="#163a7a"/><path d="M108 -8H182L124 116H178L36 300L82 150H28Z" fill="#ffc93c"/><path d="M108 -8H126L52 150H28Z" fill="#ffe48a"/><path d="M168 44h28v240h-28z" fill="#0002"/><path d="M4 44h7v240H4z" fill="#fff3"/></g></g><g class="topo"><path d="M4 8l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6V46H4Z" fill="#1a4590"/><g clip-path="url(#pk2)"><path d="M108 -8H182L124 116H178L36 300L82 150H28Z" transform="translate(9 7)" fill="#163a7a"/><path d="M108 -8H182L124 116H178L36 300L82 150H28Z" fill="#ffc93c"/><path d="M108 -8H126L52 150H28Z" fill="#ffe48a"/><path d="M168 0h28v46h-28z" fill="#0002"/><path d="M4 0h7v46H4z" fill="#fff3"/></g><path d="M4 41H196" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/></g></svg>`;


monta(ESCOLHAS);
/* ---------- Superstars (superstars.js): ids negativos, para nunca se confundirem com a posição dos cromos do álbum ----------
   S.sp = ids ganhos; S.sv = {id: dias com vitória com esse jogador}; S.sd = {id: dia da última que contou} */
const V_CARTA=5;   // vitórias precisas por cada cromo do jogador
const SUPS=SUPERSTARS.map(([n,nome,ids,k,o,todo])=>{const b=ids.map(i=>TODOS[i]).filter(x=>CROMOS.includes(x)),f=[...b].sort((p,q)=>q.val-p.val)[0];return TODOS[-n]={id:-n,s:n,t:'j',nome,todo:todo||nome,pos:f.pos,val:Math.min(99,Math.round(95+(f.val-79)*.21)),r:3,e:f.e,base:b,quer:k,vit:V_CARTA*b.length,outros:o}}),SUP=new Map(SUPS.map(x=>[x.s,x])),SPAG=16;

/* ---------- estado ----------
   q = cópias de cada cromo (base 36), c = colado (0/1), por id; env = enviados; rec = códigos já recebidos */
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dias=(a,b)=>Math.round((Date.parse(b+'T00:00Z')-Date.parse(a+'T00:00Z'))/864e5);
const novo=()=>({v:2,saq:POR_DIA,dia:hoje(),abertas:0,q:'0'.repeat(TODOS.length),c:'0'.repeat(TODOS.length),env:[],rec:[]});
const valido=s=>!!s&&s.v===2&&Number.isInteger(s.saq)&&s.saq>=0&&s.saq<=MAX_GUARDADAS&&/^\d{4}-\d\d-\d\d$/.test(s.dia)&&/^[0-9a-z]*$/.test(s.q)&&/^[01]*$/.test(s.c)&&s.q.length===TODOS.length&&s.c.length===TODOS.length&&Array.isArray(s.env)&&Array.isArray(s.rec);
const copia=x=>JSON.parse(JSON.stringify(x));
/* S.nt: trocas com amigos. n[par] = próxima troca ainda não aplicada a esta coleção; res[par] = repetidos guardados para a minha proposta */
let RSV=new Map();
const PAR=/^[A-Za-z0-9]+_[A-Za-z0-9]+$/,limpaNt=t=>{const o={n:{},res:{}};for(const k in t?.n||{})if(PAR.test(k)&&Number.isInteger(t.n[k])&&t.n[k]>0)o.n[k]=t.n[k];for(const k in t?.res||{})if(PAR.test(k)&&Array.isArray(t.res[k]))o.res[k]=t.res[k].filter(i=>TODOS[i]);return o};
/* S.mk: repetidos que ponho no mercado, à vista dos amigos */
const limpaMk=l=>Array.isArray(l)?[...new Set(l.filter(i=>Number.isInteger(i)&&TODOS[i]))]:[],meuMk=()=>S.mk.filter(i=>extra(i)>0);
function reserva(){RSV=new Map();for(const l of Object.values(S.nt.res))for(const i of l)RSV.set(i,(RSV.get(i)||0)+1)}
let S=null,doc=null,pronto=false,fila=Promise.resolve(),porGravar=0;
const ler=k=>{try{return localStorage.getItem(k)}catch{return null}},por=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
const lerJ=k=>{try{return JSON.parse(ler(k))}catch{return null}};
let eq=0,abertos=null,viradas=0,mudo=ler('onze-mudo')==='1',desk=null;
const temS=i=>Array.isArray(S?.sp)&&S.sp.includes(-i),Q=i=>i<0?+temS(i):parseInt(S.q[i],36),colado=i=>i<0?temS(i):S.c[i]==='1',extra=i=>S?Math.max(0,Q(i)-1-(RSV.get(i)||0)):0;
const mete=(s,i,v)=>s.slice(0,i)+v+s.slice(i+1);
const poeQ=(i,n)=>S.q=mete(S.q,i,Math.min(35,n).toString(36));
const aviso=t=>{$('avisoT').textContent=t||'';$('aviso').hidden=!t};
const LOCAL='Your progress stays in this browser only. Keep the backup code from Progress.';
function gravaLocal(){if(!por('onze2-estado',JSON.stringify(S)))aviso('This browser won’t let the game save. Copy the backup code in Progress before you leave.')}
function grava(){avalia();gravaS()}
function gravaS(){if(!doc){gravaLocal();return marca()}const x=copia(S);porGravar++;
  fila=fila.then(()=>doc&&doc.set(x)).then(()=>{porGravar--;if(!porGravar&&doc)aviso('')},er=>{porGravar--;
    if(/permission|denied|forbidden|unauth/i.test((er?.code||'')+' '+(er?.message||''))){doc=null;gravaLocal();aviso(LOCAL);return}
    aviso('Your last change didn’t save. Check your connection; the game will try again.');setTimeout(()=>{if(!porGravar)gravaS()},8000)})}
function contaDias(){if(!S)return;const d=dias(S.dia,hoje());if(d>0){S.saq=Math.max(S.saq,Math.min(MAX_GUARDADAS,S.saq+d*POR_DIA));S.dia=hoje();sozinho(grava);tudo()}}
function arranca(s){S=valido(s)?copia(s):novo();preparaG();pronto=true;aviso(doc||!window.claude?.use?'':LOCAL);contaDias();mostra();devolve()}
const escuta=(d,f,falha)=>d.onSnapshot(sn=>{if(sn.metadata?.fromCache&&!sn.exists)return;f(sn.exists?sn.data():null)},falha);
async function liga(){
  const use=async n=>{try{return window.claude?.use?await window.claude.use(n):null}catch{return null}};
  use('desktop').then(async d=>{desk=d;if(d?.app)try{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#1f4fa3';x.beginPath();x.roundRect(12,12,232,232,50);x.fill();x.translate(128,128);x.scale(.66,.66);x.translate(-105,-146);x.fillStyle='#ffc93c';x.fill(new Path2D('M108 -8H182L124 116H178L36 300L82 150H28Z'));d.app.dock.setIcon(c.toDataURL('image/png')).catch(()=>{})}catch{}try{const s=await d?.install?.state();$('inst').hidden=!(s==='available'||s==='installed'&&d.install.open);if(s==='installed')$('inst').textContent='Open the app'}catch{}});
  const t=setTimeout(()=>{if(!pronto)aviso('Connecting is taking a while. Your collection will appear once you’re online.')},10000);
  const [db,user]=await Promise.all([use('db'),use('user')]);let id=null;try{id=await user?.id()}catch{}
  if(!db||!id){clearTimeout(t);return arranca(lerJ('onze2-estado'))}
  doc=db.doc('data/users/'+id+'/estado');
  const erro=()=>{clearTimeout(t);aviso('Your collection didn’t open. Reload the page to try again.')};
  escuta(doc,s=>{if(porGravar)return;if(s&&!valido(s)){clearTimeout(t);aviso('The saved collection couldn’t be read. Nothing was changed.');return}
    if(!pronto){clearTimeout(t);arranca(s||lerJ('onze2-estado'))}else if(s&&JSON.stringify(s)!==JSON.stringify(S)){S=copia(s);preparaG();tudo()}},erro)}

/* ---------- conta Google (opcional): cópia do progresso no Firestore ----------
   O que se vê e joga é sempre a cópia deste dispositivo. con = {uid, rev: versão da conta que este dispositivo conhece (-1 = ainda nenhuma), sujo: mudanças por enviar,
   leve: só mudanças automáticas por enviar, ult: marca do último envio, dono: última conta usada aqui}. Se as duas cópias mudaram, pergunta-se sempre. */
let con=lerJ('onze-conta'),quem=null,nuvemP=null,contaE='',aSinc=false,tSinc=0,escolha=null,auto=false,aEntrar=false;
const gravaCon=()=>por('onze-conta',JSON.stringify(con)),sozinho=f=>{const a=auto;auto=true;try{f()}finally{auto=a}};
function marca(){if(!con?.uid)return;if(auto)con.leve=true;else con.sujo=(con.sujo||0)+1;gravaCon();agenda(1500)}
function agenda(t){if(!quem)return;clearTimeout(tSinc);tSinc=setTimeout(sinc,t)}
const estadoC=t=>{contaE=t;verConta()};
function carregaNuvem(){return nuvemP??=new Promise((ok,mal)=>{const x=document.createElement('script');x.src='nuvem.js'+(document.querySelector('script[src^="app.js"]')?.src.match(/\?.*/)?.[0]||'');x.onload=()=>{NUVEM.ouve(entrou);ok()};x.onerror=()=>{x.remove();nuvemP=null;mal()};document.head.append(x)}).then(()=>verConta(),()=>estadoC('offline'))}
function entrou(u){quem=u;if(!u){if(con?.uid)contaE='saiu';AMG=[];verConta();return redesenhaAm()}
  if(con?.uid!==u.uid){const d=con?.uid||con?.dono;con={uid:u.uid,rev:-1,sujo:0,outro:!!d&&d!==u.uid};escolha=null;gravaCon()}contaE='a sincronizar';AMG=[];amE='';verConta();redesenhaAm();sinc()}
const vazia=s=>!s.abertas&&!/1/.test(s.c)&&!/[^0]/.test(s.q);
const ocupado=()=>J&&!J.fim||$('dlg').open||!!abertos;
function daConta(s,rev){S=copia(s);J=null;kJ=-1;edita=null;abertos=null;con.rev=rev;con.sujo=0;con.leve=con.outro=false;preparaG();gravaLocal();gravaCon();contaDias();mostra();devolve()}
async function sinc(){if(!quem||!con?.uid||con.uid!==quem.uid||aSinc||escolha)return;if(!pronto)return agenda(500);if(!navigator.onLine)return estadoC('offline');
  aSinc=true;const c=con;let volta=0;
  try{const r=await NUVEM.le(c.uid);if(con!==c||escolha)return;let s=null;if(r){try{s=JSON.parse(r.estado)}catch{}if(!valido(s)||!Number.isInteger(r.rev)){contaE='ilegivel';return}}
    const igual=s&&JSON.stringify(s)===JSON.stringify(S);
    if(r&&c.rev>=0&&r.rev!==c.rev&&r.id===c.ult)c.rev=r.rev;   // o envio anterior chegou, só a resposta é que se perdeu
    if(c.rev<0){if(!r){if(c.outro&&!vazia(S))return pergunta(null,0);c.rev=0;c.sujo++}
      else if(igual){c.rev=r.rev;c.outro=false}else if(vazia(S)){if($('dlg').open){volta=3000;return}daConta(s,r.rev)}else return pergunta(s,r.rev)}
    else if(!r&&c.rev>0){c.rev=0;c.sujo++}
    else if(r&&r.rev!==c.rev){if(igual){c.rev=r.rev;c.sujo=0;c.leve=false}else if(c.sujo)return pergunta(s,r.rev);else if(ocupado()){volta=4000;return}else daConta(s,r.rev)}
    if(c.sujo||c.leve){const n=c.sujo,l=c.leve;c.ult=Math.random().toString(36).slice(2);c.leve=false;gravaCon();
      try{const g=await NUVEM.grava(c.uid,c.rev,JSON.stringify(S),c.ult);if(con!==c)return;if(g.conflito){c.leve=c.leve||l;volta=300}else{c.rev=g.rev;c.outro=false;if(c.sujo===n)c.sujo=0;else volta=1500}}catch(e){c.leve=c.leve||l;throw e}}
    gravaCon();contaE=volta?'a sincronizar':'ok'}
  catch(e){contaE=/permission|unauth/i.test(e?.code||'')?'recusado':'offline'}
  finally{aSinc=false;if(con===c)gravaCon();if(volta)agenda(volta);verConta();if(contaE==='ok')amSinc()}}
/* as duas cópias mudaram (ou a conta é nova e já havia aqui uma coleção de outra conta): escolhe o jogador */
function pergunta(s,rev){escolha={s,rev};contaE='escolher';if(!($('dlg').open||J&&!J.fim||abertos))mostraEscolha()}
function mostraEscolha(){if(!escolha||!con)return;const{s,rev}=escolha,li=x=>`<p>${(x.c.match(/1/g)||[]).length} stickers glued<br>${[...x.q].reduce((t,k)=>t+Math.max(0,parseInt(k,36)-1),0)} spares<br>${x.abertas} packs opened</p>`;
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">${s?'Which collection do you want to keep?':'Use this collection?'}</h3><p>${s?'This device and your account have different collections. The one you don’t choose is replaced.':'This is a new account, and this device has a collection from another account.'}</p><div class="duas"><div><h4>This device</h4>${li(S)}<button type="button" class="b" data-q="aqui">Keep this one</button></div><div><h4>${s?'Your account':'Start fresh'}</h4>${s?li(s):'<p>An empty album and today’s packs</p>'}<button type="button" class="b" data-q="conta">${s?'Keep this one':'Start fresh'}</button></div></div><p>Not sure? Close this and copy the backup code in Progress first.</p>`);
  let certo='';for(const b of $('dlgC').querySelectorAll('[data-q]'))b.onclick=e=>{e.stopPropagation();const q=b.dataset.q;
    if(certo!==q){certo=q;for(const o of $('dlgC').querySelectorAll('[data-q]'))o.textContent=o===b?'Tap again to confirm':o.dataset.q==='conta'&&!s?'Start fresh':'Keep this one';return}
    if(!escolha||!con)return;escolha=null;$('dlg').close();por('onze-antes',JSON.stringify(q==='aqui'&&s?s:S));
    if(q==='conta'&&s)daConta(s,rev);else{if(q==='conta'){S=novo();daConta(S,rev)}con.rev=rev;con.outro=false;con.sujo=(con.sujo||0)+1;gravaCon()}
    contaE='a sincronizar';verConta();sinc()}}
async function entraConta(){if(aEntrar||!window.NUVEM)return;aEntrar=true;contaE='';verConta();
  try{await NUVEM.entra()}catch(e){const c=e?.code||'';contaE=/closed-by-user|cancelled/.test(c)?'':/blocked/.test(c)?'janela':/network/.test(c)?'offline':/unauthorized-domain|operation-not-allowed|configuration/.test(c)?'config':'falhou'}finally{aEntrar=false;verConta()}}
async function saiConta(){clearTimeout(tSinc);if(con?.sujo&&!escolha)await sinc();if(con?.sujo&&!certoSair){certoSair=true;estadoC('por enviar');return}certoSair=false;const d=con?.uid;con={dono:d};escolha=null;gravaCon();contaE='';try{await NUVEM.sai()}catch{}quem=null;AMG=[];amE='';verConta();redesenhaAm()}
let certoSair=false;
const CONTAT={ok:'Up to date on your account.','a sincronizar':'Syncing…',offline:'No connection. Your progress is saved on this device and will sync later.',saiu:'You were signed out. Sign in again to keep syncing.',escolher:'This device and your account have different collections.',ilegivel:'The collection on your account couldn’t be read. Nothing was changed. Close and reopen the app to get the latest version.',recusado:'Your account refused the save. Your progress is safe on this device.',janela:'The browser blocked the Google window. Allow pop-ups for this site and try again.',config:'Google sign-in isn’t set up correctly for this site.',falhou:'Sign-in didn’t work. Try again.','por enviar':'Some progress isn’t on your account yet. Sign out anyway?'};
function verConta(){const d=$('contaC');if(!d)return;if(!window.NUVEM&&!nuvemP&&contaE!=='offline')carregaNuvem();const t=CONTAT[contaE]||'',dentro=quem&&con?.uid;
  d.innerHTML=`<h3 class="medT">Play on several devices</h3>${dentro?`<p>Signed in as <b>${esc(quem.email)}</b></p>`:'<p>Sign in with your Google account to keep the same collection on your phone, tablet and computer. Album pictures have to be unlocked once on each device.</p>'}<p role="status" class="contaT">${t}</p><div class="acoes" style="justify-content:flex-start;margin-top:10px">${dentro?`${escolha?'<button type="button" class="b v" id="coEsc">Choose collection</button>':contaE==='offline'||contaE==='recusado'?'<button type="button" class="b v" id="coSinc">Sync now</button>':''}<button type="button" class="b c" id="coSai">Sign out</button>`:window.NUVEM?`<button type="button" class="b v" id="coEntra" ${aEntrar?'disabled':''}>Sign in with Google</button>`:contaE==='offline'?'<button type="button" class="b" id="coRe">Try again</button>':'<p>Loading…</p>'}</div>`;
  const liga=(i,f)=>{if($(i))$(i).onclick=f};liga('coEntra',entraConta);liga('coSai',saiConta);liga('coEsc',mostraEscolha);liga('coSinc',()=>{estadoC('a sincronizar');sinc()});liga('coRe',()=>{contaE='';carregaNuvem();verConta()})}
addEventListener('online',()=>agenda(500));addEventListener('offline',()=>{if(quem)estadoC('offline')});
document.addEventListener('visibilitychange',()=>{if(!quem)return;if(document.hidden){if(con?.sujo)sinc()}else agenda(100)});
setInterval(()=>{if(quem&&!document.hidden)sinc()},60000);
/* outro separador deste navegador mudou a coleção */
addEventListener('storage',e=>{if(e.key==='onze-conta'){const n=lerJ('onze-conta');if(n)con=n}else if(e.key==='onze2-estado'&&pronto&&!doc){const n=lerJ('onze2-estado');if(valido(n)&&!ocupado()){S=copia(n);preparaG();tudo()}}});

/* ---------- amigos e trocas (precisam da conta Google) ----------
   AMG = [{id: par, uid, p: perfil público, n, minha, dela}]. Uma troca só acontece quando as duas propostas batem certo; a nuvem regista-a uma vez
   e cada coleção aplica o seu lado quando sincroniza (S.nt.n diz qual é a próxima por aplicar, por isso nunca conta duas vezes). */
let AMG=[],amE='',amOc=false,tAm=0,amAtual=null,esc1=null,convP=ler('onze-convite')||'',convD=null,convN='',amMsg='';
const MAXT=10,parDe=(a,b)=>a<b?a+'_'+b:b+'_'+a,igualL=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]),ordL=l=>[...l].sort((a,b)=>a-b);
const listaT=l=>Array.isArray(l)?ordL(l.filter(i=>TODOS[i])).slice(0,MAXT):[],prop=o=>o&&listaT(o.da).length&&listaT(o.da).length===listaT(o.quer).length?{da:listaT(o.da),quer:listaT(o.quer)}:null;
const okPerf=p=>p&&typeof p.c==='string'&&/^[01]*$/.test(p.c)&&typeof p.q==='string'&&/^[0-9a-z]*$/.test(p.q)&&p.c.length===TODOS.length&&p.q.length===TODOS.length?{nome:limpaPerfil(p)?.nome||'Player',av:limpaPerfil(p)?.av??0,c:p.c,q:p.q,m:new Set(limpaMk(p.m).filter(i=>CROMOS.includes(TODOS[i])))}:null;
const nomeA=a=>a.p?.nome||'Friend',avA=a=>avatar(typeof a.p?.av==='string'&&!jogador(a.p.av)?0:a.p?.av??0),ofertaDe=a=>!!a.dela,ofertas=()=>AMG.filter(ofertaDe).length;
const colA=a=>a.p?CROMOS.reduce((t,x)=>t+(a.p.c[x.id]==='1'),0):0,qA=(a,i)=>a.p?parseInt(a.p.q[i],36):0;
/* o que o amigo tem à troca: o mercado dele, mais o que guardou para a proposta que me fez */
const extA=(a,i)=>a.p?.m.has(i)||a.dela?.da.includes(i)?1:0,extMeu=(a,i)=>extra(i)+(S.nt.res[a.id]?.filter(k=>k===i).length||0);
function resumo(){const p=euPerfil();return{nome:p?.nome||'Player',av:typeof p?.av==='string'&&!jogador(p.av)?0:p?.av??0,c:S.c,q:[...S.q].map(k=>k==='0'?'0':'1').join(''),m:meuMk()}}
async function publicaP(){const r=resumo(),k=con.uid+hash(JSON.stringify(r));if(con.pub===k)return;await NUVEM.publica(con.uid,r);con.pub=k;gravaCon()}
const redesenhaAm=()=>{if(pronto&&['amigos','amigo','negocio','swaps','progress','home'].includes(vista())&&!(vista()==='amigos'&&document.activeElement?.id==='amCod'))tudo()};
function agendaAm(t,cheio){if(!quem||!con?.uid||con.rev<0)return;clearTimeout(tAm);tAm=setTimeout(()=>amSinc(cheio),t)}
/* número de propostas por responder, no menu (e no ícone da app, onde o sistema deixa) */
function insignia(){const n=ofertas(),a=document.querySelector('nav a[href="#swaps"]');n?a.dataset.n=n:delete a.dataset.n;a.setAttribute('aria-label',n?`Swaps, ${n} ${n===1?'offer':'offers'} waiting`:'Swaps');try{n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch{}}
async function amSinc(cheio){if(amOc||!quem||!con?.uid||con.uid!==quem.uid||con.rev<0||escolha||!pronto||!navigator.onLine)return;
  amOc=true;const c=con,uid=c.uid;cheio=cheio||['amigos','amigo','negocio','swaps','progress'].includes(vista());
  try{const[am,tr]=await Promise.all([NUVEM.amizades(uid),NUVEM.trocas(uid)]);if(con!==c)return;
    /* trocas fechadas que esta coleção ainda não tem */
    for(const t of tr){if(!PAR.test(t.id)||!Number.isInteger(t.n))continue;const ot=t.id.split('_').find(u=>u!==uid);
      while((S.nt.n[t.id]||0)<t.n){const k=S.nt.n[t.id]||0,f=await NUVEM.feita(t.id,k);if(con!==c)return;if(!f||(S.nt.n[t.id]||0)!==k)break;aplicaT(t.id,k,listaT(f.da?.[uid]),listaT(f.da?.[ot]),AMG.find(a=>a.id===t.id))}}
    const novos=await Promise.all(am.filter(a=>PAR.test(a.id)&&a.id.split('_').includes(uid)).map(async a=>{const ot=a.id.split('_').find(u=>u!==uid),v=AMG.find(x=>x.id===a.id),t=tr.find(x=>x.id===a.id);let p=v?.p||null;
      if(cheio||!v||t?.p?.[ot])try{p=okPerf(await NUVEM.perfil(ot))||p}catch{}
      const m=prop(t?.p?.[uid]);
      /* a minha proposta desapareceu sem troca: o outro rejeitou-a */
      if(t&&!m&&!t.p?.[ot]&&t.x===ot&&S.nt.res[a.id]&&t.n===(S.nt.n[a.id]||0))recado(`${p?.nome||'Your friend'} declined your offer. Your stickers are back in your spares.`);
      return{id:a.id,uid:ot,p,n:t?.n||0,minha:m,dela:prop(t?.p?.[ot])}}));if(con!==c)return;
    AMG=novos.sort((a,b)=>colA(b)-colA(a)||nomeA(a).localeCompare(nomeA(b)));
    const vis=lerJ('onze-vistas')||{};for(const a of AMG)if(a.minha)vis['m'+a.id]=a.n;else if(!a.dela)delete vis['m'+a.id];
    /* os repetidos da minha proposta ficam guardados até à troca ou até a retirar */
    const res={};for(const t of tr){const m=prop(t.p?.[uid]);if(m&&t.n===(S.nt.n[t.id]||0))res[t.id]=m.da}
    if(JSON.stringify(res)!==JSON.stringify(S.nt.res)){S.nt.res=res;reserva();sozinho(gravaS)}
    for(const a of AMG)if(ofertaDe(a)){const k=a.n+':'+a.dela.da+'>'+a.dela.quer;if(vis[a.id]!==k){vis[a.id]=k;if(!(vista()==='negocio'&&amAtual===a.id))recado(S.nt.res[a.id]||vis['m'+a.id]===a.n?`${nomeA(a)} made a counter-offer. See it in Swaps.`:`${nomeA(a)} sent you a trade offer. See it in Swaps.`)}}por('onze-vistas',JSON.stringify(vis));
    if(AMG.length||c.am)await publicaP();amE='ok';insignia()}
  catch(e){amE=/permission|unauth/i.test(e?.code||'')?'regras':'offline'}
  finally{amOc=false;redesenhaAm();if(vista()==='negocio'&&!document.hidden)agendaAm(15000,true)}}
function aplicaT(id,k,dei,recebi,a){for(const i of dei)poeQ(i,Math.max(colado(i)?1:0,Q(i)-1));const l=recebi.filter(i=>CROMOS.includes(TODOS[i]));for(const i of l)poeQ(i,Q(i)+1);
  S.nt.n[id]=k+1;delete S.nt.res[id];reserva();S.g.c.am++;sozinho(grava);if(esc1?.id===id)esc1=null;const quem2=a?nomeA(a):'your friend',t=`Trade complete with ${quem2}!`;
  if(!$('dlg').open&&!(J&&!J.fim)&&!abertos)abreD(`<h3 tabindex="-1" autofocus style="outline:0">${esc(t)}</h3><p>You got ${l.length===1?'this sticker':`these ${l.length} stickers`}. Glue ${l.length===1?'it':'them'} in your album.</p>${pq(l)}`);else recado(t);tudo()}
const pq=l=>`<div class="pq">${l.map(i=>`<span class="c">${cromo(TODOS[i])}</span>`).join('')}</div>`;

/* página Friends */
const semConta=t=>`<p>${t}</p><div class="acoes" style="justify-content:flex-start;margin-top:12px">${window.NUVEM?`<button type="button" class="b v" data-a="entra">Sign in with Google</button>`:'<p>Loading…</p>'}</div>`;
const AMT={offline:'No connection. This list may be out of date.',regras:'Friends isn’t switched on in Firebase yet. Publish the new rules, then reopen the app.'};
function abreNuvem(){if(!window.NUVEM&&!nuvemP&&contaE!=='offline')carregaNuvem().then(redesenhaAm)}
const linhaA=(nome,av,c,extra2,tag,at)=>`<li><${tag} ${at}>${av}<b>${esc(nome)}</b><span class="pc">${extra2}<b>${pct(c,CROMOS.length)}</b> <small>${c}/${CROMOS.length}</small></span><span class="barra"><i style="width:${c/CROMOS.length*100}%"></i></span></${tag}></li>`;
function amigos(){const o=$('amigos');if(!pronto){o.innerHTML='';return}abreNuvem();const cab='<div class="setas2"><button type="button" class="b c" data-a="prog">Back to Progress</button></div><h2>Friends</h2>';
  if(!quem){o.innerHTML=cab+(convP?'<p><b>You have an invite.</b> Sign in to accept it.</p>':'')+semConta('Sign in with your Google account to add friends, see their progress and trade stickers.');return}
  const eu=euPerfil(),meu=contaC(()=>1),l=[...AMG.map(a=>({c:colA(a),h:linhaA(nomeA(a),avA(a),colA(a),ofertaDe(a)?'<span class="selA">Offer</span> ':'','button',`type="button" data-am="${a.id}"`)})),{c:meu,h:linhaA(`${eu?.nome||'You'} (you)`,avatar(eu?eu.av:0),meu,'','div','class="eu3"')}].sort((a,b)=>b.c-a.c);
  o.innerHTML=cab+(AMT[amE]?`<p><b>${AMT[amE]}</b></p>`:'')+(convP?`<div class="convC">${convD?`<p><b>${esc(convD.nome)}</b> invited you. You’ll see each other’s progress and market, and can trade.</p><div class="acoes" style="justify-content:flex-start;margin-top:10px"><button type="button" class="b v" data-a="aceita">Connect</button><button type="button" class="b c" data-a="naoC">Not now</button></div>`:'<p>Opening your invite…</p>'}</div>`:'')
    +(AMG.length?`<p>Tap a friend to see their progress.</p><ul class="amL">${l.map(x=>x.h).join('')}</ul>`:amE?'<p>No friends yet. Send an invite to connect with someone.</p>':'<p>Loading your friends…</p>')
    +`<h3>Invite a friend</h3><p>Your friend opens the link or types the code, and you’re connected. It works for 7 days. Friends can see your name, your progress and the stickers you put on the market.</p>${convN?`<div class="convC"><p>Invite code</p><p><code>${convN}</code></p><div class="acoes" style="justify-content:flex-start;margin-top:10px"><button type="button" class="b v" data-a="envia">${navigator.share?'Share link':'Copy link'}</button><button type="button" class="b c" data-a="copiaC">Copy code</button></div></div>`:`<div class="acoes" style="justify-content:flex-start;margin-top:10px"><button type="button" class="b v" data-a="convida">Create invite</button></div>`}
    <h3>Got an invite code?</h3><div class="lin"><input id="amCod" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Invite code"><button type="button" class="b v" data-a="codigo">Connect</button></div><p id="amM" role="status">${esc(amMsg)}</p>`;
  if(convP&&!convD)abreConvite()}
const ALF='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',linkC=()=>`${location.origin}${location.pathname}?invite=${convN}`,limpaCod=t=>(/invite=([A-Za-z0-9]+)/.exec(t)?.[1]||t).toUpperCase().replace(/[^A-Z0-9]/g,'');
function largaC(m){convP='';convD=null;por('onze-convite','');amMsg=m||'';redesenhaAm()}
let abrindoC=false;
async function abreConvite(){if(abrindoC||!quem)return;abrindoC=true;const c=convP;try{const d=await NUVEM.convite(c);if(c!==convP)return;
    if(!d||d.dias>=7)largaC(d?'That invite has expired. Ask for a new one.':'That invite code doesn’t exist.');else if(d.de===quem.uid)largaC('That’s your own invite. Send it to a friend.');else if(AMG.some(a=>a.uid===d.de))largaC('You’re already connected.');else{convD={de:d.de,nome:limpaPerfil(d)?.nome||'A friend'};redesenhaAm()}}
  catch(e){const m=/permission/i.test(e?.code||'')?AMT.regras:'The invite didn’t open. Check your connection and try again.';convP='';convD=null;amMsg=m;redesenhaAm()}finally{abrindoC=false}}
async function amAcao(q,b){
  if(q==='prog')return void(location.hash='progress');if(q==='entra')return entraConta();if(q==='lista')return void(location.hash='friends');if(q==='swaps')return void(location.hash='swaps');
  if(q==='naoC')return largaC();
  if(q==='codigo'){const c=limpaCod($('amCod').value);if(c.length!==12){$('amM').textContent='Type the 12 letters and numbers of the code.';return}convP=c;convD=null;amMsg='';$('amCod').blur();return amigos()}
  if(q==='copiaC')return copiar(convN,t=>b.textContent=t==='Copied'?t:convN);
  if(q==='envia'){if(navigator.share)try{return await navigator.share({title:'Inastickers',text:`Let’s trade stickers on Inastickers! Invite code: ${convN}`,url:linkC()})}catch(e){if(e?.name==='AbortError')return}return copiar(linkC(),t=>b.textContent=t==='Copied'?t:'Copy the code instead')}
  if(q==='convida'||q==='aceita'){b.disabled=true;amMsg='';try{con.am=true;gravaCon();
      if(q==='convida'){const c=[...crypto.getRandomValues(new Uint8Array(12))].map(v=>ALF[v%32]).join('');await NUVEM.convida(c,quem.uid,euPerfil()?.nome||'A friend');convN=c}
      else{const de=convD.de;await NUVEM.liga(parDe(quem.uid,de),convP);convP='';convD=null;por('onze-convite','');amMsg='You’re connected!'}
      await publicaP().catch(()=>{});redesenhaAm();agendaAm(50,true)}
    catch(e){amMsg=/permission/i.test(e?.code||'')?(q==='aceita'?'That invite isn’t valid any more, or Friends isn’t switched on in Firebase yet.':AMT.regras):'That didn’t work. Check your connection and try again.';redesenhaAm()}}}
/* progresso de um amigo */
const oAmigo=()=>AMG.find(a=>a.id===amAtual);
function amigo(){const o=$('amigo'),a=oAmigo();if(!pronto||!a){o.innerHTML='<div class="setas2"><button type="button" class="b c" data-a="lista">All friends</button></div><p>Loading…</p>';if(amE==='ok'&&pronto)location.hash='friends';return}
  const tem=x=>a.p?.c[x.id]==='1',n=colA(a),cheiasA=a.p?EQ.filter(e=>e.cromos.every(tem)).length:0,mkA=a.p?[...a.p.m]:[],d=mkA.filter(i=>!Q(i)).length;
  o.innerHTML=`<div class="setas2"><button type="button" class="b c" data-a="lista">All friends</button></div><div class="amT">${avA(a)}<h2>${esc(nomeA(a))}</h2></div>${a.p?`<h2 class="sep">${pct(n,CROMOS.length)} complete</h2><p>${n} of ${CROMOS.length} stickers glued. ${cheiasA} of ${EQ.length} pages full.</p>
    <div class="acoes" style="justify-content:flex-start;margin-top:14px"><button type="button" class="b v" data-neg="${a.id}">${ofertaDe(a)?'See trade offer':'Trade'}</button></div><p style="margin-top:8px">${mkA.length?`${mkA.length} on their market. You’re missing ${d}.`:'Nothing on their market yet.'}</p>
    <div class="niveis">${porNivel(tem)}</div><div class="cads">${porGer(tem,'div')}</div>`:'<p>Their progress will appear once they open the app.</p>'}<div class="acoes" style="justify-content:flex-start"><button type="button" class="b c" data-tira="${a.id}">${tiraP===a.id?tiraT:'Remove friend'}</button></div>`}
let tiraP='',tiraT='';
async function tiraA(b){const a=oAmigo();if(!a)return;if(tiraP!==a.id){tiraP=a.id;tiraT='Tap again to remove';b.textContent=tiraT;return}b.disabled=true;
  try{if(a.minha||a.dela)await NUVEM.fecha(a.id,quem.uid,a.n);await NUVEM.desliga(a.id);tiraP='';AMG=AMG.filter(x=>x.id!==a.id);location.hash='friends';agendaAm(50,true)}catch{b.disabled=false;tiraT='That didn’t work. Try again';b.textContent=tiraT}}
/* cartão no topo de Progress e lista em Swaps */
function amigosP(){const o=$('amP'),n=AMG.length,of=AMG.filter(ofertaDe).length;o.innerHTML=`<span><b>Friends</b><small>${!quem?'Add friends, compare progress and trade':n?`${n===1?'1 friend':`${n} friends`}. See everyone’s progress`:'Invite someone to compare and trade'}</small></span><span class="ir avz">${of?`<span class="selA">${of===1?'1 offer':`${of} offers`}</span>`:AMG.slice(0,3).map(avA).join('')}</span>`}
/* Swaps em quatro separadores: repetidos, o meu mercado, o mercado dos amigos e propostas */
let swT='rep',mkF='falta',mkA='',mkN=60,meuN=60;
const ordC=(x,y)=>y.r-x.r||x.n-y.n,mais=(l,n,k)=>l.length>n?`<button type="button" class="b c" data-sw="${k}">Show more</button>`:'';
function negociosS(){const o=$('negS');$('repC').hidden=swT!=='rep';if(!pronto){o.innerHTML='';return}if(con?.uid)abreNuvem();const nO=ofertas();
  $('swT').innerHTML=[['rep','Spare swap'],['meu','My market'],['deles','Friends’ market'],['prop','Offers']].map(([k,t])=>`<button type="button" data-sw="${k}" aria-pressed="${swT===k}">${t}${k==='prop'&&nO?` <span class="selA">${nO}</span>`:''}</button>`).join('');
  if(swT==='rep'){o.innerHTML='';return}
  const precisa=!quem?'<p>You need friends to trade with. Sign in and invite someone.</p><div class="acoes esq"><button type="button" class="b v" data-a="lista">Add friends</button></div>':!AMG.length?`<p>${amE==='regras'?AMT.regras:amE?'Connect with a friend to start trading.':'Loading your friends…'}</p><div class="acoes esq"><button type="button" class="b v" data-a="lista">Add friends</button></div>`:'';
  if(swT==='meu'){const l=CROMOS.filter(x=>extra(x.id)).sort(ordC),mk=new Set(S.mk),n=l.filter(x=>mk.has(x.id)).length;
    o.innerHTML=`<h2>My market</h2><p>${l.length?'Tap the spares you’re willing to trade. Your friends only see these.':'You don’t have any spares yet. They appear here when a pack gives you a sticker you already own.'}</p>${l.length?`<p style="margin-top:8px"><b>${n} of ${l.length} on the market</b></p><div class="alt"><button type="button" data-sw="tudo">Add all</button>${n?'<button type="button" data-sw="nada">Remove all</button>':''}</div><div class="esL">${l.slice(0,meuN).map(x=>`<button type="button" class="k" data-mk="${x.id}" aria-pressed="${mk.has(x.id)}" aria-label="${esc(x.nome)}, ${esc(x.e.nome)}, ${NIV[x.r]}">${extra(x.id)>1?`<span class="fita">${extra(x.id)} spares</span>`:''}${cromo(x)}<small>${esc(x.e.nome)}</small></button>`).join('')}</div>${mais(l,meuN,'maisM')}`:''}${quem&&AMG.length?'':`<div class="convC">${precisa}</div>`}`;return}
  if(swT==='deles'){if(precisa){o.innerHTML='<h2>Friends’ market</h2>'+precisa;return}if(mkA&&!AMG.some(a=>a.id===mkA))mkA='';
    const l=AMG.filter(a=>!mkA||a.id===mkA).flatMap(a=>[...a.p?.m||[]].map(i=>({a,x:TODOS[i]}))).sort((p,q)=>!Q(q.x.id)-!Q(p.x.id)||ordC(p.x,q.x)),v=mkF==='falta'?l.filter(p=>!Q(p.x.id)):l;
    o.innerHTML=`<h2>Friends’ market</h2><p>Tap a sticker to offer something for it.</p><div class="mkF"><label>Friend<select id="mkA"><option value="">All friends</option>${AMG.map(a=>`<option value="${a.id}"${a.id===mkA?' selected':''}>${esc(nomeA(a))}</option>`).join('')}</select></label><div class="alt"><button type="button" data-sw="falta" aria-pressed="${mkF==='falta'}">You’re missing</button><button type="button" data-sw="todos" aria-pressed="${mkF!=='falta'}">All</button></div></div>
      ${v.length?`<div class="esL">${v.slice(0,mkN).map(({a,x})=>`<button type="button" class="k" data-quero="${x.id}" data-de="${a.id}" aria-label="${esc(x.nome)}, ${esc(x.e.nome)}, ${NIV[x.r]}, from ${esc(nomeA(a))}. ${Q(x.id)?'You have it':'You’re missing it'}"><span class="fita${Q(x.id)?' rep':''}">${Q(x.id)?'You have it':'Missing'}</span>${cromo(x)}<small>${esc(x.e.nome)}</small><small class="de">${esc(nomeA(a))}</small></button>`).join('')}</div>${mais(v,mkN,'maisD')}`:`<p>${l.length?'You already have everything on their market.':'Nothing on the market yet. Ask your friends to add some spares.'}</p>`}`;
    $('mkA').onchange=e=>{mkA=e.target.value;mkN=60;negociosS()};return}
  o.innerHTML='<h2>Offers</h2>'+(precisa||`<p>Choose a friend to see an offer or start a trade.</p><ul class="negL">${[...AMG].sort((a,b)=>ofertaDe(b)-ofertaDe(a)||!!b.minha-!!a.minha).map(a=>`<li><button type="button" data-neg="${a.id}">${avA(a)}<b>${esc(nomeA(a))}</b><span class="st">${ofertaDe(a)?'<span class="selA">Offer for you</span>':a.minha?'Waiting for an answer':'Make an offer'}</span></button></li>`).join('')}</ul>`)}
function swAcao(k){if(['rep','meu','deles','prop'].includes(k)){swT=k;return swaps()}
  if(k==='falta'||k==='todos'){mkF=k;mkN=60}else if(k==='maisM')meuN+=90;else if(k==='maisD')mkN+=90;else if(k==='tudo'||k==='nada'){S.mk=k==='tudo'?CROMOS.filter(x=>extra(x.id)).map(x=>x.id):[];grava()}negociosS()}
/* página de uma troca. esc1 = rascunho {id, da, quer, tda, tq, md, mq, ed} */
const FILT=24;
function rasc(a){if(esc1?.id!==a.id)esc1={id:a.id,da:[...(a.minha?.da||[])],quer:[...(a.minha?.quer||[])],tda:false,tq:false,md:FILT,mq:FILT,ed:!a.minha&&!a.dela,m:''};return esc1}
const contaT=(l,t)=>`${l} ${l===1?'sticker':'stickers'}`;
function negocio(){const o=$('negocio'),a=oAmigo();if(!pronto||!a){o.innerHTML='<div class="setas2"><button type="button" class="b c" data-a="swaps">Back to Swaps</button></div><p>Loading…</p>';if(amE==='ok'&&pronto)location.hash='swaps';return}
  const e=rasc(a),nm=esc(nomeA(a)),lado=(t,l)=>`<div><h4>${t}</h4>${pq(l)}</div>`;let h=`<div class="setas2"><button type="button" class="b c" data-a="swaps">Back to Swaps</button></div><div class="amT">${avA(a)}<h2>Trade with ${nm}</h2></div>${AMT[amE]?`<p><b>${AMT[amE]}</b></p>`:''}<p id="neM" role="status" style="font-weight:700">${esc(e.m)}</p>`;
  if(!a.p){o.innerHTML=h+'<p>You can trade once your friend opens the app.</p>';return}
  if(a.dela){const pode=a.dela.quer.every(i=>extMeu(a,i)>0),nv=a.dela.da.filter(i=>!Q(i)).length;
    h+=`<div class="of dela"><h3>${nm} offers ${contaT(a.dela.da.length)} for ${a.dela.quer.length} of yours</h3><div class="duas">${lado('You get',a.dela.da)}${lado('You give',a.dela.quer)}</div><p>${nv?`${nv===a.dela.da.length?(nv===1?'It’s':'All are'):`${nv} ${nv===1?'is':'are'}`} missing from your album.`:'You already have everything they offer.'}${pode?'':' You no longer have all the spares they want.'}</p>${e.ed?'':`<div class="acoes esq">${pode?'<button type="button" class="b v" data-n="aceita">Accept</button>':''}<button type="button" class="b" data-n="contra">Counter-offer</button><button type="button" class="b c" data-n="recusa">Decline</button></div>`}</div>`;if(!e.ed){o.innerHTML=h;return}}
  else if(a.minha&&!e.ed){o.innerHTML=h+`<div class="of"><h3>Your offer</h3><div class="duas">${lado('You get',a.minha.quer)}${lado('You give',a.minha.da)}</div><p>Waiting for ${nm} to answer. Your stickers are set aside until then.</p><div class="acoes esq"><button type="button" class="b" data-n="muda">Change offer</button><button type="button" class="b c" data-n="retira">Cancel offer</button></div></div>`;return}
  const falD=x=>!qA(a,x.id),falQ=x=>!Q(x.id),ordem=f=>(x,y)=>f(y)-f(x)||ordC(x,y),mk=new Set(S.mk);
  const D=CROMOS.filter(x=>e.da.includes(x.id)||extMeu(a,x.id)&&(e.tda||falD(x))).sort(ordem(falD)),G=CROMOS.filter(x=>e.quer.includes(x.id)||extA(a,x.id)&&(e.tq||falQ(x))).sort(ordem(falQ));
  const li=(l,sel,k,max,nota)=>l.length?`<div class="esL">${l.slice(0,max).map(x=>`<button type="button" class="k" data-${k}="${x.id}" aria-pressed="${sel.includes(x.id)}" aria-label="${esc(x.nome)}, ${esc(x.e.nome)}, ${NIV[x.r]}">${nota(x)?`<span class="fita">${nota(x)}</span>`:''}${cromo(x)}<small>${esc(x.e.nome)}</small></button>`).join('')}</div>${l.length>max?`<button type="button" class="b c" data-n="mais${k}">Show more</button>`:''}`:'';
  const alt=(k,v,t1,t2)=>`<div class="alt"><button type="button" data-n="${k}0" aria-pressed="${!v}">${t1}</button><button type="button" data-n="${k}1" aria-pressed="${v}">${t2}</button></div>`,nD=e.da.length,nQ=e.quer.length,bom=nD&&nD===nQ,muda=!!(a.minha||a.dela);
  h+=`<h3>You get</h3><p>From ${nm}’s market.</p>${alt('q',e.tq,'You’re missing','All')}${li(G,e.quer,'q',e.mq,x=>e.tq&&falQ(x)?'Missing':'')||`<p>${a.p.m.size?'You already have everything on their market.':`${nm} hasn’t put anything on the market yet.`}</p>`}
    <h3>You give</h3><p>From your spares. Choose the same number of stickers.</p>${alt('d',e.tda,'They’re missing','All')}${li(D,e.da,'d',e.md,x=>e.tda&&falD(x)?'Missing':'')||`<p>${e.tda?'You don’t have any spares yet.':`None of your spares are missing from ${nm}’s album.`}</p>`}
    ${!nD&&!nQ&&!muda?'':`<div class="neB"><span>${bom?`${nD} for ${nQ}`:nQ>nD?`Give ${nQ-nD} more`:nD>nQ?`Get ${nD-nQ} more`:'Choose stickers'}</span><span class="acoes">${muda?'<button type="button" class="b c" data-n="volta">Back</button>':''}<button type="button" class="b v" data-n="envia" ${bom?'':'disabled'}>${a.dela?'Send counter-offer':a.minha?'Update offer':'Send offer'}</button></span></div>`}`;
  o.innerHTML=h}
let negOc=false;
async function propoe(a,da,quer,aceita){const e=rasc(a);if(negOc)return;negOc=true;e.m='Sending…';negocio();da=ordL(da);quer=ordL(quer);let av='';const mudou='This trade just changed. Check it and try again.';
  try{for(const i of da)if(extMeu(a,i)<1){av=`You no longer have a spare ${TODOS[i].nome}.`;throw 0}
    const n=S.nt.n[a.id]||0;if(a.n!==n){av=mudou;throw 0}
    if(!aceita){const p=okPerf(await NUVEM.perfil(a.uid));if(p)a.p=p;for(const i of quer)if(!extA(a,i)){av=`${TODOS[i].nome} is no longer on ${nomeA(a)}’s market.`;throw 0}}
    const r=aceita||a.dela&&igualL(a.dela.da,quer)&&igualL(a.dela.quer,da)?(aceita=true,await NUVEM.aceita(a.id,quem.uid,n,da,quer)):await NUVEM.propoe(a.id,quem.uid,n,da,quer,a.dela);if(r.mudou){av=mudou;throw 0}
    e.ed=false;if(aceita)e.m='';else{a.minha={da,quer};a.dela=null;S.nt.res[a.id]=da;reserva();sozinho(gravaS);e.m='Offer sent.';insignia()}}
  catch(x){e.m=av||(/permission/i.test(x?.code||'')?AMT.regras:'That didn’t go through. Check your connection and try again.')}
  finally{negOc=false;negocio();agendaAm(50,true)}}
async function negAcao(q){const a=oAmigo();if(!a)return;const e=rasc(a);
  if(q==='envia')return propoe(a,e.da,e.quer);if(q==='aceita'&&a.dela)return propoe(a,a.dela.quer,a.dela.da,true);
  if(q==='muda'&&a.minha){e.ed=true;e.da=[...a.minha.da];e.quer=[...a.minha.quer];e.m=''}else if(q==='contra'&&a.dela){e.ed=true;e.da=a.dela.quer.filter(i=>extMeu(a,i)>0);e.quer=[...a.dela.da];e.m=''}else if(q==='volta')e.ed=false;
  else if(q==='d0'||q==='d1')e.tda=q==='d1';else if(q==='q0'||q==='q1')e.tq=q==='q1';else if(q==='maisd')e.md+=48;else if(q==='maisq')e.mq+=48;
  else if((q==='retira'||q==='recusa')&&!negOc){negOc=true;try{const r=await NUVEM.fecha(a.id,quem.uid,a.n);if(r.mudou)e.m='This trade just changed. Check it and try again.';else{a.dela=a.minha=null;delete S.nt.res[a.id];reserva();sozinho(gravaS);esc1=null;rasc(a).m=q==='recusa'?'Offer declined.':'Offer cancelled.';insignia()}}catch{e.m='That didn’t work. Check your connection and try again.'}finally{negOc=false;agendaAm(50,true)}}
  negocio()}
for(const i of['amigos','amigo','negocio','swaps'])$(i).addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.a)amAcao(d.a,b);else if(d.am&&i==='amigos'){amAtual=d.am;tiraP='';location.hash='friend'}else if(d.neg){amAtual=d.neg;esc1=null;location.hash='trade'}else if(d.tira)tiraA(b);else if(d.n)negAcao(d.n);else if(d.sw)swAcao(d.sw);
  else if(d.mk!=null){const k=+d.mk;S.mk=S.mk.includes(k)?S.mk.filter(x=>x!==k):[...S.mk,k];ruido(.05,1500,.2);grava();negociosS();$('negS').querySelector(`[data-mk="${k}"]`)?.focus({preventScroll:true})}
  else if(d.quero!=null){const a=AMG.find(x=>x.id===d.de);amAtual=d.de;esc1=null;if(a&&!a.minha&&!a.dela){const e=rasc(a);e.quer=[+d.quero];e.tq=!!Q(+d.quero)}location.hash='trade'}
  else if(i==='negocio'&&(d.d||d.q)){const e=esc1,l=d.d?e.da:e.quer,k=+(d.d||d.q),j=l.indexOf(k);if(j>=0)l.splice(j,1);else if(l.length<MAXT)l.push(k);else{e.m=`You can choose up to ${MAXT} on each side.`;return negocio()}e.m='';const f=d.d?`[data-d="${k}"]`:`[data-q="${k}"]`;negocio();$('negocio').querySelector(f)?.focus({preventScroll:true})}});
/* convite recebido por link */
{const c=new URLSearchParams(location.search).get('invite');if(c){const k=limpaCod(c);if(k.length===12){convP=k;por('onze-convite',k)}try{history.replaceState(null,'',location.pathname+(k.length===12?'#friends':location.hash))}catch{}}}

/* ---------- som ---------- */
let ac;function ruido(d,f,v){if(mudo)return;try{ac??=new AudioContext();const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();l.type='bandpass';l.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(l).connect(g).connect(ac.destination);s.start()}catch{}}


/* ---------- cores guardadas de cada equipa: S.eqp[equipa]=[cor 1, cor 2, padrão] (já não se editam) ---------- */
for(const e of EQ){e.cor0=e.cor;e.pad0=e.pad}
const okCor=v=>Array.isArray(v)&&/^#[0-9a-f]{6}$/i.test(v[0])&&/^#[0-9a-f]{6}$/i.test(v[1])&&[0,1,2,3,4,5,6].includes(v[2]);
function veste(){for(const e of EQ){const v=S?.eqp?.[e.k];if(okCor(v)){e.cor=[v[0],v[1]];e.pad=v[2]}else{e.cor=e.cor0;e.pad=e.pad0}}}

/* ---------- packs ---------- */
function sorteia(g){const livres=CROMOS.filter(x=>g==null||x.e.g===g),out=[];while(out.length<LOTE){let r=Math.random()*livres.reduce((s,x)=>s+PESO[x.r],0),k=0;while(k<livres.length-1&&(r-=PESO[livres[k].r])>0)k++;out.push(...livres.splice(k,1))}return out}
/* pr: pack de prémio; ge: geração escolhida */
let ultPr=null;
/* o que o botão 'Open another' abre: continua nos packs de prémio se o último era um deles (primeiro os iguais); senão, os do dia e depois os de prémio */
const seguinte=()=>{const l=S.g.pr,igual=ultPr&&l.find(p=>p.t===ultPr.t&&p.g===ultPr.g);return ultPr&&l.length?igual||l[0]:S.saq?'dia':l[0]||null};
function abre(pr,ge){pr=okPr(pr)?pr:null;const ip=pr?S?.g.pr.indexOf(pr):-1;if(!pronto||abertos||(pr?ip<0:S.saq<1))return;abertos=sorteia(pr?.t==='g'?pr.g:pr?.t==='e'?ge:null).map(x=>({x,novo:Q(x.id)===0,v:false}));
  for(const{x}of abertos)poeQ(x.id,Q(x.id)+1);ultPr=pr;if(pr)S.g.pr.splice(ip,1);else S.saq--;S.abertas++;if(abertos.filter(a=>a.x.r===3).length>1)S.g.c.l2++;
  if(contaSerie(S.g.d)&&S.g.d.n%7===0){S.g.pr.push({t:'e'});recado('7 days in a row! You won a pack from a generation of your choice.')}
  grava();$('bonus').hidden=true;viradas=0;ruido(.45,2600,.5);$('pack').classList.add('r');$('pack').disabled=true;$('toque').hidden=true;
  setTimeout(packs,matchMedia('(prefers-reduced-motion:reduce)').matches?0:850)}
function vira(k){const a=abertos[k];if(a.v)return detalhe(a.x.id);a.v=true;viradas++;ruido(.08,1800,.35);const b=$('leque').children[k];b.innerHTML=carta(a);b.querySelector('.cromo').classList.add('vira');rodape()}
const carta=a=>a.v?`<span class="fita ${a.novo?'':'rep'}">${a.novo?'New '+NIV[a.x.r].toLowerCase():'Duplicate'}</span>${cromo(a.x)}${legenda(a.x)}`:verso;
function rodape(){const fim=viradas===LOTE,n=abertos.filter(a=>a.novo).length;$('virar').hidden=fim;$('seguir').hidden=$('outra').hidden=!fim;const px=seguinte();$('outra').disabled=!px;
  $('pT').textContent=fim?(n===0?'All duplicates':n===1?'1 new sticker':n+' new stickers'):'Turn them over';$('pS').textContent=!fim?'':px?`Packs left: ${S.saq+S.g.pr.length}. Next: ${px==='dia'?'daily pack':px.t==='e'?'generation of your choice':nomePr(px)}`:'No packs left'}
function packs(){const p=$('pack'),ok=pronto;premios();p.classList.remove('r');p.hidden=!!abertos;$('toque').hidden=true;$('leque').hidden=$('pA').hidden=!abertos;
  if(abertos){$('leque').innerHTML=abertos.map((a,k)=>`<button class="carta" data-k="${k}" style="animation-delay:${k*70}ms" aria-label="Sticker ${k+1}">${carta(a)}</button>`).join('');rodape();return}
  $('toque').hidden=!!abertos||!ok||!S.saq;p.innerHTML=pack();p.disabled=!ok||!S.saq;
  $('pT').textContent=!pronto?'Getting your packs ready':S.saq?(S.saq===1?'You have 1 pack':`You have ${S.saq} packs`):`${POR_DIA} more tomorrow`;
  $('pS').textContent=!pronto?'':S.saq?'':'New packs arrive at midnight. You can save up to three days’ worth.'}

/* ---------- album ---------- */
const nEq=e=>S?e.cromos.filter(x=>colado(x.id)).length:0,pend=e=>S?e.cromos.filter(x=>Q(x.id)&&!colado(x.id)).length:0;
function lugar(x){if(S&&colado(x.id))return `<button class="lugar" data-i="${x.id}" aria-label="${x.n}, ${esc(x.nome)}, glued">${cromo(x)}</button>`;
  const tem=S&&Q(x.id);return `<button class="lugar vz ${tem?'tem':''}" data-i="${x.id}" aria-label="${tem?'Glue ':''}${x.n}, ${esc(x.nome)}${tem?'':', missing'}">${tem?'<span class="mais" aria-hidden="true">+</span>':`<span class="num">${x.n}</span>`}<span>${esc(x.nome)}</span></button>`}
/* onze inicial real (ONZES, em taticas.js), cada jogador no seu lugar */
function real(e){const o=ONZES[e.k];if(!o)return null;const linhas=o.split('/').map(s=>({larga:s[0]==='*',l:s.replace('*','').split('|').map(n=>e.cromos.find(x=>x.t==='j'&&x.nome===n))})),onze=linhas.flatMap(x=>x.l);
  return onze.length===11&&onze.every(Boolean)&&new Set(onze).size===11?{linhas,onze}:null}
/* sem onze definido: os primeiros de cada posição; se faltar alguém, entra um da posição vizinha */
function escala(e){const r=real(e);if(r)return r;const jg=e.cromos.filter(x=>x.t==='j').sort((a,b)=>a.id-b.id),[des,lin,xy]=FORMACOES[TATICAS[e.k]]||['4-4-2'],n=des.split('-').map(Number),livre=new Set(jg),
    quer={GK:1,DF:n[0],MF:n.slice(1,-1).reduce((a,b)=>a+b,0),FW:n.at(-1)},on={},melhor=ps=>[...livre].filter(x=>ps.includes(x.pos)).sort((a,b)=>a.id-b.id)[0],
    poe=(p,ps)=>{while(on[p].length<quer[p]){const x=melhor(ps);if(!x)break;livre.delete(x);on[p].push(x)}};
  for(const p in quer){on[p]=[];poe(p,[p])}
  for(const[p,viz]of[['DF','MF'],['FW','MF'],['MF',['DF','FW']]]){poe(p,viz);poe(p,['DF','MF','FW'])}
  const linhas=[];let s=0;
  for(const p in quer){const l=on[p].sort((a,b)=>a.id-b.id).map(x=>({x,xy:xy?.[s++]}));let ks;
    if(xy&&p==='MF'){l.sort((a,b)=>b.xy[1]-a.xy[1]);ks=lin.split('-').slice(1,-1).map(Number)}else ks=!xy&&p==='MF'&&n.length>3?n.slice(1,-1):[l.length];
    /* 4 por linha no máximo, equilibradas */
    ks=ks.flatMap(k=>{const q=Math.ceil(k/4),o=[];for(let i=0,r=k;i<q;i++){const c=Math.ceil(r/(q-i));o.push(c);r-=c}return o});let a=0;
    for(const k of ks){const f=l.slice(a,a+=k);if(xy)f.sort((a,b)=>a.xy[0]-b.xy[0]);if(f.length)linhas.push({l:f.map(y=>y.x),larga:!!xy&&f.length===2&&f[1].xy[0]-f[0].xy[0]>40})}}
  return{linhas,onze:Object.values(on).flat()}}
function onze(e){return escala(e).onze}
/* o nome encolhe até a palavra mais comprida caber ao lado do emblema */
function ajusta(){const n=$('eqN');n.style.fontSize='';let t=parseFloat(getComputedStyle(n).fontSize);while(n.scrollWidth>n.clientWidth&&t>18)n.style.fontSize=(t-=1)+'px'}
/* cenário da página: desenho, clima e cores da equipa (temas.js); só no álbum */
let temaK='';
function tema(){const e=EQ[eq],t=vista()==='album'&&typeof TEMAS!=='undefined'&&TEMAS.de(GERACOES[e.g].nome,eq-EQ.findIndex(x=>x.g===e.g),e.k),b=document.body;b.classList.toggle('comTema',!!t);if(!t||temaK===e.k)return;temaK=e.k;
  $('cenaT').innerHTML=t.svg;$('clima').innerHTML=t.clima;for(const v in t.vars)b.style.setProperty(v,t.vars[v])}
function pagina(){tema();const e=EQ[eq],jg=e.cromos.filter(x=>x.t==='j');
  $('eqE').innerHTML=brasao(e);$('eqN').textContent=e.nome;ajusta();$('eqP').textContent=`${ger(GERACOES[e.g])}. ${nEq(e)} of ${e.cromos.length} glued`;$('eqB').style.width=nEq(e)/e.cromos.length*100+'%';$('extras').innerHTML=e.cromos.filter(x=>x.t!=='j').map(lugar).join('');
  const{linhas,onze:on}=escala(e);$('banco').innerHTML=jg.filter(x=>!on.includes(x)).map(lugar).join('');$('bancoC').hidden=jg.length===on.length;
  $('linhas').innerHTML=linhas.map(({l,larga})=>`<div class="linha${larga?' larga':''}${l.length>4?' cheia':''}">${l.map(lugar).join('')}</div>`).join('');$('gersel').value=e.g;
  $('lista').innerHTML=EQ.map((t,k)=>t.g!==e.g?'':`<button data-e="${k}" ${k===eq?'aria-current="true"':''}>${esc(t.nome)} <b>${nEq(t)}/${t.cromos.length}</b>${pend(t)?`<span class="p">+${pend(t)}</span>`:''}</button>`).join('')}
function cola(i){if(!pronto||!Q(i)||colado(i))return;S.c=mete(S.c,i,'1');grava();ruido(.12,500,.8);tudo();$('folha').querySelector(`[data-i="${i}"]`)?.firstElementChild.classList.add('vira');
  cheia(TODOS[i].e)}
/* ---------- índice do álbum: gerações fechadas; cada uma abre nas equipas, com os cromos prontos a colar ---------- */
/* só uma geração aberta de cada vez (null: todas fechadas) */
let gerAb=null;
function indice(){const ok=pronto,tot=ok?EQ.reduce((t,e)=>t+pend(e),0):0;$('indS').textContent=!ok?'':tot?`${tot===1?'1 sticker':`${tot} stickers`} to glue. Open a generation and tap a sticker to glue it.`:'Nothing to glue right now. Open a pack to get more stickers.';
  $('gers').innerHTML=!ok?'':GERACOES.map((g,k)=>{const l=EQ.filter(e=>e.g===k),p=l.reduce((t,e)=>t+pend(e),0),n=l.reduce((t,e)=>t+nEq(e),0),m=l.reduce((t,e)=>t+e.cromos.length,0),ab=gerAb===k,com=l.filter(pend),sem=l.filter(e=>!pend(e));
    return `<div class="gerc${ab?' ab':''}"><button type="button" class="gerb" data-g="${k}" aria-expanded="${ab}"><span class="gn">${esc(ger(g))}</span><span class="gp${p?'':' zero'}">${p?`${p} to glue`:'None to glue'}</span><span class="barra"><i style="width:${n/m*100}%"></i></span><small>${n} of ${m} glued</small></button>${!ab?'':`<div class="gerl">${com.map(e=>{const q=e.cromos.filter(x=>Q(x.id)&&!colado(x.id)),i=EQ.indexOf(e);return `<div class="gere"><div class="gert"><button type="button" class="geq" data-e="${i}"><span class="gbr">${brasao(e)}</span><span><b>${esc(e.nome)}</b><small>${nEq(e)} of ${e.cromos.length} glued</small></span></button>${q.length>1?`<button type="button" class="b v" data-tudo="${i}">Glue all ${q.length}</button>`:''}</div><div class="gerq">${q.map(x=>`<button type="button" data-i="${x.id}" aria-label="Glue ${esc(x.nome)}, ${esc(e.nome)}">${cromo(x)}</button>`).join('')}</div></div>`}).join('')}${sem.length?`<h3>${com.length?'Other teams':'Teams'}</h3><div class="eqs">${sem.map(e=>`<button type="button" data-e="${EQ.indexOf(e)}">${esc(e.nome)} <b>${nEq(e)}/${e.cromos.length}</b></button>`).join('')}</div>`:''}</div>`}</div>`}).join('')+entradaS()}
/* cola de uma vez todos os cromos prontos de uma equipa */
function colaEq(e){const l=e.cromos.filter(x=>Q(x.id)&&!colado(x.id));if(!pronto||!l.length)return;for(const x of l)S.c=mete(S.c,x.id,'1');grava();ruido(.12,500,.8);tudo();cheia(e)}
const cheia=e=>{if(nEq(e)===e.cromos.length)abreD(`<div class="bras">${brasao(e)}</div><h3>Page complete</h3><p>Every ${esc(e.nome)} sticker is in.</p>`)};
const abreD=h=>{$('dlgC').innerHTML=h+'<div class="acoes"><button class="b c" data-f>Close</button></div>';if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0};
/* opções de troca: mesmo cromo repetido, mesma equipa, exatamente N raridades acima, ainda em falta */
/* nas trocas de repetidos, emblemas e equipamentos são Gold, mas ao entregá-los só valem como Silver (ao receber contam como Gold) */
const rT=x=>x.t==='j'?x.r:1;
const opcoes=i=>{const e=TODOS[i].e.cromos,b=rT(TODOS[i]);return TROCAS.map(([n,s])=>({n,r:b+s,ok:extra(i)>=n,l:e.filter(x=>x.r===b+s&&!Q(x.id))})).filter(o=>e.some(x=>x.r===o.r))};
const selo=r=>`<span class="niv niv${r}">${NIV[r]}</span>`;
/* Superstars por ganhar que ainda precisam de repetidos deste cromo */
const paraSup=i=>SUPS.filter(x=>!colado(x.id)&&x.base.some(b=>b.id===i));
function detalhe(i,trocar){if(i<0)return detSup(-i);const x=TODOS[i],q=pronto?Q(i):0,d=extra(i);
  let h=(q||MINHA.has(i)?cromo(x):`<div class="lugar vz"><span class="num">${x.n}</span><span>${esc(x.nome)}</span></div>`)+`<h3>${esc(x.nome)}</h3><p>${selo(x.r)}</p><p>Number ${x.n}, ${esc(x.e.nome)}, ${esc(ger(GERACOES[x.e.g]))}. ${x.t==='j'?`${POS[x.pos]}. `:''}${q?(d?`You have ${d} ${d===1?'spare':'spares'}.`:'No spares.')+(RSV.get(i)?` ${RSV.get(i)} set aside for a trade.`:''):'Missing.'}</p>`;
  h+=paraSup(i).map(s=>`<p class="pSup">Superstar ${esc(s.todo)} needs ${s.quer} spares of this sticker. You have ${Math.min(d,s.quer)} of ${s.quer}.</p>`).join('');
  if(d){const o=opcoes(i);if(x.t!=='j')h+=`<p>When you hand it in, it’s only worth a silver.</p>`;h+=o.length?o.map(o=>`<h4>Spare swap: ${o.n} for ${selo(o.r)}</h4>`+(!o.ok?`<p>You need ${o.n-d} more.</p>`:o.l.length?`<div class="ops">${o.l.map(y=>`<button data-t="${i},${y.id},${o.n}">${esc(y.nome)}</button>`).join('')}</div>`:'<p>You’re not missing any of this rarity in this team.</p>')).join(''):'<p>This is the top rarity in this team, so spares can only be traded with friends.</p>';
    h+=`<h4>Friends</h4><p>${S.mk.includes(i)?'It’s on your market, so your friends can ask for it.':'Put it on your market so your friends can ask for it.'}</p><div class="ops"><button data-am>Open my market</button></div>`}
  h+=`<h4>Picture</h4><div class="ops"><button data-im="${i}">${MINHA.has(i)?'Change picture':'Use my own picture'}</button>${MINHA.has(i)?`<button data-ix="${i}">${BASE.has(i)?'Back to the album picture':'Back to the drawing'}</button>`:''}</div>`;
  abreD(h)}
function troca(i,j,n){const o=opcoes(i).find(o=>o.n===n);if(!pronto||!o?.ok||!o.l.some(x=>x.id===j))return;poeQ(i,Q(i)-n);poeQ(j,1);S.g.c.tr++;if(TODOS[i].r===0&&TODOS[j].r===3)S.g.c.t7++;grava();$('dlg').close();vaiPara(j)}

const copiar=async(t,ok)=>{try{await navigator.clipboard.writeText(t);ok('Copied')}catch{ok('Select the text and copy it')}};
/* estado de um repetido: d cópias a mais, raridade r -> próxima troca */
const estado=(r,d,ha=()=>true)=>{const p=TROCAS.filter(([,u])=>r+u<=3);if(!p.length)return'<span class="est">Top rarity: trade it with a friend</span>';const q=p.filter(([,u])=>ha(r+u));if(!q.length)return'<span class="est">No spare swap left in this team</span>';
  const ja=q.filter(([n])=>d>=n).at(-1),px=q.find(([n])=>d<n);return(ja?`<span class="est sim">Spare swap for ${NIV[r+ja[1]]}</span>`:'')+(px?`<span class="mb"><i style="width:${d/px[0]*100}%"></i></span><span class="est">${d} of ${px[0]} for ${NIV[r+px[1]]}</span>`:'')};
const falta=x=>r=>x.e.cromos.some(y=>y.r===r&&!Q(y.id));
const ficha2=(x,d,ha)=>`<span class="fita">${d} spare${d===1?'':'s'}</span>${cromo(x)}${legenda(x)}${estado(rT(x),d,ha)}`;
/* exemplo refeito a cada visita: usa uma equipa com imagens nas quatro raridades assim que elas existam */
function exemplo(){const l=EQ.map(e=>[0,1,2,3].map(r=>{const c=e.cromos.filter(x=>x.t==='j'&&x.r===r);return c.find(x=>IMG.has(x.id))||c[0]})).filter(l=>l.every(Boolean)),
    um=r=>{const c=CROMOS.filter(x=>x.t==='j'&&x.r===r);return c.find(x=>IMG.has(x.id))||c[0]},EX=l.find(l=>l.every(x=>IMG.has(x.id)))||(IMG.size?[0,1,2,3].map(um):l[0]||[0,1,2,3].map(um));
  $('exL').innerHTML=[[EX[0],1],[EX[0],3],[EX[1],4],[EX[2],3],[EX[3],1]].map(([x,d])=>`<div>${ficha2(x,d)}</div>`).join('');
  $('regra').innerHTML=TROCAS.map(([n,u])=>`<div class="reg"><p>${n} spares: ${u} ${u===1?'rarity':'rarities'} up</p><div class="cx"><span class="fita">${n} spares</span><div class="pilha2">${cromo(EX[0])}</div>${selo(0)}</div><span class="seta-g" aria-hidden="true">→</span><div class="cx">${cromo(EX[u])}<span style="display:block;height:10px"></span>${selo(u)}</div></div>`).join('')}
function swaps(){exemplo();negociosS();gerS();const l=pronto?CROMOS.filter(x=>extra(x.id)).sort((a,b)=>extra(b.id)-extra(a.id)||a.n-b.n):[],n=l.reduce((s,x)=>s+extra(x.id),0),t=l.filter(x=>opcoes(x.id).some(o=>o.ok&&o.l.length)).length;$('repT').textContent=n===1?'1 spare':`${n} spares`;
  $('repS').textContent=n?`${t} ready for a spare swap. Tap a sticker to choose what you get.`:'You don’t have any spares yet. They appear here when a pack gives you a sticker you already own.';$('exC').hidden=n>0;
  $('repL').innerHTML=l.slice(0,300).map(x=>`<button data-i="${x.id}" aria-label="${esc(x.nome)}, ${extra(x.id)} spare">${ficha2(x,extra(x.id),falta(x))}</button>`).join('');}
/* ---------- troca por geração, por pontos: entregam-se repetidos de uma geração e recebe-se um repetido à escolha, da mesma geração, de um cromo que já se tenha ---------- */
const PTS=[1,3,5,20],CUSTO=[3,10,20,50],pl=(n,s)=>`${n} ${s}${n===1?'':'s'}`,repG=g=>CROMOS.filter(x=>x.e.g===g&&extra(x.id)),pontosG=(g,sem)=>repG(g).reduce((t,x)=>t+(x.id===sem?0:extra(x.id)*PTS[rT(x)]),0);
const regraP=l=>NIV.map((n,r)=>`${n} ${l[r]}`).join(', ');
function gerS(){$('gerS').innerHTML=!pronto?'':`<h2 class="sep">Generation swap</h2><p>Turn spares into points and choose an extra copy of a sticker you already have from the same generation.</p><dl class="gsR"><dt>Spares are worth</dt><dd>${regraP(PTS)}</dd><dt>Stickers cost</dt><dd>${regraP(CUSTO)}</dd></dl><p class="gsE">Spare crests and kits are only worth a silver.</p><div class="gsL">${GERACOES.map((g,k)=>{const n=pontosG(k),r=Math.min(CUSTO.filter(c=>n>=c).length-1,Math.max(...CROMOS.filter(x=>x.e.g===k).map(x=>x.r)));return `<button type="button" data-gs="${k}" ${r<0?'disabled':''}><b>${esc(ger(g))}</b><small>${pl(n,'point')}</small><small>${r<0?n?`You need ${CUSTO[0]}`:'No spares':`Enough for ${NIV[r].toLowerCase()}`}</small></button>`}).join('')}</div>`}
/* sugestão: evita os repetidos que fazem falta a um Superstar, depois desperdiça o mínimo de pontos e, por fim, prefere os mais comuns e mais repetidos */
function sugere(g,alvo){const c=CUSTO[TODOS[alvo].r],lim=c+19,l=[];for(const x of repG(g)){if(x.id===alvo)continue;const d=extra(x.id),q=Math.max(0,...paraSup(x.id).map(s=>s.quer));for(let k=0;k<Math.min(d,lim);k++)l.push({x,v:PTS[rT(x)],p:(d-k<=q?1e5:0)+rT(x)*.5+(rT(x)?.1:0)-Math.min(d-k,9)*.01})}
  const m=Array(lim+1).fill(1e12),de=l.map(()=>new Uint8Array(lim+1));m[0]=0;l.forEach((o,i)=>{for(let t=lim;t>=o.v;t--)if(m[t-o.v]+o.p<m[t]-1e-9&&m[t-o.v]<1e12){m[t]=m[t-o.v]+o.p;de[i][t]=1}});
  let b=-1,mb=1e12;for(let t=c;t<=lim;t++)if(m[t]+(t-c)*100<mb){mb=m[t]+(t-c)*100;b=t}
  const r=new Map();if(b<0)return r;for(let i=l.length-1,t=b;i>=0;i--)if(de[i][t]){r.set(l[i].x.id,(r.get(l[i].x.id)||0)+1);t-=l[i].v}return r}
function trocaG(g){if(!pronto||pontosG(g)<CUSTO[0])return;let da=new Map(),quer=null,q='',max=60;const nmG=esc(ger(GERACOES[g]));
  const tag=x=>paraSup(x.id).length?'<span class="tS">For a Superstar</span>':'',total=()=>[...da].reduce((t,[i,k])=>t+PTS[rT(TODOS[i])]*k,0),falta=x=>paraSup(x.id).some(s=>extra(x.id)<s.quer),da1=x=>pontosG(g,x.id)>=CUSTO[x.r];
  const escolhe=()=>{abreD(`<h3 tabindex="-1" autofocus style="outline:0">Choose your sticker</h3><p>${nmG}. You have ${pl(pontosG(g),'point')}. Stickers a Superstar still needs come first.</p><div class="filtros" style="grid-template-columns:1fr"><label>Name<input id="gsQ" type="search" autocomplete="off" placeholder="Player or team" value="${esc(q)}"></label></div><p id="gsN" role="status"></p><div class="gsG" id="gsG"></div>`);
    const tenho=CROMOS.filter(x=>x.e.g===g&&colado(x.id)).map(x=>({x,f:falta(x),p:da1(x)})).sort((a,b)=>b.p-a.p||b.f-a.f||b.x.r-a.x.r||a.x.n-b.x.n);
    const v=()=>{const s=semAc(q),l=tenho.filter(({x})=>!s||semAc(x.nome).includes(s)||semAc(x.e.nome).includes(s));$('gsN').textContent=l.length?'':tenho.length?'No glued sticker matches.':'Glue a sticker from this generation first.';
      $('gsG').innerHTML=l.slice(0,max).map(({x,p})=>`<button type="button" data-q="${x.id}" ${p?'':'disabled'}>${cromo(x)}<small>${esc(x.e.nome)}</small><span class="pt">${pl(CUSTO[x.r],'point')}</span><small>${pl(extra(x.id),'spare')}</small>${tag(x)}</button>`).join('')+(l.length>max?'<button type="button" class="b c" data-mais>Show more</button>':'')};v();
    $('gsQ').oninput=e=>{q=e.target.value;max=60;v()};
    $('gsG').onclick=e=>{e.stopPropagation();if(e.target.closest('[data-mais]')){max+=60;return v()}const b=e.target.closest('[data-q]');if(b){quer=+b.dataset.q;da=sugere(g,quer);entrega()}}};
  const entrega=()=>{let certo=false;const y=TODOS[quer],c=CUSTO[y.r],l=repG(g).filter(x=>x.id!==quer).sort((a,b)=>(da.has(b.id)?1:0)-(da.has(a.id)?1:0)||rT(a)-rT(b)||extra(b.id)-extra(a.id)||a.n-b.n);
    abreD(`<div class="spH">${cromo(y)}<div><h3 tabindex="-1" autofocus style="outline:0">${esc(y.nome)}</h3><p>${esc(y.e.nome)}</p><p>Costs <b>${pl(c,'point')}</b></p></div></div><p style="margin-top:12px">We picked spares you’re least likely to need. Use − and + to change them.</p><div class="gsG" id="gsG">${l.map(x=>`<div data-x="${x.id}">${cromo(x)}<small>${esc(x.e.nome)}</small><span class="pt">${pl(PTS[rT(x)],'point')}</span>${tag(x)}<div class="mm"><button type="button" data-d="-1" aria-label="One fewer ${esc(x.nome)}">−</button><b></b><button type="button" data-d="1" aria-label="One more ${esc(x.nome)}">+</button></div></div>`).join('')}</div><div class="gsB"><p id="gsN" role="status"></p><button type="button" class="b c" id="gsA">Back</button><button type="button" class="b v" id="gsV"></button></div>`);
    const v=()=>{const t=total();$('gsN').textContent=`${t} of ${pl(c,'point')} chosen${t>c?`. You lose the extra ${t-c}`:''}`;$('gsV').disabled=t<c;$('gsV').textContent=certo?'Confirm swap':'Swap';for(const o of $('gsG').children){const i=+o.dataset.x,k=da.get(i)||0,[a,b]=o.querySelectorAll('.mm button');o.classList.toggle('on',k>0);o.querySelector('.mm b').textContent=`${k}/${extra(i)}`;a.disabled=!k;b.disabled=k>=extra(i)||t>=c}};v();
    $('gsG').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;e.stopPropagation();const i=+b.closest('[data-x]').dataset.x,d=+b.dataset.d,k=(da.get(i)||0)+d;if(k<0||k>extra(i)||d>0&&total()>=c)return;k?da.set(i,k):da.delete(i);certo=false;v()};
    $('gsA').onclick=e=>{e.stopPropagation();escolhe()};
    $('gsV').onclick=e=>{e.stopPropagation();if(total()<c)return;if(!certo){certo=true;return v()}
      if(!colado(quer)||y.e.g!==g||[...da].some(([i,k])=>i===quer||k<1||k>extra(i)||TODOS[i].e.g!==g))return $('dlg').close();
      for(const[i,k]of da)poeQ(i,Q(i)-k);poeQ(quer,Q(quer)+1);S.g.c.tr++;grava();tudo();ruido(.12,500,.8);abreD(`${cromo(y)}<h3>One more ${esc(y.nome)}</h3><p>${esc(y.e.nome)}, ${nmG}. You now have ${pl(extra(quer),'spare')}.</p>`)}};
  escolhe()}
$('gerS').onclick=e=>{const b=e.target.closest('[data-gs]');if(b)trocaG(+b.dataset.gs)};

/* ---------- página dos Superstars ---------- */
let spg=0;
/* condições: repetidos de cada cromo (entregam-se), vitórias com o jogador e outros Superstars */
function condS(x){const r=x.base.map(b=>({b,n:Math.min(extra(b.id),x.quer)})),v=Math.min(S?.sv?.[x.s]||0,x.vit),o=x.outros.map(n=>SUP.get(n));
  const ou=[...new Set(x.base.map(b=>b.nome))].filter(y=>y!==x.nome);
  const c=[{t:`${x.quer} spares of ${x.base.length>1?`each ${x.nome} sticker`:`the ${x.nome} sticker`}${ou.length?`, also known as ${ou.join(' and ')}`:''}`,n:r.reduce((t,q)=>t+q.n,0),de:x.base.length*x.quer,r}];if(x.vit)c.push({t:`Win with ${x.base.length>1?`any ${x.nome} sticker`:x.nome} on ${x.vit} different days`,n:v,de:x.vit,nota:v>=x.vit?'':S?.sd?.[x.s]===hoje()?'Today’s win is in. The next one counts tomorrow.':'One win a day counts.'});if(o.length)c.push({t:`Superstars: ${o.map(y=>y.todo).join(', ')}`,n:o.filter(y=>colado(y.id)).length,de:o.length});return c}
const podeS=x=>pronto&&!colado(x.id)&&condS(x).every(c=>c.n>=c.de),prontoS=()=>pronto?SUPS.filter(podeS):[];
const raioS='<svg viewBox="150 46 212 420" aria-hidden="true"><path d="M260 48H360L282 215H354L163 464L225 262H152Z" fill="#ffc93c"/><path d="M260 48H284L185 262H152Z" fill="#ffe48a"/></svg>';
function entradaS(){const n=S.sp.length,p=prontoS().length;return `<div class="gerc gsup"><button type="button" class="gerb" data-sup><span class="gn">${raioS}Superstars</span><span class="gp${p?'':' zero'}">${p?`${p} ready`:'None ready'}</span><span class="barra"><i style="width:${n/SUPS.length*100}%"></i></span><small>${n} of ${SUPS.length}. They don’t come in packs</small></button></div>`}
const silh='<svg viewBox="40 60 220 250" aria-hidden="true"><path d="M150 78c38 0 62 28 62 66s-24 72-62 72-62-34-62-72 24-66 62-66ZM50 312c2-52 42-74 100-74s98 22 100 74Z" fill="currentColor"/></svg>';
function lugarS(x){if(colado(x.id))return `<button type="button" class="lugar" data-s="${x.s}" aria-label="Superstar ${esc(x.todo)}">${cromo(x)}</button>`;const c=condS(x),ok=podeS(x),f=c.reduce((t,q)=>t+q.n/q.de,0)/c.length;
  return `<button type="button" class="lugar vz spV${ok?' tem':''}" data-s="${x.s}" aria-label="Superstar ${esc(x.todo)}, ${ok?'ready to swap':`${Math.floor(f*100)}% of the conditions met`}">${ok?'<span class="mais" aria-hidden="true">+</span>':silh}<b>${esc(x.nome)}</b>${ok?'<small>Ready</small>':`<span class="barra"><i style="width:${f*100}%"></i></span>`}</button>`}
function superP(){const n=S?.sp?.length||0,np=Math.ceil(SUPS.length/SPAG);$('spN').textContent=pronto?`${n} of ${SUPS.length}`:'';$('spB').style.width=n/SUPS.length*100+'%';$('spG').innerHTML=pronto?SUPS.slice(spg*SPAG,(spg+1)*SPAG).map(lugarS).join(''):'';$('spQ').textContent=`Page ${spg+1} of ${np}`}
function detSup(n){const x=SUP.get(n);if(!x||!pronto)return;const nm=esc(x.todo),im=`<h4>Picture</h4><div class="ops"><button data-im="${x.id}">${MINHA.has(x.id)?'Change picture':'Use my own picture'}</button>${MINHA.has(x.id)?`<button data-ix="${x.id}">${BASE.has(x.id)?'Back to the album picture':'Back to the drawing'}</button>`:''}</div>`;
  if(colado(x.id))return abreD(`${cromo(x)}<h3>${nm}</h3><p><span class="niv nivS">Superstar</span></p><p>${POS[x.pos]}. You can use this sticker in My Team, where it’s one of the strongest players.</p>${im}`);
  const c=condS(x),ok=podeS(x),tot=x.base.length*x.quer,f=c.filter(q=>q.n>=q.de).length;
  abreD(`<div class="spH${ok?'':' esc3'}">${cromo(x)}<div><h3 tabindex="-1" autofocus style="outline:0">${nm}</h3><p><span class="niv nivS">Superstar</span></p><p>${POS[x.pos]}. ${ok?'Everything is ready.':`${f} of ${c.length} ${c.length===1?'condition':'conditions'} met.`}</p></div></div><ul class="spC">${c.map(q=>`<li class="${q.n>=q.de?'ok':''}"><div><b>${esc(q.t)}</b><span>${q.n>=q.de?'Done':`${q.n} of ${q.de}`}</span></div><span class="barra"><i style="width:${q.n/q.de*100}%"></i></span>${q.r?`<div class="spB">${q.r.map(({b,n})=>`<button type="button" data-cr="${b.id}" class="${n>=x.quer?'ok':''}" aria-label="${esc(b.nome)}, ${esc(b.e.nome)}, ${n} of ${x.quer} spares">${Q(b.id)?cromo(b):`<span class="cromo vaz">${silh}<em>${esc(b.nome)}</em></span>`}<small>${esc(b.e.nome)}</small><b>${n}/${x.quer}</b></button>`).join('')}</div>`:''}${q.nota?`<small class="spO">${q.nota}</small>`:''}</li>`).join('')}</ul><button type="button" class="b v spF" id="spF" ${ok?'':'disabled'}>${ok?'Make the Superstar swap':'Not ready yet'}</button><p class="nota">You hand in ${tot} spares. Your glued stickers stay in the album.</p>`);
  for(const b of $('dlgC').querySelectorAll('[data-cr]'))b.onclick=e=>{e.stopPropagation();detalhe(+b.dataset.cr)};
  let certo=false;$('spF').onclick=e=>{e.stopPropagation();if(!podeS(x))return;if(!certo){certo=true;$('spF').textContent=`Confirm: hand in ${tot} spares`;return}
    for(const b of x.base)poeQ(b.id,Q(b.id)-x.quer);S.sp=[...S.sp,x.s];grava();tudo();ruido(.45,2600,.5);abreD(`<div class="spG2">${cromo(x)}</div><h3>${nm} is a Superstar!</h3><p>The sticker is in your album, and you can use it in My Team.</p>`)}}
$('spG').onclick=e=>{const b=e.target.closest('[data-s]');if(b)detSup(+b.dataset.s)};
const viraS=d=>{const n=Math.ceil(SUPS.length/SPAG);spg=(spg+d+n)%n;superP()};$('spA').onclick=()=>viraS(-1);$('spX').onclick=()=>viraS(1);$('spT').onclick=()=>location.hash='album';
addEventListener('keydown',e=>{if(vista()!=='super'||$('dlg').open)return;if(e.key==='ArrowLeft')viraS(-1);if(e.key==='ArrowRight')viraS(1)});
const pct=(a,b)=>{const p=b?a/b*100:0;return(p>0&&p<10?Math.max(.1,Math.floor(p*10)/10):Math.floor(p))+'%'};
const porNivel=tem=>NIV.map((nm,r)=>{const l=CROMOS.filter(x=>x.r===r),c=l.filter(tem).length;return `<div class="niv niv${r}"><span>${nm}</span><b>${pct(c,l.length)}</b><i class="tr"><i style="width:${c/l.length*100}%"></i></i><small>${c} of ${l.length}</small></div>`}).join('');
const porGer=(tem,tag)=>GERACOES.map((g,k)=>{const l=CROMOS.filter(x=>x.e.g===k),c=l.filter(tem).length;return `<${tag} class="cad" data-c="${k}"><span>${esc(ger(g))}</span><span class="barra"><i style="width:${c/l.length*100}%"></i></span><span class="pc"><b>${pct(c,l.length)}</b> <small>${c}/${l.length}</small></span></${tag}>`}).join('');
function progress(){const tem=x=>S&&colado(x.id),n=CROMOS.filter(tem).length;$('totT').textContent=pct(n,CROMOS.length)+' complete';$('totS').textContent=`${n} of ${CROMOS.length} stickers glued.`+(S?` Packs opened: ${S.abertas}. Superstars: ${S.sp.length} of ${SUPS.length}.`:'');
  $('niveis').innerHTML=porNivel(tem);$('cads').innerHTML=porGer(tem,'button');amigosP();
  $('som').textContent=mudo?'Turn sound on':'Turn sound off'}

/* ---------- imagens do utilizador: guardadas no IndexedDB deste dispositivo, nunca enviadas ---------- */
let bd=null,alvoImg=null;
const pede=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const loja=m=>bd.transaction('img',m).objectStore('img');
async function abreImgs(){try{const q=indexedDB.open('onze-imagens',1);q.onupgradeneeded=()=>q.result.createObjectStore('img');bd=await pede(q);
  const l=loja('readonly'),[ks,vs]=await Promise.all([pede(l.getAllKeys()),pede(l.getAll())]);ks.forEach((k,i)=>{MINHA.add(k);IMG.set(k,URL.createObjectURL(vs[i]))});if(ks.length)tudo();contaImgs()}catch{$('imgM').textContent='This browser won’t let the game store pictures.'}}
const contaImgs=()=>$('imgN').textContent=MINHA.size?`Stickers with your own picture on this device: ${MINHA.size}`:'You haven’t added any pictures yet.';
async function guardaImg(i,f){if(!bd)throw Error('sem armazenamento');const b=await createImageBitmap(f),k=Math.min(1,480/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();
  const o=await new Promise((ok,no)=>c.toBlob(x=>x?ok(x):no(Error('imagem')),'image/webp',.86));await pede(loja('readwrite').put(o,i));if(MINHA.has(i))URL.revokeObjectURL(IMG.get(i));MINHA.add(i);IMG.set(i,URL.createObjectURL(o));contaImgs()}
async function tiraImg(i){try{await pede(loja('readwrite').delete(i))}catch{return}URL.revokeObjectURL(IMG.get(i));MINHA.delete(i);BASE.has(i)?IMG.set(i,BASE.get(i)):IMG.delete(i);contaImgs();tudo();detalhe(i)}
/* nome do ficheiro: "123", "Equipa - Cromo" ou "Geração - Equipa - Cromo" (sem distinguir acentos nem maiúsculas) */
const limpa=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
/* nomes que mudaram: as imagens com o nome antigo no ficheiro continuam a ser reconhecidas (as medalhas também guardam o id antigo) */
const ANTIGOS={Bellefax:'Archon Aphrodite',Nathan:'Swift',Mark:'Evans',Jack:'Wallside',Darren:'LaChance',Scotty:'Banyan',Hurley:'Kane',Shawn:'Froste',Archer:'Hawkins',Caleb:'Stonewall',Austin:'Hobbes',Nakata:'Hide Nakata',Valentino:'Eisner',Elliot:'Ember',Petronio:'Orlando',Cedric:'Freud',Briar:'Bloomhurst',Nikas:'Himmelstein'};
let INDICE=null;
function acha(nome){if(!INDICE){INDICE=new Map();const p=(k,x)=>INDICE.set(k,[...(INDICE.get(k)||[]),x]);for(const x of CROMOS){for(const y of [x.nome,ANTIGOS[x.nome]])if(y){const a=limpa(x.e.nome)+'|'+limpa(y);if(y!==x.nome&&x.e.cromos.some(z=>z.nome===y))continue;p(a,x);for(const n of new Set([GERACOES[x.e.g].nome,ger(GERACOES[x.e.g])]))p(limpa(n)+'|'+a,x)}if(x.t!=='j'){const v=limpa(x.e.nome)+'|'+(x.t==='e'?'emblema':'equipamento');p(v,x);for(const n of new Set([GERACOES[x.e.g].nome,ger(GERACOES[x.e.g])]))p(limpa(n)+'|'+v,x)}}}
  if(!INDICE.has('superstar|mark'))for(const x of SUPS)for(const p of ['superstar','superstars'])for(const y of new Set([x.todo,x.nome,ANTIGOS[x.nome]]))if(y&&(y===x.todo||!SUPS.some(z=>z!==x&&z.todo===y)))INDICE.set(p+'|'+limpa(y),[x]);
  const n=nome.replace(/\.[a-z0-9]+$/i,'').trim();if(/^\d+$/.test(n))return CROMOS[+n-1]?[CROMOS[+n-1]]:[];return INDICE.get(n.split(/\s+[-–]\s+|_+/).map(limpa).join('|'))||[]}
async function importa(fs){const m=$('imgM');let ok=0,feitos=0;const mal=[];$('escolheImg').disabled=true;try{navigator.storage?.persist?.()}catch{}
  for(const f of fs){const l=acha(f.name);if(!l.length)mal.push(f.name);else try{for(const x of l){await guardaImg(x.id,f);ok++}}catch{mal.push(f.name)}m.textContent=`${++feitos} of ${fs.length} files read`}
  $('escolheImg').disabled=false;tudo();m.textContent=`Pictures added: ${ok}.`+(mal.length?` Not recognised (${mal.length}): ${mal.slice(0,5).join(', ')}${mal.length>5?'…':''}`:'')}

/* ---------- imagens do álbum: vêm encriptadas em fotos/ e abrem com a palavra-passe, pedida uma vez por dispositivo ----------
   guarda-se a chave (não extraível) e as imagens já abertas; se o pacote mudar, atualiza sozinho */
let bf=null;
const lojaF=(n,m)=>bf.transaction(n,m).objectStore(n),b64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const fotosJ=async()=>{const r=await fetch('fotos/fotos.json',{cache:'no-cache'});if(!r.ok)throw Error('rede');return r.json()};
const abreF=(ch,d)=>crypto.subtle.decrypt({name:'AES-GCM',iv:d.subarray(0,12)},ch,d.subarray(12));
const mostraF=(ks,vs)=>ks.forEach((k,i)=>{const u=URL.createObjectURL(vs[i]);if(BASE.has(k))URL.revokeObjectURL(BASE.get(k));BASE.set(k,u);if(!MINHA.has(k))IMG.set(k,u)});
const contaF=()=>{const t=BASE.size>0;$('fotF').hidden=t;$('fotN').textContent=t?`Album pictures unlocked on this device: ${BASE.size}.`:'Enter the password once to unlock the album pictures on this device.'};
async function descarregaF(j,ch){const m=$('fotM');let k=0;const ids=[];
  for(const [n] of j.packs){m.textContent=`Downloading pictures: ${Math.round(k++/j.packs.length*100)}%`;const r=await fetch(`fotos/${n}?${j.v}`);if(!r.ok)throw Error('rede');
    const d=new Uint8Array(await abreF(ch,new Uint8Array(await r.arrayBuffer()))),t=new DataView(d.buffer).getUint32(0),l=JSON.parse(new TextDecoder().decode(d.subarray(4,4+t)));let p=4+t;
    const vs=l.map(([,c])=>new Blob([d.subarray(p,p+=c)],{type:'image/webp'})),ks=l.map(x=>x[0]);
    const tr=bf.transaction('img','readwrite'),s=tr.objectStore('img');ks.forEach((i,q)=>s.put(vs[q],i));await new Promise((ok,no)=>{tr.oncomplete=ok;tr.onerror=tr.onabort=()=>no(tr.error)});
    ids.push(...ks);mostraF(ks,vs)}
  /* a versão só se grava no fim: uma transferência interrompida recomeça na próxima visita */
  await pede(lojaF('meta','readwrite').put(j.v,'v'));m.textContent='';contaF();tudo()}
async function iniciaF(){try{const q=indexedDB.open('inastickers-fotos',1);q.onupgradeneeded=()=>{q.result.createObjectStore('img');q.result.createObjectStore('meta')};bf=await pede(q);
    const l=lojaF('img','readonly'),[ks,vs]=await Promise.all([pede(l.getAllKeys()),pede(l.getAll())]);mostraF(ks,vs);if(ks.length)tudo();contaF()}catch{$('fotF').hidden=true;$('fotN').textContent='This browser won’t let the game store the album pictures.';return}
  try{const ch=await pede(lojaF('meta','readonly').get('chave'));if(!ch)return;const v=await pede(lojaF('meta','readonly').get('v')),j=await fotosJ();if(j.v===v)return;await abreF(ch,b64(j.prova));await descarregaF(j,ch)}catch(e){$('fotM').textContent='';if(e?.name==='OperationError'){$('fotF').hidden=false;$('fotN').textContent='The album pictures changed. Enter the new password to update them.'}else contaF()}}
async function desbloqueia(txt){const m=$('fotM'),bt=$('fotB');bt.disabled=true;m.textContent='Checking the password…';try{navigator.storage?.persist?.()}catch{}
  try{const j=await fotosJ(),b=await crypto.subtle.importKey('raw',new TextEncoder().encode(txt.toLowerCase().replace(/[^a-z0-9]/g,'')),'PBKDF2',false,['deriveKey']),ch=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(j.salt),iterations:j.it},b,{name:'AES-GCM',length:256},false,['decrypt']);
    try{await abreF(ch,b64(j.prova))}catch{m.textContent='That password isn’t right.';return}
    await pede(lojaF('meta','readwrite').put(ch,'chave'));await descarregaF(j,ch);$('fotP').value=''}
  catch(e){m.textContent=e?.name==='QuotaExceededError'?'There isn’t enough space on this device.':'The pictures didn’t download. Check your connection and try again.'}finally{bt.disabled=false}}

/* ---------- perfil: nome e avatar, guardados com a coleção (e no código de segurança) ---------- */
const AVAT=[['Curly hair',[4,3,1],['#1f4fa3','#ffc93c'],5],['Side parting',[1,1,3],['#17694a','#fff8e6'],2],['Long hair',[2,6,2],['#b8330f','#ffc93c'],1],['Bun',[3,10,1],['#6b2d7b','#ffd24a'],0],['Afro',[5,4,0],['#ffc93c','#3b1526'],4],['Glasses',[0,0,4],['#0f8b8d','#fff3d6'],3,2],['Ponytail',[2,7,5],['#3b1526','#ff9a2e'],1],['Braids',[5,9,0],['#1f4fa3','#fff8e6'],2]];
const FOTO=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]{100,60000}$/;
const limpaPerfil=x=>{const nome=typeof x?.nome==='string'?x.nome.replace(/\s+/g,' ').trim().slice(0,24):'';return nome?{nome,av:Number.isInteger(x.av)&&x.av>=0&&x.av<AVAT.length||typeof x.av==='string'&&(FOTO.test(x.av)||jogador(x.av))?x.av:0}:null};
/* um jogador do álbum guarda-se como 'j:<posição fixa>' */
const jogador=a=>{const m=/^j:(\d{1,5})$/.exec(a),x=m&&TODOS[+m[1]];return x?.t==='j'?x:null};
const euPerfil=()=>limpaPerfil(S?.perfil);
const avatar=a=>{const j=typeof a==='string'&&jogador(a);if(j)return IMG.has(j.id)?`<span class="ava jog"><img src="${IMG.get(j.id)}" alt=""></span>`:`<span class="ava" aria-hidden="true"><svg viewBox="50 48 200 200"><path d="M0 0h300v300H0z" fill="${['#f0a04a','#dfe4ea','#ffc93c','#8b4fa0'][j.r]||'#f0a04a'}"/>${retrato(j)}</svg></span>`;if(typeof a==='string')return `<span class="ava"><img src="${a}" alt=""></span>`;const[,g,cor,pad,ex=0]=AVAT[a],n='~avatar'+a;FIXO[n]??=[...g,0,1,ex];return `<span class="ava" aria-hidden="true"><svg viewBox="50 48 200 200"><path d="M0 0h300v300H0z" fill="${['#ffc93c','#f0a04a','#dfe4ea','#ffd98a','#8a4a52','#ffc93c','#f0a04a','#ffd98a'][a]}"/>${retrato({nome:n,pos:'MF',e:{cor,pad}})}</svg></span>`};
/* pontos calculados a partir da coleção: nada se perde ao repor uma cópia */
const PONTOS=[10,20,50,150],PAGINA=100,NIVEL=n=>50*n*(n-1),TITULOS=[[1,'Rookie'],[3,'Substitute'],[6,'Starter'],[10,'Playmaker'],[15,'Captain'],[21,'Manager'],[28,'Champion'],[35,'Hall of Famer']];
const cheias=()=>EQ.filter(e=>nEq(e)===e.cromos.length).length;
function nivelEu(){const xp=S?CROMOS.reduce((t,x)=>t+(colado(x.id)?PONTOS[x.r]:0),0)+cheias()*PAGINA:0;let n=1;while(xp>=NIVEL(n+1))n++;return{xp,n,de:NIVEL(n),ate:NIVEL(n+1),titulo:TITULOS.findLast(([l])=>n>=l)[1]}}
function chapa(){const p=euPerfil(),l=nivelEu();$('chapa').hidden=!pronto;$('chapa').innerHTML=`${avatar(p?p.av:0)}<span><b>${esc(p?p.nome:'Create profile')}</b><small>Level ${l.n}, ${l.titulo}</small></span>`;$('chapa').setAttribute('aria-label',p?`${p.nome}, level ${l.n}, ${l.titulo}. Open your profile`:'Create your profile')}
let edita=null;   // rascunho enquanto se edita: {nome,av,foto}
function perfil(){if(!pronto){$('perfC').innerHTML='';return}const p=euPerfil();if(!p&&!edita)edita={nome:'',av:0,foto:''};if(edita)return formPerfil();
  const l=nivelEu(),tem=CROMOS.filter(x=>colado(x.id)),lend=tem.filter(x=>x.r===3).length;
  const li=[['Stickers glued',`${tem.length} of ${CROMOS.length}`],['Pages completed',`${cheias()} of ${EQ.length}`],['Legendary stickers',lend],['Superstars',`${S.sp.length} of ${SUPS.length}`],['Packs opened',S.abertas],['Spares',CROMOS.reduce((t,x)=>t+extra(x.id),0)],['Points',l.xp]];
  $('perfC').innerHTML=`<div class="eu">${avatar(p.av)}<div><h2>${esc(p.nome)}</h2><p>Level ${l.n}, ${l.titulo}</p></div></div><div class="barra"><i style="width:${(l.xp-l.de)/(l.ate-l.de)*100}%"></i></div><p class="xp"><span>${l.xp} points</span><span>${l.ate-l.xp} to level ${l.n+1}</span></p><div class="eu2"><dl>${li.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div><div class="acoes" style="justify-content:flex-start"><button class="b" id="edPerf">Edit profile</button></div><div id="contaC"></div>${quadroMedalhas()}<h3 class="medT">Start again</h3><p>Clear your collection and play from the beginning.</p><div class="acoes" style="justify-content:flex-start;margin-top:10px"><button class="b c" id="reseta">Reset collection</button></div>`;$('reseta').onclick=pedeReset;verConta();
  $('edPerf').onclick=()=>{edita={nome:p.nome,av:p.av,foto:typeof p.av==='string'&&!jogador(p.av)?p.av:'',jog:typeof p.av==='string'&&jogador(p.av)?p.av:''};perfil();$('pNome').focus()}}
function formPerfil(){const tinha=euPerfil(),op=[...(edita.foto?[[edita.foto,'Your photo']]:[]),...(edita.jog?[[edita.jog,jogador(edita.jog).nome]]:[]),...AVAT.map((a,i)=>[i,a[0]])];
  $('perfC').innerHTML=`<h2>${tinha?'Edit profile':'Create your profile'}</h2><form id="pForm"><label for="pNome">Name</label><input id="pNome" maxlength="24" autocomplete="nickname" value="${esc(edita.nome)}"><fieldset><legend>Avatar</legend><div class="avs">${op.map(([v,t],i)=>`<button type="button" data-av="${i}" aria-pressed="${v===edita.av}" aria-label="${t}">${avatar(v)}</button>`).join('')}</div></fieldset><div class="acoes" style="justify-content:flex-start"><button type="button" class="b c" id="pJog">${edita.jog?'Choose another player':'Choose a player'}</button><button type="button" class="b c" id="pFoto">${edita.foto?'Choose another photo':'Use my own photo'}</button></div><input type="file" id="pFich" accept="image/*" hidden><p>Your profile is saved with your collection and goes into the backup code.</p><p id="pMsg" role="status"></p><div class="acoes" style="justify-content:flex-start"><button class="b v">Save profile</button><button type="button" class="b c" id="pNao">Cancel</button></div></form>`;
  $('pNome').oninput=e=>edita.nome=e.target.value;
  for(const b of $('perfC').querySelectorAll('[data-av]'))b.onclick=()=>{edita.av=op[+b.dataset.av][0];formPerfil();$('perfC').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})};
  $('pJog').onclick=escolheJog;
  $('pFoto').onclick=()=>$('pFich').click();
  $('pFich').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const u=await fotoPerfil(f);if(!edita)return;edita.foto=edita.av=u;formPerfil()}catch{$('pMsg').textContent='That photo couldn’t be opened. Try another one.'}};
  $('pNao').onclick=()=>{edita=null;if(tinha)perfil();else location.hash='home'};
  $('perfC').insertAdjacentHTML(tinha?'beforeend':'afterbegin',`<div id="contaC"${tinha?'':' class="antes"'}></div>`);verConta();
  $('pForm').onsubmit=e=>{e.preventDefault();const p=limpaPerfil(edita);if(!p){$('pMsg').textContent='Type a name for your profile.';$('pNome').focus();return}S.perfil=p;edita=null;grava();scrollTo(0,0);tudo()}}
const codigoS=()=>btoa(JSON.stringify(S).replace(/[^\x00-\x7f]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')));
/* recomeçar: apaga coleção, equipas, prémios e medalhas; ficam o perfil e as imagens */
function pedeReset(){let certo=false;
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">Reset your collection?</h3><p>This clears your ${contaC(()=>1)} glued stickers, spares, teams, bonus packs, medals and level. Your profile and pictures stay. You start with today’s ${POR_DIA} packs.${quem?' This also resets your account and your other devices.':''}</p><p style="margin-top:10px"><b>This can’t be undone.</b> Copy the backup code first if you may want this collection back.</p><div class="ops"><button type="button" id="rCop">Copy backup code</button></div><textarea id="rCod" readonly hidden aria-label="Backup code"></textarea><div class="acoes"><button type="button" class="b" id="rSim" style="background:var(--verm)">Reset collection</button></div>`);
  $('rCop').onclick=()=>{$('rCod').hidden=false;$('rCod').value=codigoS();$('rCod').select();copiar($('rCod').value,t=>$('rCop').textContent=t)};
  $('rSim').onclick=e=>{e.stopPropagation();if(!certo){certo=true;$('rSim').textContent='Confirm: delete everything';return}
    const p=S.perfil,q=S.eqp,nt=S.nt;if(quem)for(const k in nt.res)NUVEM.fecha(k,quem.uid,nt.n[k]||0).catch(()=>{});nt.res={};clearTimeout(tJ);J=null;abertos=null;entra(0);S=novo();S.nt=nt;if(p)S.perfil=p;if(q)S.eqp=q;preparaG();grava();$('dlg').close();location.hash='packs';tudo();recado(`New collection! You have ${S.saq} packs to open.`)}}
function escolheJog(){const at=edita.jog?jogador(edita.jog).e:EQ[eq];
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">Choose a player</h3><div class="ej"><label for="ejN">Name</label><input id="ejN" type="search" autocomplete="off" placeholder="Search all teams"><label for="ejE">Team</label><select id="ejE">${GERACOES.map((g,k)=>`<optgroup label="${esc(ger(g))}">${EQ.map((e,i)=>e.g===k?`<option value="${i}"${e===at?' selected':''}>${esc(e.nome)}</option>`:'').join('')}</optgroup>`).join('')}</select></div><p id="ejM" role="status"></p><div id="ejL"></div>`);
  const lim=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const lista=()=>{const q=lim($('ejN').value),todos=q?CROMOS.filter(x=>x.t==='j'&&lim(x.nome).includes(q)):EQ[+$('ejE').value].cromos.filter(x=>x.t==='j'),l=todos.slice(0,30);
    $('ejM').textContent=!todos.length?'No player with that name.':todos.length>30?`Showing 30 of ${todos.length}. Type more of the name.`:'';
    $('ejL').innerHTML=l.map(x=>`<button type="button" data-ej="${x.id}">${avatar('j:'+x.id)}<b>${esc(x.nome)}</b>${q?`<small>${esc(x.e.nome)}, ${esc(ger(GERACOES[x.e.g]))}</small>`:''}</button>`).join('')};
  $('ejN').oninput=lista;$('ejE').onchange=()=>{$('ejN').value='';lista()};
  $('ejL').onclick=e=>{const b=e.target.closest('[data-ej]');if(!b||!edita)return;e.stopPropagation();edita.jog=edita.av='j:'+b.dataset.ej;$('dlg').close();formPerfil();$('perfC').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})};lista()}
async function fotoPerfil(f){const b=await createImageBitmap(f),l=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=220;const g=c.getContext('2d');g.fillStyle='#432034';g.fillRect(0,0,220,220);g.drawImage(b,(b.width-l)/2,(b.height-l)/3,l,l,0,0,220,220);b.close();const u=c.toDataURL('image/jpeg',.82);if(!FOTO.test(u))throw Error('foto');return u}

/* ---------- My Team: até 10 equipas com cromos colados ----------
   S.times=[{n:nome, f:tática, t:[11 ids], b:[5 ids]}]; vai com a coleção e com o código de segurança */
const MAX_TIMES=10,NBANCO=5,OFICIAIS=['Diamond','Box','Freedom','Triangle','Delta','Balanced','Hexa','Double Volante'];
/* desenho de cada tática: linhas (quantos e se são alas) e posição pedida em cada lugar, por ordem */
const TATS=new Map();
{const poe=(nome,des,lin)=>{const n=des.split('-').map(Number),q=[['GK',1],['DF',n[0]],['MF',n.slice(1,-1).reduce((a,b)=>a+b,0)],['FW',n.at(-1)]],pos=[];
  for(const{n:t}of lin){const l=Array(t).fill(null);let falta=t;
    while(falta){while(!q[0][1])q.shift();const k=Math.min(falta,q[0][1]),liv=l.map((v,i)=>v?-1:i).filter(i=>i>=0),
        ord=k===2&&liv.length===3?[liv[0],liv[2]]:[...liv].sort((a,b)=>Math.abs(a-(t-1)/2)-Math.abs(b-(t-1)/2)).slice(0,k);   // linha mista: 2 de 3 ficam por fora, senão ao centro
      for(const i of ord)l[i]=q[0][0];q[0][1]-=k;falta-=k}
    pos.push(...l)}
  TATS.set(nome,{des,lin,pos})};
 const forma=o=>o.split('/').map(l=>({n:l.split('|').length,larga:l[0]==='*'}));
 for(const e of EQ){const f=TATICAS[e.k];if(f&&!TATS.has(f)&&ONZES[e.k])poe(f,FORMACOES[f][0],forma(ONZES[e.k]))}
 poe('Double Volante','5-4-1',[{n:1},{n:5},{n:2},{n:2,larga:true},{n:1}])}
let ti=+ler('onze-time')||0;const entra=k=>{ti=k;kJ=-1;por('onze-time',k)};   // a última equipa aberta volta a aparecer primeiro
const meuCromo=i=>Number.isInteger(i)&&TODOS[i]?.t==='j'&&(i<0||CROMOS.includes(TODOS[i]))&&colado(i)?i:null;
/* só entram jogadores colados, e cada cromo uma vez por equipa */
/* emblema e equipamento da equipa: também só cromos colados */
const meuCT=(i,t)=>Number.isInteger(i)&&TODOS[i]?.t===t&&CROMOS.includes(TODOS[i])&&colado(i)?i:null;
const limpaTime=x=>{const v=new Set(),l=(a,n)=>Array.from({length:n},(_,k)=>{const i=meuCromo(a?.[k]);if(i===null||v.has(i))return null;v.add(i);return i});
  return{n:typeof x?.n==='string'?x.n.slice(0,24):'',f:TATS.has(x?.f)?x.f:'Diamond',t:l(x?.t,11),b:l(x?.b,NBANCO),e:meuCT(x?.e,'e'),k:meuCT(x?.k,'k')}};
const osTimes=()=>Array.isArray(S?.times)?S.times.slice(0,MAX_TIMES).map(limpaTime):[];
function gravaTime(f){const l=osTimes();f(l);S.times=l;grava();times()}
/* ao mudar de tática, cada jogador procura um lugar da mesma posição; quem sobra ocupa os lugares livres */
function mudaTat(m,f){const a=TATS.get(m.f).pos,b=TATS.get(f).pos,t=Array(11).fill(null),sobra=[];
  m.t.forEach((i,k)=>{if(i===null)return;const j=b.findIndex((p,q)=>p===a[k]&&t[q]===null);if(j<0)sobra.push(i);else t[j]=i});
  for(const i of sobra){const p=TODOS[i].pos,j=b.findIndex((x,q)=>x===p&&t[q]===null);t[j<0?t.indexOf(null):j]=i}
  m.f=f;m.t=t}
const vaga=(i,z,k,p)=>i===null?`<button class="lugar vz" data-z="${z}" data-p="${k}" aria-label="Add ${z==='t'?POS[p].toLowerCase():'substitute'}"><span class="mais" aria-hidden="true">+</span><span>${z==='t'?p:'Sub'}</span></button>`
  :`<button class="lugar" data-z="${z}" data-p="${k}" aria-label="${esc(TODOS[i].nome)}, ${z==='t'?POS[p].toLowerCase():'substitute'}. Change">${cromoO(TODOS[i])}</button>`;
function times(){const l=osTimes(),tem=S?CROMOS.some(x=>x.t==='j'&&colado(x.id)):false;if(pronto)ti=Math.max(0,Math.min(ti,l.length-1));const m=l[ti];
  $('tLista').innerHTML=l.map((x,k)=>`<button data-m="${k}" ${k===ti?'aria-current="true"':''}>${esc(x.n||`Team ${k+1}`)} ${(l=>l.length?`<span class="ovM" aria-label="Team overall ${media(l)}">${media(l)}</span> `:'')(x.t.filter(i=>i!==null).map(i=>TODOS[i]))}<b>${[...x.t,...x.b].filter(i=>i!==null).length}/${11+NBANCO}</b></button>`).join('');
  $('tNova').hidden=!pronto||l.length>=MAX_TIMES;$('tNova').textContent=l.length?'New team':'Create your first team';$('tConta').textContent=pronto?`${l.length} of ${MAX_TIMES} teams. Changes save by themselves. Hold and drag a player to swap places.`:'';
  $('tVazio').hidden=!pronto||tem;$('tFolha').hidden=$('tApaga').hidden=!m;desafios(m);if(!m)return;
  if(document.activeElement!==$('tNome'))$('tNome').value=m.n;$('tNome').placeholder=`Team ${ti+1}`;$('tTat').value=m.f;for(const[t,n]of[['e','Crest'],['k','Kit']])$('tC'+t).innerHTML=`<button type="button" class="lugar${m[t]===null?' vz':' tem'}" data-ct="${t}" aria-label="${m[t]===null?`Choose a ${n.toLowerCase()}`:`${n}: ${esc(TODOS[m[t]].e.nome)}. Change`}">${m[t]===null?`<span class="mais">+</span><span>${n}</span>`:cromo(TODOS[m[t]])}</button>`;
  const t=TATS.get(m.f),n=m.t.filter(i=>i!==null).length;let k=0;$('tEstado').textContent=`${t.des}. ${n} of 11 starters${n?`. Team overall ${media(m.t.filter(i=>i!==null).map(i=>TODOS[i]))}`:''}`;
  $('tLinhas').innerHTML=t.lin.map(({n,larga})=>`<div class="linha${larga?' larga':''}${n>4?' cheia':''}">${Array.from({length:n},()=>{const h=vaga(m.t[k],'t',k,t.pos[k]);k++;return h}).join('')}</div>`).join('');
  $('tBanco').innerHTML=m.b.map((i,k)=>vaga(i,'b',k)).join('');$('tApaga').textContent='Delete team';apagar=false}
let apagar=false;
function escolheCT(t){const m=osTimes()[ti];if(!m)return;const nm=t==='e'?'crest':'kit',at=m[t],meus=CROMOS.filter(x=>x.t===t&&colado(x.id));if(!meus.length)return abreD(`<h3>No ${nm}s yet</h3><p>Glue a ${nm} sticker in your album first. Then your team can use it.</p>`);
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">Choose a ${nm}</h3>${at===null?'':`<div class="ops"><button type="button" id="ctTira">Remove ${nm}</button></div>`}<div class="filtros"><label>Team<input id="ctN" type="search" autocomplete="off" placeholder="Team name"></label><label>Generation<select id="ctG"><option value="">All</option>${GERACOES.map((g,i)=>`<option value="${i}">${esc(ger(g))}</option>`).join('')}</select></label></div><p id="ctM" role="status"></p><div id="ctL"></div>`);
  const fecha=i=>{$('dlg').close();gravaTime(l=>{l[ti][t]=i});$('tC'+t).querySelector('button')?.focus({preventScroll:true})},lista=()=>{const q=semAc($('ctN').value),g=$('ctG').value,l=meus.filter(x=>(g===''||x.e.g===+g)&&(!q||semAc(x.e.nome).includes(q)));$('ctM').textContent=l.length?`${l.length} glued ${l.length===1?nm:nm+'s'}`:`No glued ${nm} matches. Try fewer filters.`;$('ctL').innerHTML=l.map(x=>`<button type="button" data-c="${x.id}">${x.id===at?'<span class="fita rep">In use</span>':''}${cromo(x)}<small>${esc(x.e.nome)}</small></button>`).join('')};
  $('ctN').oninput=$('ctG').onchange=()=>{lista();$('ctL').scrollTop=0};if($('ctTira'))$('ctTira').onclick=()=>fecha(null);$('ctL').onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-c]');if(b)fecha(+b.dataset.c)};lista()}
const semAc=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const ORDP=Object.keys(POS);
/* por posição e, em cada uma, do mais forte para o mais fraco (a avaliação só ordena, nunca aparece) */
function escolheTime(z,k){const m=osTimes()[ti];if(!m)return;const at=m[z][k],p=z==='t'?TATS.get(m.f).pos[k]:'',meus=[...SUPS,...CROMOS].filter(x=>x.t==='j'&&colado(x.id)).sort((a,b)=>ORDP.indexOf(a.pos)-ORDP.indexOf(b.pos)||b.val-a.val||a.id-b.id),onde=new Map([...m.t.map((i,q)=>[i,['t',q]]),...m.b.map((i,q)=>[i,['b',q]])].filter(([i])=>i!==null));
  if(!meus.length)return abreD('<h3>No players yet</h3><p>Glue player stickers in your album first. Only glued stickers can join your team.</p>');
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">${at===null?'Choose a player':esc(TODOS[at].nome)}</h3>${at===null?'':'<div class="ops"><button type="button" id="ctTira">Remove from team</button></div>'}<div class="filtros"><label>Name<input id="ctN" type="search" autocomplete="off" placeholder="Player or team"></label><label>Generation<select id="ctG"><option value="">All</option>${GERACOES.map((g,i)=>`<option value="${i}">${esc(ger(g))}</option>`).join('')}</select></label><label>Position<select id="ctP"><option value="">All</option>${Object.entries(POS).map(([a,b])=>`<option value="${a}"${a===p?' selected':''}>${b}</option>`).join('')}</select></label><label>Rarity<select id="ctR"><option value="">All</option>${S.sp.length?'<option value="s">Superstar</option>':''}${NIV.map((n,i)=>`<option value="${i}">${n}</option>`).reverse().join('')}</select></label></div><p id="ctM" role="status"></p><div id="ctL"></div>`);
  let max=48;
  const lista=()=>{const q=semAc($('ctN').value),f=$('ctP').value,gr=$('ctG').value,ra=$('ctR').value,l=meus.filter(x=>x.id!==at&&(!f||x.pos===f)&&(gr===''||x.e.g===+gr)&&(ra===''||(ra==='s'?x.s:!x.s&&x.r===+ra))&&(!q||semAc(x.nome).includes(q)||semAc(x.e.nome).includes(q)));
    $('ctM').textContent=l.length?`${l.length} glued ${l.length===1?'player':'players'}`:q||!f||gr!==''||ra!==''?'No glued player matches. Try fewer filters.':`You haven’t glued any other ${POS[f].toLowerCase()} yet. Try all positions.`;
    $('ctL').innerHTML=l.slice(0,max).map((x,i)=>`${!f&&x.pos!==l[i-1]?.pos?`<h4>${POS[x.pos]}s</h4>`:''}<button type="button" data-c="${x.id}">${onde.has(x.id)?'<span class="fita rep">In team</span>':''}${cromoO(x)}<small>${x.s?'Superstar':esc(x.e.nome)}</small></button>`).join('')+(l.length>max?'<button type="button" class="b c" data-mais>Show more</button>':'')};
  $('ctN').oninput=$('ctP').onchange=$('ctG').onchange=$('ctR').onchange=()=>{max=48;lista();$('ctL').scrollTop=0};
  /* escolher alguém que já está na equipa troca os dois de lugar */
  const fecha=f=>{$('dlg').close();gravaTime(l=>f(l[ti]));$('team').querySelector(`[data-z="${z}"][data-p="${k}"]`)?.focus({preventScroll:true})};
  if($('ctTira'))$('ctTira').onclick=()=>fecha(m=>{m[z][k]=null});
  $('ctL').onclick=e=>{e.stopPropagation();if(e.target.closest('[data-mais]')){max+=48;return lista()}const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;fecha(m=>{const o=onde.get(i);if(o)m[o[0]][o[1]]=at;m[z][k]=i})};lista()}
{const g={};for(const[n,t]of TATS)if(!OFICIAIS.includes(n))(g[t.des]??=[]).push(n);
 $('tTat').innerHTML=`<optgroup label="Victory Road">${OFICIAIS.map(n=>`<option value="${n}">${TATS.get(n).des} ${n}</option>`).join('')}</optgroup>`+Object.keys(g).sort().map(d=>`<optgroup label="${d}">${g[d].sort().map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('')}</optgroup>`).join('');
 $('tCampo').insertAdjacentHTML('afterbegin',[...$('campo').querySelectorAll('svg')].map(x=>x.outerHTML).join(''))}
$('tNova').onclick=()=>{if(!pronto||osTimes().length>=MAX_TIMES)return;gravaTime(l=>{l.push(limpaTime({}));entra(l.length-1)})};
$('tLista').onclick=e=>{const b=e.target.closest('[data-m]');if(b){$('tNome').blur();entra(+b.dataset.m);times();scrollTo(0,0)}};
$('tNome').onchange=e=>{const v=e.target.value.replace(/\s+/g,' ').trim().slice(0,24);gravaTime(l=>{l[ti].n=v})};
$('tNome').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('tTat').onchange=e=>gravaTime(l=>mudaTat(l[ti],e.target.value));
$('tFolha').onclick=e=>{const c=e.target.closest('[data-ct]');if(c)return escolheCT(c.dataset.ct);const b=e.target.closest('[data-z]');if(b)escolheTime(b.dataset.z,+b.dataset.p)};
$('tApaga').onclick=()=>{if(!apagar){apagar=true;$('tApaga').textContent='Confirm: delete team';return}gravaTime(l=>{l.splice(ti,1);entra(Math.max(0,Math.min(ti,l.length-1)))})};

/* ---------- prémios, conquistas, desafios e jogos: tudo em S.g, com a coleção e o código de segurança ----------
   nv: nível já premiado; pg: páginas já premiadas; pr: packs de prémio por abrir; d: dias seguidos a abrir packs;
   c: contagens; m: medalhas {id:dia}; s: desafios da semana; o: dia do último prémio de jogo; v: vitórias em dias seguidos; vg: gerações vencidas */
const nInt=(x,m=1e6)=>Number.isInteger(x)&&x>=0?Math.min(x,m):0,okDia=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)?x:'',serie=x=>({u:okDia(x?.u),n:nInt(x?.n)});
const okPr=x=>x&&(x.t==='e'||x.t==='n'||x.t==='g'&&GERACOES[x.g]);
/* {id do cromo: contagem}; o mesmo jogador em cromos diferentes soma-se em porJogador */
const porCromo=o=>{const r={};for(const k in Object(o))if(TODOS[k]?.t==='j'&&nInt(o[k]))r[k]=nInt(o[k]);return r};
const porJogador=o=>{const m=new Map();for(const k in o){const x=TODOS[k],q=x.s?x:SUPS.find(s=>s.base.includes(x))||x.nome;m.set(q,(m.get(q)||0)+o[k])}return m},melhorJ=o=>Math.max(0,...porJogador(S.g[o]).values()),somaJ=o=>Object.values(S.g[o]).reduce((a,b)=>a+b,0);
function limpaG(g){const c={};for(const k of['tr','t7','env','rec','jg','vit','l2','am','gl','as','cs','g5','vr','ht','bi','sb','gd','n7'])c[k]=nInt(g?.c?.[k]);const m={};for(const x of MEDALHAS)if(okDia(g?.m?.[x.id]))m[x.id]=g.m[x.id];
  return{nv:nInt(g?.nv),pg:Array.isArray(g?.pg)?[...new Set(g.pg)].filter(k=>EQ.some(e=>e.k===k)):[],pr:Array.isArray(g?.pr)?g.pr.filter(okPr).map(x=>x.t==='g'?{t:'g',g:x.g}:{t:x.t}).slice(0,300):[],d:serie(g?.d),v:serie(g?.v),o:okDia(g?.o),c,m,mv:porCromo(g?.mv),pf:porCromo(g?.pf),
    vg:Array.isArray(g?.vg)?[...new Set(g.vg)].filter(k=>GERACOES[k]):[],s:okDia(g?.s?.id)&&Array.isArray(g.s.l)&&g.s.l.length===3&&g.s.l.every(d=>DESAFIOS[d?.t]&&DESAFIOS[d.t].ok(d.a))?{id:g.s.id,l:g.s.l.map(d=>({t:d.t,a:d.a,f:!!d.f})),p:!!g.s.p}:null}}
/* o que já estava feito antes desta versão (ou da cópia reposta) não dá packs */
function semPremio(g){g.nv=Math.max(g.nv,nivelEu().n);for(const e of EQ)if(nEq(e)===e.cromos.length&&!g.pg.includes(e.k))g.pg.push(e.k)}
/* códigos antigos (S.env) já não se podem usar: os cromos que estavam neles voltam uma única vez à coleção.
   Conta como mudança automática: se outro dispositivo já o fez, fica a versão da conta, sem perguntar nada */
function devolve(){if(!S?.env.length)return;const l=S.env.map(e=>TODOS[e?.[1]]).filter(x=>x&&CROMOS.includes(x));S.env=[];for(const x of l)poeQ(x.id,Q(x.id)+1);sozinho(grava);tudo();
  if(l.length)recado(`Old sticker codes no longer work, so ${l.length===1?`${l[0].nome} is`:`${l.length} stickers are`} back in your collection.`)}
/* só ids que existem; as vitórias contam a partir desta versão */
function limpaS(){S.sp=[...new Set(Array.isArray(S.sp)?S.sp:[])].filter(n=>SUP.has(n));const v={},d={};for(const x of SUPS){const n=nInt(S.sv?.[x.s]),u=okDia(S.sd?.[x.s]);if(n)v[x.s]=Math.min(n,99);if(n&&u)d[x.s]=u}S.sv=v;S.sd=d}
function preparaG(){limpaS();S.nt=limpaNt(S.nt);S.mk=limpaMk(S.mk);reserva();const havia=!!S.g;S.g=limpaG(S.g);if(havia)return;semPremio(S.g);S.g.c.env=S.env.length;S.g.c.rec=S.rec.length;const n=medalhas();if(n.length)recado(n.length===1?`You already earned a medal: ${n[0].nome}`:`You already earned ${n.length} medals. See them in your profile.`)}
const gerAcaso=()=>Math.random()*GERACOES.length|0;
function avalia(){const g=S.g;if(!g)return;const n=nivelEu().n;
  while(g.nv<n){g.nv++;const k=gerAcaso();g.pr.push({t:'g',g:k});recado(`Level ${g.nv}! You won a ${ger(GERACOES[k])} pack.`)}
  for(const e of EQ)if(!g.pg.includes(e.k)&&nEq(e)===e.cromos.length){g.pg.push(e.k);const k=gerAcaso();g.pr.push({t:'g',g:k});recado(`${e.nome} page complete! You won a ${ger(GERACOES[k])} pack.`)}
  const m=medalhas();if(m.length>3)recado(`${m.length} new medals. See them in your profile.`);else for(const x of m)recado(`New medal: ${x.nome}`)}
/* avisos curtos, por cima de tudo */
let filaR=[],tR=0;
function recado(t){filaR.push(t);if(!tR)passaR()}
function passaR(){const r=$('recado'),l=filaR.splice(0,3);try{r.hidePopover()}catch{}if(!l.length){tR=0;r.hidden=true;return}r.innerHTML=l.map(t=>`<span>${esc(t)}</span>`).join('');r.hidden=false;try{r.showPopover()}catch{}tR=setTimeout(passaR,3200+l.length*900)}

/* ---------- conquistas ---------- */
const contaC=f=>CROMOS.reduce((n,x)=>n+(colado(x.id)&&f(x)?1:0),0),de=f=>()=>[contaC(f),CROMOS.filter(f).length],pagsDe=f=>()=>{const l=EQ.filter(f);return[l.filter(e=>nEq(e)===e.cromos.length).length,l.length]};
const cheiaE=e=>nEq(e)===e.cromos.length,onzes=()=>osTimes().filter(m=>m.t.every(i=>i!==null)).map(m=>m.t.map(i=>TODOS[i])),temOnze=f=>()=>[onzes().some(f)?1:0,1],melhorOnze=(f,n)=>()=>[Math.min(n,Math.max(0,...osTimes().map(m=>f(m.t.filter(i=>i!==null).map(i=>TODOS[i]))))),n];
const lenda=x=>x.r===3,ate=(f,n)=>()=>[Math.min(f(),n),n];
const MEDALHAS=[
['c1','Collection','First sticker','Glue your first sticker',ate(()=>contaC(()=>1),1)],
['c100','Collection','Century','Glue 100 stickers',ate(()=>contaC(()=>1),100)],
['c500','Collection','Dedicated','Glue 500 stickers',ate(()=>contaC(()=>1),500)],
['c1000','Collection','Four figures','Glue 1000 stickers',ate(()=>contaC(()=>1),1000)],
['meio','Collection','Halfway there','Glue half of the album',()=>{const n=Math.ceil(CROMOS.length/2);return[Math.min(contaC(()=>1),n),n]}],
['tudo','Collection','Album complete','Glue every sticker',()=>[contaC(()=>1),CROMOS.length]],
['p1','Pages','First page','Complete a page',ate(()=>cheias(),1)],
['p10','Pages','Ten pages','Complete 10 pages',ate(()=>cheias(),10)],
['p50','Pages','Fifty pages','Complete 50 pages',ate(()=>cheias(),50)],
['ger1','Pages','Generation master','Complete every page of one generation',()=>{let b=[0,1];GERACOES.forEach((_,k)=>{const l=EQ.filter(e=>e.g===k),n=l.filter(cheiaE).length;if(n/l.length>b[0]/b[1])b=[n,l.length]});return b[0]?b:[0,Math.min(...GERACOES.map((_,k)=>EQ.filter(e=>e.g===k).length))]}],
['ger9','Pages','Time traveller','Complete one page of every generation',()=>[GERACOES.filter((_,k)=>EQ.some(e=>e.g===k&&cheiaE(e))).length,GERACOES.length]],
['g1','Rarity','Gold rush','Glue your first gold',ate(()=>contaC(x=>x.r===2),1)],
['l1','Rarity','A legend arrives','Glue your first legendary',ate(()=>contaC(lenda),1)],
['g100','Rarity','Treasure chest','Glue 100 golds',ate(()=>contaC(x=>x.r===2),100)],
['l10','Rarity','Hall of legends','Glue 10 legendaries',ate(()=>contaC(lenda),10)],
['l27','Rarity','Every legend','Glue all the legendaries',de(lenda)],
['l13','Rarity','Legends through time','Glue every Chrono Stone legendary',de(x=>lenda(x)&&GERACOES[x.e.g].nome==='Chrono Stone')],
['ll','Rarity','Double legend','Find two legendaries in one pack',()=>[Math.min(1,S.g.c.l2),1]],
...[['Mark','The captain','Evans'],['Jude','The playmaker'],['Shawn','Snow prince','Froste'],['Axel','Ace striker']].map(([n,t,v])=>['n'+(v||n),'Players and teams',t,`Glue every ${n}`,de(x=>x.t==='j'&&x.nome===n)]),
['dupla','Players and teams','Twice legendary','Glue both legendary versions of Mark, Arion, Zanark and Vulpeen',de(x=>lenda(x)&&['Mark','Arion','Zanark','Vulpeen'].includes(x.nome))],
['raimon','Players and teams','Raimon forever','Complete every Raimon page',pagsDe(e=>e.nome==='Raimon')],
['royal','Players and teams','Royal treatment','Complete every Royal Academy page',pagsDe(e=>e.nome==='Royal Academy')],
['gk50','Players and teams','Safe hands','Glue 50 goalkeepers',ate(()=>contaC(x=>x.pos==='GK'),50)],
['gk','Players and teams','The great wall','Glue every goalkeeper',de(x=>x.pos==='GK')],
['e50','Players and teams','Badge hunter','Glue 50 crests',ate(()=>contaC(x=>x.t==='e'),50)],
['e','Players and teams','Every badge','Glue every crest',de(x=>x.t==='e')],
['t1','Swaps','First swap','Make a spare swap',ate(()=>S.g.c.tr,1)],
['t25','Swaps','Trader','Make 25 spare swaps',ate(()=>S.g.c.tr,25)],
['t7','Swaps','From dust to glory','Swap 7 bronze spares for a legendary',ate(()=>S.g.c.t7,1)],
['env','Swaps','Fair trade','Trade with a friend',ate(()=>Math.max(S.g.c.am,S.g.c.env),1)],
['rec','Swaps','Good friends','Make 10 trades with friends',ate(()=>S.g.c.am,10)],
['time1','My Team','Full squad','Build a team with 11 starters and 5 substitutes',()=>[Math.max(0,...osTimes().map(m=>[...m.t,...m.b].filter(i=>i!==null).length)),11+NBANCO]],
['time10','My Team','Head coach','Complete 10 full squads',()=>[osTimes().filter(m=>[...m.t,...m.b].every(i=>i!==null)).length,MAX_TIMES]],
['ouro','My Team','Golden eleven','Line up 11 golds',melhorOnze(l=>l.filter(x=>x.r===2).length,11)],
['lend11','My Team','Dream team','Line up 11 legendaries',melhorOnze(l=>l.filter(lenda).length,11)],
['eq11','My Team','World selection','Line up 11 players from 11 teams',melhorOnze(l=>new Set(l.map(x=>x.e)).size,11)],
['ger11','My Team','Across the ages','Line up players from all nine generations',()=>[Math.max(0,...onzes().map(l=>new Set(l.map(x=>x.e.g)).size)),GERACOES.length]],
['d7','Dedication','One week','Open packs 7 days in a row',ate(()=>S.g.d.n,7)],
['d30','Dedication','One month','Open packs 30 days in a row',ate(()=>S.g.d.n,30)],
['pk100','Dedication','Pack lover','Open 100 packs',ate(()=>S.abertas,100)],
['v1','Match','First win','Win a match',ate(()=>S.g.c.vit,1)],
['v50','Match','Serial winner','Win 50 matches',ate(()=>S.g.c.vit,50)],
['v7','Match','Unstoppable','Beat the team of the day 7 days in a row',ate(()=>S.g.v.n,7)],
['vg','Match','Beat them all','Beat a team of the day from every generation',()=>[S.g.vg.length,GERACOES.length]],
['g5','Match','No mercy','Win a match by five goals or more',ate(()=>S.g.c.g5,1)],
['vr','Match','Never give up','Win a match after being behind',ate(()=>S.g.c.vr,1)],
['cs10','Match','Locked door','Finish 10 matches without conceding',ate(()=>S.g.c.cs,10)],
['gl100','Match','Goal machine','Score 100 goals',ate(()=>S.g.c.gl,100)],
['as50','Match','Perfect pass','Make 50 assists',ate(()=>S.g.c.as,50)],
['ht1','Match','Hat-trick hero','Score three goals with one player in a match',ate(()=>S.g.c.ht,1)],
['bis','Match','Seeing double','Score two or more goals with one player in 10 matches',ate(()=>S.g.c.bi,10)],
['sb','Match','Super sub','Score with a substitute',ate(()=>S.g.c.sb,1)],
['gd','Match','Surprise scorer','Score with a defender',ate(()=>S.g.c.gd,1)],
['n7','Match','Team effort','Finish a match with all 11 players rated 6.5 or higher',ate(()=>S.g.c.n7,1)],
['mm1','Match','Star of the show','Have the man of the match in your team',ate(()=>somaJ('mv'),1)],
['mm10','Match','One-man show','Have the same player as man of the match 10 times',ate(()=>melhorJ('mv'),10)],
['mm11','Match','Eleven heroes','Have 11 different players as man of the match',ate(()=>porJogador(S.g.mv).size,11)],
['pf1','Match','Perfect ten','Have a player rated 10 in a match',ate(()=>somaJ('pf'),1)],
['pf3','Match','Perfect habit','Have the same player rated 10 three times',ate(()=>melhorJ('pf'),3)],
['pf10','Match','Perfectionist','Have players rated 10 a total of 10 times',ate(()=>somaJ('pf'),10)]
].map(([id,gr,nome,desc,f])=>({id,gr,nome,desc,f}));
/* regista as medalhas acabadas de ganhar; uma vez ganhas, ficam */
function medalhas(){const l=MEDALHAS.filter(x=>{if(S.g.m[x.id])return false;const[a,b]=x.f();return a>=b});for(const x of l)S.g.m[x.id]=hoje();return l}
const CORM={Match:'#8c1c3a',Collection:'#1f4fa3',Pages:'#17694a',Rarity:'#c98a00','Players and teams':'#b8330f',Swaps:'#6b2d7b','My Team':'#0f8b8d',Dedication:'#b0620a'};
const medalha=(c,ok)=>`<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M16 2h12l6 22-10 6zM44 2H32l-6 22 10 6z" fill="${ok?c:'#8fb3d4'}"/><circle cx="30" cy="45" r="21" fill="${ok?'#ffc93c':'#d6e9fa'}" stroke="${ok?'#0b2a52':'#7c9fc2'}" stroke-width="3"/><path d="M30 32l4 8.400 9 1.200-6.600 6.300 1.700 9.100-8.100-4.400-8.100 4.400 1.700-9.100-6.600-6.300 9-1.200z" fill="${ok?c:'#7c9fc2'}"/></svg>`;
function quadroMedalhas(){const n=Object.keys(S.g.m).length,gr=[...new Set(MEDALHAS.map(x=>x.gr))];
  return `<h3 class="medT">Medals: ${n} of ${MEDALHAS.length}</h3>`+gr.map(t=>`<h4>${t}</h4><ul class="meds">${MEDALHAS.filter(x=>x.gr===t).map(x=>{const ok=S.g.m[x.id],[a,b]=ok?[1,1]:x.f();return `<li class="${ok?'sim':''}">${medalha(CORM[t],ok)}<div><b>${x.nome}</b><span>${x.desc}</span>${ok?`<small>Earned ${ok.split('-').reverse().join('/')}</small>`:`<span class="barra"><i style="width:${a/b*100}%"></i></span><small>${a} of ${b}</small>`}</div></li>`}).join('')}</ul>`).join('')}

/* ---------- packs de prémio ---------- */
const nomePr=p=>p.t==='e'?'Choose a generation':p.t==='n'?'Extra pack':`${ger(GERACOES[p.g])} pack`;
function premios(){const g=S?.g,l=g?.pr||[],m=new Map();l.forEach((p,i)=>{const k=p.t+(p.g??'');m.has(k)?m.get(k).n++:m.set(k,{p,i,n:1})});
  const ontem=g&&g.d.u&&dias(g.d.u,hoje())<=1?g.d.n:0,feito=g?.d.u===hoje(),passo=ontem?((ontem-1)%7)+1:0;
  $('bonus').hidden=!g||!!abertos;if(!g||abertos)return;
  $('bonus').innerHTML=(l.length?`<h3>Bonus packs</h3><div class="ops">${[...m.values()].map(({p,i,n})=>`<button data-pr="${i}">${nomePr(p)}${n>1?` ×${n}`:''}</button>`).join('')}</div>`:'')
    +`<p class="seq"><span class="pts" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i class="${i<passo?'on':''}"></i>`).join('')}</span><span>${passo?`Day ${passo} of 7.`:'No streak yet.'} ${feito?(passo===7?'You won a pack from any generation!':'Come back tomorrow.'):'Open a pack today to keep going.'}</span></p>`}
function abrePremio(i){const p=S.g.pr[i];if(!pronto||!p||abertos)return;if(p.t!=='e')return abre(p);
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">Choose a generation</h3><p>The five stickers will come from its teams.</p><div class="ops">${GERACOES.map((g,k)=>{const l=CROMOS.filter(x=>x.e.g===k),f=l.filter(x=>!Q(x.id)).length;return `<button data-ge="${k}">${esc(ger(g))} <small>${f} missing</small></button>`}).join('')}</div>`);
  for(const b of $('dlgC').querySelectorAll('[data-ge]'))b.onclick=e=>{e.stopPropagation();$('dlg').close();abre(p,+b.dataset.ge)}}
function contaSerie(s,d=hoje()){if(s.u===d)return false;s.n=s.u&&dias(s.u,d)===1?s.n+1:1;s.u=d;return true}

/* ---------- desafios da semana ---------- */
const semente=t=>{let h=hash(t)||1;return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296}};
const segunda=()=>{const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const conta=(l,f)=>{const m=new Map();for(const x of l)m.set(f(x),(m.get(f(x))||0)+1);return m},desD=()=>[...new Set([...TATS.values()].map(t=>t.des))];
const noLugar=(m,l)=>l.every((x,k)=>x.pos===TATS.get(m.f).pos[k]),chega=(l,des)=>{const n=des.split('-').map(Number),c=conta(l,x=>x.pos);return(c.get('DF')||0)>=n[0]&&(c.get('MF')||0)>=n.slice(1,-1).reduce((a,b)=>a+b,0)&&(c.get('FW')||0)>=n.at(-1)};
const temGR=l=>l.some(x=>x.pos==='GK');
/* t: texto; v: o onze cumpre; o: argumentos possíveis com os jogadores colados; ok: argumento válido */
const DESAFIOS={
  ger:{t:a=>`11 starters from ${ger(GERACOES[a])}`,v:(l,a)=>l.every(x=>x.e.g===a),o:l=>GERACOES.map((_,k)=>k).filter(k=>{const q=l.filter(x=>x.e.g===k);return q.length>=11&&temGR(q)}),ok:a=>!!GERACOES[a]},
  semouro:{t:()=>'No gold or legendary players',v:l=>l.every(x=>x.r<2),o:l=>{const q=l.filter(x=>x.r<2);return q.length>=11&&temGR(q)?[0]:[]},ok:a=>a===0},
  bronze:{t:()=>'11 bronze starters',v:l=>l.every(x=>x.r===0),o:l=>{const q=l.filter(x=>x.r===0);return q.length>=11&&temGR(q)?[0]:[]},ok:a=>a===0},
  prata:{t:()=>'11 silver starters',v:l=>l.every(x=>x.r===1),o:l=>{const q=l.filter(x=>x.r===1);return q.length>=11&&temGR(q)?[0]:[]},ok:a=>a===0},
  ouros:{t:a=>`At least ${a} gold or legendary players`,v:(l,a)=>l.filter(x=>x.r>1).length>=a,o:l=>[2,4,6,8].filter(n=>l.filter(x=>x.r>1&&x.pos!=='GK').length>=n).slice(-2),ok:a=>[2,4,6,8].includes(a)},
  equipas:{t:()=>'11 starters from 11 different teams',v:l=>new Set(l.map(x=>x.e)).size===11,o:l=>new Set(l.map(x=>x.e)).size>=14?[0]:[],ok:a=>a===0},
  gers:{t:a=>`Players from at least ${a} generations`,v:(l,a)=>new Set(l.map(x=>x.e.g)).size>=a,o:l=>[5,7,9].filter(n=>new Set(l.filter(x=>x.pos!=='GK').map(x=>x.e.g)).size>=n),ok:a=>[5,7,9].includes(a)},
  clube:{t:a=>`At least ${a} players from the same team`,v:(l,a)=>Math.max(...conta(l,x=>x.e).values())>=a,o:l=>{const n=Math.max(0,...conta(l.filter(x=>x.pos!=='GK'),x=>x.e).values());return[3,4,5,7].filter(k=>n>=k).slice(-2)},ok:a=>[3,4,5,7].includes(a)},
  tatica:{t:a=>`A ${a} with everyone in position`,v:(l,a,m)=>TATS.get(m.f).des===a&&noLugar(m,l),o:l=>desD().filter(d=>chega(l,d)),ok:a=>desD().includes(a)}};
const GR='Every challenge needs 11 starters with a goalkeeper in goal.';
const cumpre=(d,m)=>{if(!m||m.t.some(i=>i===null))return false;const l=m.t.map(i=>TODOS[i]);return l[0].pos==='GK'&&DESAFIOS[d.t].v(l,d.a,m)};
/* três desafios possíveis com o que está colado; evita, se der, os que uma equipa já cumpre */
function semana(){const g=S.g,id=segunda();if(g.s?.id===id)return g.s;const l=CROMOS.filter(x=>x.t==='j'&&colado(x.id));if(l.length<11||!temGR(l))return null;
  const r=semente('semana'+id),ts=osTimes(),ops=Object.keys(DESAFIOS).map(t=>{let o=DESAFIOS[t].o(l).map(a=>({t,a,f:false}));const n=o.filter(d=>!ts.some(m=>cumpre(d,m)));return{facil:!n.length,o:n.length?n:o,k:r()}}).filter(x=>x.o.length).sort((a,b)=>a.facil-b.facil||a.k-b.k);
  if(ops.length<3)return null;g.s={id,l:ops.slice(0,3).map(x=>x.o[r()*x.o.length|0]),p:false};sozinho(gravaS);return g.s}
/* contam no fim de um jogo, com o onze e a tática do pontapé de saída; ganhar não é preciso */
const porFazer=m=>{const s=pronto&&S.g?semana():null;return s?s.l.filter(d=>!d.f&&cumpre(d,m)):[]};
function entrega(m){const l=porFazer(m),s=S.g.s;let packs=false;for(const d of l)d.f=true;if(l.length&&s.l.every(x=>x.f)&&!s.p){s.p=packs=true;S.g.pr.push({t:'n'},{t:'n'})}return{l:l.map(d=>DESAFIOS[d.t].t(d.a)),packs}}
function desafios(m){const s=pronto&&S.g?semana():null;$('dLista').innerHTML=!pronto?'':!s?'<p>Glue at least 11 players, including a goalkeeper, to unlock the weekly challenges.</p>'
  :`<p>${s.p?'All done. New challenges arrive on Monday.':`Play a full match with a team that meets a challenge to complete it. Win or lose, it counts. Complete the three for 2 extra packs. ${GR}`}</p><ul>${s.l.map(d=>{const ok=!d.f&&cumpre(d,m);return `<li class="${d.f?'feito':''}"><span>${esc(DESAFIOS[d.t].t(d.a))}</span>${d.f?'<b>Done</b>':ok?`<a class="b v lk" href="#match">Ready: play a match</a>`:`<small>${m?'This team doesn’t meet it yet':'Create a team'}</small>`}</li>`}).join('')}</ul>`}

/* ---------- equipa do dia: a mesma em todo o lado; não se repete antes de passarem todas ---------- */
function equipaDia(d=hoje()){const n=dias('2026-01-01',d),c=Math.floor(n/EQ.length),r=semente('dia'+c),l=EQ.map((_,i)=>i);for(let i=l.length-1;i>0;i--){const j=r()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return EQ[l[n-c*EQ.length]]}

/* ---------- jogo ---------- */
/* a força vem só da avaliação do jogador (57 a 99); a raridade não conta */
const forca=x=>64+(x.val-70)*.66,GASTA={GK:.08,DF:.44,MF:.58,FW:.52},MAXSUB=5;
const novoJ=(x,role)=>({x,role,en:100});
const vale=j=>forca(j.x)*(j.x.pos===j.role?1:j.role==='GK'||j.x.pos==='GK'?.55:.87)*(.66+.34*j.en/100);
const linhaJ={FW:[1,.35,.05],MF:[.4,1,.4],DF:[.08,.3,1]};
function medeT(l){const o=[0,0,0];let gk=30;for(const j of l){const v=vale(j);if(j.role==='GK')gk=v;else linhaJ[j.role].forEach((p,k)=>o[k]+=p*v)}return{at:o[0],me:o[1],de:o[2],gk}}
const pesa=(l,f)=>{const p=l.map(f);let r=Math.random()*p.reduce((s,v)=>s+v,0),k=0;while(k<l.length-1&&(r-=p[k])>0)k++;return l[k]};
/* um minuto; devolve null, {casa, tipo:'corte', j: quem cortou} ou {casa, tipo:'golo'|'defesa'|'fora', j, p: quem passou ou null}; casa = a equipa que atacava */
function minuto(a,b){for(const l of[a,b])for(const j of l)j.en=Math.max(0,j.en-GASTA[j.role]);
  if(Math.random()>.34)return null;const A=medeT(a),B=medeT(b),ma=A.me**1.7,mb=B.me**1.7,casa=Math.random()<ma/(ma+mb),[x,y,l]=casa?[A,B,a]:[B,A,b];
  if(Math.random()>Math.min(.85,.45*(x.at/y.de/.69)**1.6))return{casa,tipo:'corte',j:pesa((casa?b:a).filter(j=>j.role!=='GK'),j=>vale(j)*{DF:1,MF:.6,FW:.15}[j.role])};
  const c=l.filter(j=>j.role!=='GK'),p=c.map(j=>vale(j)*{FW:1,MF:.35,DF:.08}[j.role]);let r=Math.random()*p.reduce((s,v)=>s+v,0),k=0;while(k<c.length-1&&(r-=p[k])>0)k++;
  const j=c[k],g=Math.min(.6,.25*(vale(j)/y.gk)**1.6);return{casa,j,p:Math.random()<.8?pesa(l.filter(q=>q!==j),q=>vale(q)*{FW:.6,MF:1,DF:.35,GK:.04}[q.role]):null,tipo:Math.random()<g?'golo':Math.random()<.6?'defesa':'fora'}}
let J=null,tJ=0,rapido=false;
/* ---------- exibições: J.st=[a minha equipa, a outra], cada uma {id: o que o jogador fez} ----------
   g, a: minutos dos golos e assistências; pc: passes para remate; rb: remates à baliza; fo: para fora; pt, pk: passes tentados e certos; du, dw: duelos e duelos ganhos;
   co: cortes; de: defesas; fl: faltas; so: golos sofridos em campo. J.tm=[minha, outra]: {po: posse, ct: cantos} */
const linhaE=(lado,j,sub=false)=>J.st[lado].get(j.x.id)||J.st[lado].set(j.x.id,{x:j.x,lado,role:j.role,sub,m:0,g:[],a:[],pc:0,rb:0,fo:0,pt:0,pk:0,du:0,dw:0,co:0,de:0,fl:0,so:0}).get(j.x.id);
function regista(v){const m=v.casa?0:1,o=1-m,l=[J.a,J.b];for(const k of[0,1])for(const j of l[k]){const e=linhaE(k,j,J.min>1);e.m++;e.role=j.role}joga(l);if(!v.tipo)return;
  if(v.tipo==='corte'){linhaE(o,v.j).co++;if(Math.random()<.18)J.tm[m].ct++;return}const e=linhaE(m,v.j),p=v.p&&linhaE(m,v.p);
  if(v.tipo==='golo'){e.g.push(J.min);p?.a.push(J.min);for(const j of l[o])linhaE(o,j).so++}
  else{if(p)p.pc++;if(v.tipo==='defesa'){e.rb++;linhaE(o,l[o].find(j=>j.role==='GK')).de++;if(Math.random()<.4)J.tm[m].ct++}else e.fo++}}
/* o resto do minuto: posse, passes, duelos e faltas. Não mexe no resultado, mas depende da qualidade e da energia de quem está em campo */
function joga(l){const A=medeT(l[0]),B=medeT(l[1]),ma=A.me**1.7,q=Math.max(.15,Math.min(.85,ma/(ma+B.me**1.7)+(Math.random()-.5)*.3)),med=[...l[0],...l[1]].reduce((s,j)=>s+vale(j),0)/22;
  for(const k of[0,1]){const s=k?1-q:q;J.tm[k].po+=s;for(let n=Math.round(s*9+Math.random());n>0;n--){const j=pesa(l[k],j=>({GK:.5,DF:1,MF:1.35,FW:.75})[j.role]),e=linhaE(k,j);e.pt++;if(Math.random()<Math.max(.55,Math.min(.95,.82+(vale(j)/med-1)*.35)))e.pk++}}
  for(let n=Math.random()<.5?1:2;n>0;n--){const k=Math.random()<q?0:1,at=pesa(l[k],j=>({GK:0,DF:.3,MF:1,FW:1.1})[j.role]),df=pesa(l[1-k],j=>({GK:0,DF:1.1,MF:1,FW:.3})[j.role]),x=linhaE(k,at),y=linhaE(1-k,df),a=vale(at)**2,d=vale(df)**2,ga=Math.random()<a/(a+d);x.du++;y.du++;(ga?x:y).dw++;if(Math.random()<.16)(ga?y:x).fl++}}
/* a nota parte de 6 e soma estas parcelas: [nome, valor mostrado, efeito]. Uma baliza a zero (60 minutos em campo) vale o mesmo que um golo para guarda-redes e defesas.
   Sofrer golos pesa em quem defende; ficar em branco pesa em quem ataca */
const GOLO=1.1;
function partes(e){const meus=J.g[e.lado],seus=J.g[1-e.lado],p=[],mais=(n,v,f)=>p.push([n,v,f]),R=e.role,atras=R==='GK'||R==='DF',d=Math.sign(meus-seus);
  mais('Minutes',e.m,0);if(e.g.length||R!=='GK')mais('Goals',e.g.length,e.g.length*GOLO);if(e.a.length||R!=='GK')mais('Assists',e.a.length,e.a.length*.65);
  if(R!=='GK'||e.pc)mais('Chances created',e.pc,e.pc*(R==='MF'?.22:.12));if(R!=='GK'||e.rb+e.fo)mais('Shots on target',`${e.rb+e.g.length} of ${e.rb+e.fo+e.g.length}`,e.rb*.1-e.fo*.2);
  mais('Passes completed',e.pt?`${e.pk} of ${e.pt}`:'0',e.pk*.01-(e.pt-e.pk)*.045);if(R!=='GK'||e.du)mais('Duels won',`${e.dw} of ${e.du}`,(2*e.dw-e.du)*.12);
  if(R!=='GK'||e.co)mais('Interceptions',e.co,e.co*(R==='DF'?.4:.3));if(R==='GK')mais('Saves',e.de,e.de*.25);mais('Fouls',e.fl,-e.fl*.1);
  if(atras){if(e.so)mais('Goals conceded',e.so,-e.so*(R==='GK'?.38:.25));if(!seus&&e.m>=60)mais('Clean sheet','Yes',GOLO)}
  else if(!meus&&e.m>=60)mais('Team without a goal','Yes',R==='FW'?-.6:-.3);
  if(J.fim&&d)mais(d>0?'Win':'Defeat','Yes',d*.3);return p}
const nota=e=>Math.round(Math.max(1,Math.min(10,partes(e).reduce((s,x)=>s+x[2],6)))*10)/10;
const todasE=()=>J.st.flatMap(l=>[...l.values()]),ordE=(a,b)=>nota(b)-nota(a)||b.g.length-a.g.length||b.a.length-a.a.length||b.m-a.m;
const corN=n=>n>=10?'n10':n>=8?'n8':n>=7?'n7':n>=6?'n6':'n5',nt=n=>n.toFixed(1).replace('10.0','10'),icBola='<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="Goal"><circle cx="12" cy="12" r="10.500" fill="#fff" stroke="#0b2a52" stroke-width="2"/><path d="M12 7.500l4.300 3.100-1.600 5H9.300l-1.600-5ZM12 2v5.500M21.500 9.500l-5.200 1.100M18 20l-3.300-4.400M6 20l3.300-4.400M2.500 9.500l5.200 1.100" fill="#0b2a52" stroke="#0b2a52" stroke-width="1.500"/></svg>',
  icPasse='<svg class="ic" viewBox="0 0 24 24" role="img" aria-label="Assist"><circle cx="12" cy="12" r="11" fill="#0b2a52" stroke="#fff" stroke-width="1.500"/><path d="M5 15.500V9l4 .2 2.200 2.600 5.800 1.400q2 .6 2 2.300Z" fill="#ffc93c"/><path d="M6.500 17.800h.1M10 17.800h.1M13.500 17.800h.1M17 17.800h.1" stroke="#ffc93c" stroke-width="2.200" stroke-linecap="round"/></svg>';
const fez=e=>!e?'':[[icBola,e.g.length],[icPasse,e.a.length]].map(([i,n])=>n>3?`<span>${i}<b>${n}</b></span>`:i.repeat(n)).join('');
/* quem marcou e assistiu, por baixo do resultado: uma linha por golo (só pode haver um por minuto) */
function marcaram(k){const l=[...J.st[k].values()];return l.flatMap(e=>e.g.map(m=>({e,m,p:l.find(q=>q.a.includes(m))}))).sort((a,b)=>a.m-b.m).map(({e,m,p})=>`<li><span class="go">${icBola}${esc(e.x.nome)} ${m}’</span>${p?` <span class="go as">${icPasse}${esc(p.x.nome)}</span>`:''}</li>`).join('')}
const golosH=()=>todasE().some(e=>e.g.length)?[0,1].map(k=>`<ul>${marcaram(k)}</ul>`).join(''):'';
const mvp=()=>todasE().sort(ordE)[0];
/* valores junto de cada carta */
const sinais=j=>{const e=J.st[0].get(j.x.id);return !e||!J.min?'':`<span class="nt ${corN(nota(e))}">${nt(nota(e))}</span><span class="fez">${fez(e)}</span>${J.fim&&mvp()===e?'<span class="mvp" role="img" aria-label="Man of the match">★</span>':''}`};
function notasH(){const t=mvp();return `<h3>Player ratings</h3><p class="nota">Tap a player to see their stats.</p><div class="nts">${[0,1].map(k=>`<div><h4>${esc(k?J.e.nome:J.nome)}</h4><ol>${[...J.st[k].values()].sort(ordE).map(e=>`<li><button type="button" data-r="${k},${e.x.id}" aria-label="${esc(e.x.nome)}, ${nt(nota(e))}, see stats"><span class="nt ${corN(nota(e))}">${nt(nota(e))}</span><span class="nm">${esc(e.x.nome)}${J.fim&&e===t?' <i class="mvp" role="img" aria-label="Man of the match">★</i>':''}<small>${POS[e.role]}${e.sub?', sub':''}</small></span><span class="fez">${fez(e)}</span></button></li>`).join('')}</ol></div>`).join('')}</div>`}
/* estatísticas de um jogador: cada valor com o efeito que teve na nota */
const efeito=f=>{const n=Math.round(f*10)/10;return n?`<i class="${n>0?'sobe':'desce'}">${n>0?'+':'−'}${Math.abs(n).toFixed(1)}</i>`:''};
const quadroE=e=>`<dl class="qE">${partes(e).map(([n,v,f])=>`<div><dt>${n}</dt><dd>${v}${efeito(f)}</dd></div>`).join('')}</dl><p class="nota" style="margin-top:8px">Everyone starts at 6. The small numbers show what each stat added or took away.</p>`;
function fichaE(e,volta){abreD(`<div class="spH">${cromoO(e.x)}<div><h3 tabindex="-1" autofocus style="outline:0">${esc(e.x.nome)}</h3><p>${POS[e.role]}, ${esc(e.lado?J.e.nome:J.nome)}</p><p>Overall ${e.x.val}</p><p class="lnE"><span class="nt ${corN(nota(e))}">${nt(nota(e))}</span><span class="fez">${fez(e)}</span>${J.fim&&mvp()===e?'<span class="mvp" role="img" aria-label="Man of the match">★</span>':''}</p></div></div>${quadroE(e)}${volta?'<button type="button" class="b c" id="eqV">Back to team stats</button>':''}`);if(volta)$('eqV').onclick=x=>{x.stopPropagation();equipaE()}}
/* estatísticas das duas equipas */
function linhasT(){const s=k=>{const l=[...J.st[k].values()],t=f=>l.reduce((n,e)=>n+f(e),0),g=J.g[k],pt=t(e=>e.pt),pk=t(e=>e.pk);return{g,po:J.tm[k].po,rb:t(e=>e.rb)+g,re:t(e=>e.rb+e.fo)+g,pc:t(e=>e.pc+e.a.length),pt,pk,dw:t(e=>e.dw),co:t(e=>e.co),de:t(e=>e.de),ct:J.tm[k].ct,fl:t(e=>e.fl)}},a=s(0),b=s(1),pa=a.po+b.po?Math.round(a.po/(a.po+b.po)*100):50,pc=x=>x.pt?Math.round(x.pk/x.pt*100):0;
  return[['Possession',pa,100-pa,'%'],['Shots',a.re,b.re],['Shots on target',a.rb,b.rb],['Chances created',a.pc,b.pc],['Passes',a.pt,b.pt],['Pass accuracy',pc(a),pc(b),'%'],['Duels won',a.dw,b.dw],['Interceptions',a.co,b.co],['Saves',a.de,b.de],['Corners',a.ct,b.ct],['Fouls',a.fl,b.fl]]}
function equipaE(){if(!J)return;if(!J.fim&&!J.para){J.para=true;clearTimeout(tJ);jogo();$('dlg').addEventListener('close',()=>{if(J&&!J.fim&&!J.meio&&vista()==='match'){J.para=false;corre();jogo()}},{once:true})}
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">Team stats</h3><div class="tE"><p class="tEc"><b>${esc(J.nome)}</b><span>${J.g[0]} : ${J.g[1]}</span><b>${esc(J.e.nome)}</b></p>${linhasT().map(([n,a,b,u=''])=>`<div><p><b>${a}${u}</b><span>${n}</span><b>${b}${u}</b></p><span class="tEb" aria-hidden="true"><i style="width:${a+b?a/(a+b)*100:50}%"></i></span></div>`).join('')}</div>${notasH()}`);
  for(const b of $('dlgC').querySelectorAll('[data-r]'))b.onclick=e=>{e.stopPropagation();const[l,i]=b.dataset.r.split(',').map(Number);fichaE(J.st[l].get(i),true)}}
/* conquistas do jogo: contagens em S.g.c; S.g.mv e S.g.pf = {id do cromo: vezes homem do jogo / nota 10} */
function contaJogo(){const c=S.g.c,l=[...J.st[0].values()],[a,b]=J.g,t=mvp(),mais=(o,i)=>o[i]=Math.min(1e6,(o[i]||0)+1);c.gl+=a;c.as+=l.reduce((n,e)=>n+e.a.length,0);if(!b)c.cs++;if(a-b>=5)c.g5++;if(a>b&&J.perdia)c.vr++;
  if(l.some(e=>e.g.length>1))c.bi++;for(const e of l){if(e.g.length>=3)c.ht++;if(e.g.length&&e.sub)c.sb++;if(e.g.length&&e.x.pos==='DF')c.gd++;if(nota(e)>=10)mais(S.g.pf,e.x.id)}if(J.a.every(j=>nota(J.st[0].get(j.x.id))>=6.5))c.n7++;if(t&&!t.lado)mais(S.g.mv,t.x.id)}
const FRASE={golo:[n=>`GOAL! ${n} scores!`,n=>`GOAL! ${n} finds the net!`,n=>`GOAL! What a strike by ${n}!`],defesa:[(n,k)=>`${n} shoots, but ${k} saves it.`,(n,k)=>`Great stop by ${k} to deny ${n}.`],fora:[n=>`${n} shoots wide.`,n=>`${n} hits it over the bar.`,n=>`${n} hits the post!`]};
const umaDe=l=>l[Math.random()*l.length|0],prontos=()=>osTimes().map((m,k)=>({m,k})).filter(({m})=>m.t.every(i=>i!==null));
function comeca(k){const m=osTimes()[k];if(!m||m.t.some(i=>i===null)||J&&!J.fim)return;const d=hoje(),e=equipaDia(d),r=escala(e),pos=TATS.get(TATICAS[e.k]).pos;
  J={d,e,m,m0:m,nome:m.n||`Team ${k+1}`,min:0,g:[0,0],sub:0,bA:m.b.map(i=>i),a:m.t.map((i,q)=>novoJ(TODOS[i],TATS.get(m.f).pos[q])),b:r.onze.map((x,q)=>novoJ(x,pos[q])),bB:e.cromos.filter(x=>x.t==='j'&&!r.onze.includes(x)),log:[],st:[new Map(),new Map()],tm:[{po:0,ct:0},{po:0,ct:0}],perdia:false,para:false,meio:false,fim:false,oculto:0};
  for(const k of[0,1])for(const j of[J.a,J.b][k])linhaE(k,j);diz('Kick-off!');corre();jogo();if(innerWidth<=820)$('jogoC').scrollIntoView();else scrollTo(0,0)}
const diz=(t,c='')=>{J.log.unshift([J.min,t,c]);J.log.length=Math.min(J.log.length,60)};
function corre(){clearTimeout(tJ);if(J&&!J.para&&!J.fim)tJ=setTimeout(anda,rapido?90:330)}
function pausa(p=true){if(!J||J.fim)return;J.para=p;if(!p)J.meio=false;corre();jogo()}
function passo(){J.min++;const v=minuto(J.a,J.b);regista(v||{});if(v&&v.tipo!=='corte'){const gk=(v.casa?J.b:J.a).find(j=>j.role==='GK').x.nome;if(v.tipo==='golo'){J.g[v.casa?0:1]++;if(J.g[1]>J.g[0])J.perdia=true;ruido(.3,1200,.6)}diz(umaDe(FRASE[v.tipo])(v.j.x.nome,gk)+(v.tipo==='golo'&&v.p?` Assist: ${v.p.x.nome}.`:''),v.tipo==='golo'?(v.casa?'nos':'eles'):'')}
  if([60,70,80].includes(J.min)&&J.bB.length){const c=J.b.filter(j=>j.role!=='GK').sort((p,q)=>p.en-q.en).find(j=>J.bB.some(x=>x.pos===j.role));if(c){const i=J.bB.findIndex(x=>x.pos===c.role),x=J.bB.splice(i,1)[0];diz(`${J.e.nome}: ${x.nome} on for ${c.x.nome}.`);c.x=x;c.en=100}}
  if(J.min===45){J.para=J.meio=true;diz('Half-time.')}if(J.min>=90)acaba()}
function anda(){if(!J||J.para||J.fim)return;if(document.hidden||vista()!=='match'){J.para=true;return jogo()}passo();corre();if(J.para||J.fim||!$('jPausa'))return jogo();
  /* a correr só muda o necessário, para os botões nunca falharem um toque */
  const o=$('jogoC');o.querySelector('.pl b').textContent=`${J.g[0]} : ${J.g[1]}`;const e=`${J.min}’`;o.querySelector('.est2').textContent=e;o.querySelector('.barra i').style.width=J.min/90*100+'%';o.querySelector('.rel').innerHTML=relato();
  o.querySelectorAll('[data-j]').forEach(b=>{const j=J.a[+b.dataset.j],i=b.querySelector('.en i');i.style.width=j.en+'%';i.style.background=corEn(j.en);b.querySelector('.sin').innerHTML=sinais(j)});
  const m=o.querySelector('.golos'),h=golosH();if(m.dataset.n!=J.g.join()){m.dataset.n=J.g.join();m.innerHTML=h;cabe()}}
/* telemóvel: o que os marcadores ocupam sai do tamanho das cartas, para o onze e o banco continuarem no ecrã */
const cabe=()=>{const o=$('jogoC'),m=o.querySelector('.golos');$('match').style.setProperty('--gl',(m&&!J?.fim?m.offsetHeight:0)+'px')};
const relato=()=>J.log.map(([m,t,c])=>`<li class="${c}"><b>${m}’</b> ${esc(t)}</li>`).join(''),corEn=n=>n>66?'#6fd08c':n>40?'#ffc93c':'#ff7a4d';
function acaba(){J.fim=true;const[a,b]=J.g,g=S.g,ganhou=a>b;diz('Full-time.');g.c.jg++;contaJogo();
  if(ganhou){g.c.vit++;ganhaS();if(contaSerie(g.v,J.d)&&!g.vg.includes(J.e.g))g.vg.push(J.e.g);
    if(g.o!==J.d){g.o=J.d;const l=J.e.cromos,f=l.filter(x=>!Q(x.id)),x=umaDe(f.length?f:l);J.pr=x;J.prNovo=f.length>0;poeQ(x.id,Q(x.id)+1)}}
  J.des=entrega(J.m0);grava();chapa()}
/* vitória: conta para o Superstar de cada jogador que esteve em campo, uma vez por dia */
function ganhaS(){const em=new Set([...J.m0.t,...J.a.map(j=>j.x.id)]),d=hoje();for(const x of SUPS)if(S.sd[x.s]!==d&&(em.has(x.id)||x.base.some(b=>em.has(b.id)))){S.sv[x.s]=Math.min(99,(S.sv[x.s]||0)+1);S.sd[x.s]=d}}
function trocaJ(k){if(!J||J.fim)return;J.para=true;corre();jogo();const j=J.a[k],livres=J.bA.filter(i=>i!==null).map(i=>TODOS[i]),pode=J.sub<MAXSUB&&livres.length;
  const bt=(x,at,en)=>`<button type="button" ${at}>${cromoO(x)}<small>${POS[x.pos]}${en==null?'':`, ${Math.round(en)}% energy`}</small></button>`;
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">${esc(j.x.nome)}</h3><p>Overall ${j.x.val}. ${POS[j.role]} spot, ${Math.round(j.en)}% energy.${j.x.pos===j.role?'':` Out of position: ${POS[j.x.pos].toLowerCase()}.`}</p>${J.min?`<p class="lnE"><span class="nt ${corN(nota(linhaE(0,j)))}">${nt(nota(linhaE(0,j)))}</span><span class="fez">${fez(linhaE(0,j))}</span></p>${quadroE(linhaE(0,j))}`:''}${pode?`<h4>Bring on (${MAXSUB-J.sub} left)</h4><div class="esc">${livres.map(x=>bt(x,`data-en="${x.id}"`)).join('')}</div>`:'<h4>No substitutions left</h4>'}<h4>Switch places with</h4><div class="esc">${J.a.map((q,i)=>i===k?'':bt(q.x,`data-tr="${i}"`,q.en)).join('')}</div>`);
  $('dlgC').onclick=e=>{const b=e.target.closest('[data-en],[data-tr]');if(!b)return;e.stopPropagation();$('dlgC').onclick=null;$('dlg').close();if(!J||J.fim)return;
    if(b.dataset.en){const i=+b.dataset.en,q=J.bA.indexOf(i);if(q<0||J.sub>=MAXSUB)return;entraJ(q,j)}
    else{const q=J.a[+b.dataset.tr];[j.x,q.x]=[q.x,j.x];[j.en,q.en]=[q.en,j.en]}jogo()}}
/* tocar num suplente: escolher quem sai */
function entraJ(q,j){const x=TODOS[J.bA[q]];J.bA[q]=null;J.sub++;diz(`${J.nome}: ${x.nome} on for ${j.x.nome}.`);j.x=x;j.en=100;linhaE(0,j,J.min>0)}
function trocaB(q){if(!J||J.fim||J.sub>=MAXSUB||J.bA[q]==null)return;J.para=true;corre();jogo();const x=TODOS[J.bA[q]];
  abreD(`<h3 tabindex="-1" autofocus style="outline:0">Bring on ${esc(x.nome)}</h3><p>${POS[x.pos]}. ${MAXSUB-J.sub} substitutions left. Choose who comes off.</p><div class="esc">${J.a.map((j,i)=>`<button type="button" data-s="${i}">${cromoO(j.x)}<small>${POS[j.role]}, ${Math.round(j.en)}% energy</small></button>`).join('')}</div>`);
  $('dlgC').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;e.stopPropagation();$('dlgC').onclick=null;$('dlg').close();if(!J||J.fim||J.sub>=MAXSUB||J.bA[q]==null)return;entraJ(q,J.a[+b.dataset.s]);jogo()}}
function tatJ(f){if(!J||J.fim||!TATS.has(f))return;const en=new Map(J.a.map(j=>[j.x.id,j.en])),m={f:J.m.f,t:J.a.map(j=>j.x.id)};mudaTat(m,f);J.m={...J.m,f};J.a=m.t.map((i,q)=>({x:TODOS[i],role:TATS.get(f).pos[q],en:en.get(i)}));J.para=true;diz(`${J.nome} switch to ${TATS.get(f).des}.`);corre();jogo()}
function jogo(){if(vista()!=='match')return;const o=$('jogoC');if(!pronto){o.innerHTML='';return}
  if(!J){const e=equipaDia(),l=prontos(),r=escala(e),t=TATS.get(TATICAS[e.k]).des,ja=S.g.o===hoje();if(!l.some(x=>x.k===kJ))kJ=(l.find(x=>x.k===ti)||l[0])?.k??-1;
    o.innerHTML=`<div class="painel dia"><p class="selo-ex">Team of the day</p><div class="tit"><span class="brs">${brasao(e)}</span><h2>${esc(e.nome)}</h2></div><p>${esc(ger(GERACOES[e.g]))}. Plays ${t}.</p><p class="rar">${chapaO(r.onze)}</p><p><b>${ja?'You already won today’s sticker. Play again for fun and medals.':`Your first win today earns ${e.cromos.some(x=>!Q(x.id))?'a sticker you’re missing':'a random sticker'} from this team.`}</b></p>
      ${l.length?`<label for="jT">Your team <select id="jT">${l.map(({m,k})=>`<option value="${k}" ${k===kJ?'selected':''}>${esc(m.n||`Team ${k+1}`)} (${TATS.get(m.f).des})</option>`).join('')}</select></label>${(m=>m.e===null&&m.k===null?'':`<div class="jCT">${[m.e,m.k].filter(i=>i!==null).map(i=>`<span>${cromo(TODOS[i])}</span>`).join('')}</div>`)(osTimes()[kJ])}<p class="rar">${chapaO(osTimes()[kJ].t.map(i=>TODOS[i]))}</p>${(d=>d.length?`<div class="dj"><p>Finishing this match completes:</p>${d.map(x=>`<b>${esc(DESAFIOS[x.t].t(x.a))}</b>`).join('')}</div>`:'')(porFazer(osTimes()[kJ]))}<button class="b v" id="jVai">Kick off</button><p class="nota">Overall ratings, players in position and tactics decide the match. Tired players get weaker, so bring five substitutes.</p>`:'<p>You need a team with 11 starters to play.</p><a class="b v lk" href="#team">Go to My Team</a>'}</div>`;
    if(l.length){$('jT').onchange=e=>{kJ=+e.target.value;jogo()};$('jVai').onclick=()=>comeca(kJ)}return}
  const T=TATS.get(J.m.f),est=J.fim?(J.g[0]>J.g[1]?'You win!':J.g[0]<J.g[1]?'You lose':'Draw'):J.meio?'Half-time':J.para?'Paused':`${J.min}’`;let k=0;
  o.innerHTML=`<div class="painel placar"><div class="pl"><span>${J.m.e===null||J.m.e===undefined?'':`<i class="brp">${brasao(TODOS[J.m.e].e)}</i>`}${esc(J.nome)}</span><b>${J.g[0]} : ${J.g[1]}</b><span><i class="brp">${brasao(J.e)}</i>${esc(J.e.nome)}</span></div><div class="golos" data-n="${J.g}">${golosH()}</div><p class="est2" role="status">${est}</p><div class="barra"><i style="width:${J.min/90*100}%"></i></div>
    <div class="acoes">${J.fim?'<button class="b v" id="jOutra">Back to the team of the day</button><button class="b" id="jEst">Team stats</button>':`<button class="b v" id="jPausa">${J.meio?'Start second half':J.para?(J.min?'Resume':'Start'):'Pause'}</button><button class="b" id="jRap" aria-pressed="${rapido}">${rapido?'Normal speed':'Faster'}</button><button class="b" id="jEst">Stats</button>`}</div>
    ${J.fim?(e=>`<div class="homem">${cromoO(e.x)}<div><p>Man of the match</p><h3>${esc(e.x.nome)}</h3><p>${esc(e.lado?J.e.nome:J.nome)}</p><p><span class="nt ${corN(nota(e))}">${nt(nota(e))}</span><span class="fez">${fez(e)}</span></p></div></div>`)(mvp()):''}${J.fim&&J.des?.l.length?`<div class="dj"><p>${J.des.packs?'All weekly challenges done! You won 2 extra packs.':J.des.l.length>1?'Weekly challenges complete':'Weekly challenge complete'}</p>${J.des.l.map(x=>`<b>${esc(x)}</b>`).join('')}</div>`:''}${J.fim&&J.pr?`<div class="ganho"><p><b>${J.prNovo?'You won a new sticker!':'You won a sticker!'}</b></p>${cromo(J.pr)}${legenda(J.pr)}${J.prNovo?`<button class="b v" id="jCola">Go and glue</button>`:''}</div>`:''}</div>
   <div class="w"><div class="jg"><div class="lado"><div class="ficha">${J.fim?'':`<label>Tactic <select id="jTat">${$('tTat').innerHTML}</select></label><p>${MAXSUB-J.sub} substitutions left. Tap a player or a substitute to make a change, or hold and drag to swap places.</p>`}${J.fim?notasH():''}<h3>Commentary</h3><ol class="rel">${relato()}</ol></div></div>
   <div class="jc"><div id="jCampo">${campoS}<div id="jLinhas">${T.lin.map(({n,larga})=>`<div class="linha${larga?' larga':''}${n>4?' cheia':''}">${Array.from({length:n},()=>{const j=J.a[k];return `<button class="lugar${j.x.pos===j.role?'':' fora'}" data-j="${k++}" aria-label="${esc(j.x.nome)}, ${Math.round(j.en)}% energy">${cromoO(j.x)}<span class="en"><i style="width:${j.en}%;background:${corEn(j.en)}"></i></span><span class="sin">${sinais(j)}</span></button>`}).join('')}</div>`).join('')}</div></div>
    <div class="ficha banco5"><h3>Bench</h3><div id="jBanco" class="sup">${J.bA.map((i,q)=>i===null?'<span class="lugar vz usado" aria-label="Empty"></span>':`<button class="lugar" data-b="${q}" ${J.fim||J.sub>=MAXSUB?'disabled':''} aria-label="${esc(TODOS[i].nome)}, substitute">${cromoO(TODOS[i])}</button>`).join('')}</div></div></div></div></div>`;
  cabe();$('jEst').onclick=equipaE;if(J.fim){$('jOutra').onclick=()=>{J=null;jogo();scrollTo(0,0)};if($('jCola'))$('jCola').onclick=()=>{const i=J.pr.id;J=null;vaiPara(i)}}
  else{$('jTat').value=J.m.f;$('jTat').onfocus=$('jTat').onpointerdown=()=>{if(!J.para){J.para=true;clearTimeout(tJ);$('jPausa').textContent='Resume'}};$('jTat').onchange=e=>tatJ(e.target.value);$('jPausa').onclick=()=>pausa(!J.para);$('jRap').onclick=()=>{rapido=!rapido;corre();jogo()}}}
let kJ=-1;const campoS=[...$('campo').querySelectorAll('svg')].map(x=>x.outerHTML).join('');
$('jogoC').addEventListener('click',e=>{const b=e.target.closest('[data-j],[data-b],[data-r]');if(!b||!J)return;if(b.dataset.r){const[l,i]=b.dataset.r.split(',').map(Number);fichaE(J.st[l].get(i))}else if(b.dataset.j)J.fim?fichaE(J.st[0].get(J.a[+b.dataset.j].x.id)):trocaJ(+b.dataset.j);else trocaB(+b.dataset.b)});
/* ---------- arrastar cartas: no My Team e no jogo. Rato: arrasta logo; toque: segurar um instante, para o deslizar da página continuar a funcionar ---------- */
{let a=null,calar=0;const SEL='#tLinhas .lugar,#tBanco .lugar,#jLinhas .lugar,#jBanco .lugar';
 const onde=b=>b.closest('#team')?{z:b.dataset.z,p:+b.dataset.p}:b.dataset.j!=null?{z:'j',p:+b.dataset.j}:b.dataset.b!=null?{z:'b',p:+b.dataset.b}:null;
 /* carta por baixo do dedo, ou a mais próxima a menos de meia carta */
 const alvo=(x,y)=>{let m=null,d=1e9;for(const b of a.zona.querySelectorAll(SEL)){if(b===a.b||!onde(b))continue;const q=b.getBoundingClientRect(),e=Math.hypot(Math.max(q.left-x,0,x-q.right),Math.max(q.top-y,0,y-q.bottom));if(e<d&&e<q.width/2){d=e;m=b}}return m};
 const poe=()=>{a.f.style.transform=`translate(${a.x-a.dx}px,${a.y-a.dy}px) scale(1.12)`;const m=alvo(a.x,a.y);if(m!==a.m){a.m?.classList.remove('alvo');m?.classList.add('alvo');a.m=m}};
 const pega=()=>{clearTimeout(a.t);const q=a.b.getBoundingClientRect();a.on=true;a.dx=a.x0-q.left;a.dy=a.y0-q.top;a.f=document.createElement('div');a.f.className='voa';a.f.style.width=q.width+'px';a.f.innerHTML=a.b.querySelector('.cromo').outerHTML;document.body.append(a.f);a.b.classList.add('saiu');document.body.classList.add('arrasta');
  if(a.jogo){a.corria=!J.para;J.para=true;clearTimeout(tJ)}try{if(a.toque)navigator.vibrate?.(12)}catch{}
  const roda=()=>{if(!a?.on)return;const v=a.y>innerHeight-46?7:a.y<46?-7:0;if(v){scrollBy(0,v);poe()}requestAnimationFrame(roda)};roda();poe()};
 const larga=ok=>{if(!a)return;clearTimeout(a.t);const g=a;a=null;if(!g.on)return;if(g.mexeu)calar=performance.now()+400;g.f.remove();g.b.classList.remove('saiu');g.m?.classList.remove('alvo');document.body.classList.remove('arrasta');
  const de=onde(g.b),p=ok&&g.m?onde(g.m):null;
  if(!g.jogo){if(p)gravaTime(l=>{const m=l[ti];[m[de.z][de.p],m[p.z][p.p]]=[m[p.z][p.p],m[de.z][de.p]]});return}
  if(!J)return;if(p&&!J.fim){if(de.z==='j'&&p.z==='j'){const x=J.a[de.p],y=J.a[p.p];[x.x,y.x]=[y.x,x.x];[x.en,y.en]=[y.en,x.en]}
   else if(de.z!==p.z){const q=de.z==='b'?de.p:p.p,j=J.a[de.z==='j'?de.p:p.p];if(J.sub>=MAXSUB)recado('No substitutions left');else if(J.bA[q]!=null)entraJ(q,j)}}
  if(g.corria)J.para=false;corre();if(g.mexeu)jogo()};
 addEventListener('pointerdown',e=>{if(a){larga(false);return}const b=e.target.closest?.(SEL);if(!b||e.button||!e.isPrimary||!b.querySelector('.cromo')||!onde(b)||b.disabled)return;const jogo=!!b.closest('#match');if(jogo&&(!J||J.fim))return;
  a={b,zona:b.closest('section'),jogo,id:e.pointerId,toque:e.pointerType!=='mouse',x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,on:false,m:null};if(a.toque)a.t=setTimeout(()=>{if(a&&a.b.isConnected)pega();else a=null},220)});
 addEventListener('pointermove',e=>{if(!a||e.pointerId!==a.id)return;a.x=e.clientX;a.y=e.clientY;const longe=Math.hypot(a.x-a.x0,a.y-a.y0)>8;if(longe)a.mexeu=true;if(a.on)return poe();if(longe){if(a.toque||!a.b.isConnected){clearTimeout(a.t);a=null}else pega()}});
 addEventListener('pointerup',e=>{if(a&&e.pointerId===a.id)larga(true)});addEventListener('pointercancel',e=>{if(a&&e.pointerId===a.id)larga(false)});addEventListener('hashchange',()=>larga(false));addEventListener('blur',()=>larga(false));
 addEventListener('keydown',e=>{if(e.key==='Escape')larga(false)});
 addEventListener('touchmove',e=>{if(a?.on)e.preventDefault()},{passive:false});
 addEventListener('contextmenu',e=>{if(e.target.closest?.(SEL)&&(a?.toque||performance.now()<calar))e.preventDefault()});addEventListener('dragstart',e=>{if(e.target.closest?.(SEL))e.preventDefault()});
 addEventListener('click',e=>{if(performance.now()<calar){calar=0;e.stopPropagation();e.preventDefault()}},true)}
$('bonus').onclick=e=>{const b=e.target.closest('[data-pr]');if(b)abrePremio(+b.dataset.pr)};

/* ---------- entrada: os seis separadores como cromos, com o estado de cada um ---------- */
let atalho=null;
function casa(){const g=S?CROMOS.filter(x=>colado(x.id)):[],p=S?EQ.reduce((t,e)=>t+pend(e),0):0,rep=S?CROMOS.reduce((t,x)=>t+extra(x.id),0):0,f=g.length/CROMOS.length,ok=pronto,nt=osTimes().length;
  const top=g.filter(x=>x.t==='j').sort((a,b)=>b.r-a.r||a.id-b.id).slice(0,3),carta=(c,x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-34" y="-47" width="68" height="94" rx="8" fill="#ffffff"/><rect x="-28" y="-41" width="56" height="64" rx="4" fill="${c}"/><path d="M-20 34H20" stroke="#0b2a52" stroke-width="5" stroke-linecap="round"/></g>`;
  const l=(h,c,t,sub,arte)=>`<a class="separa" href="#${h}"><div class="ilus" style="background:${c}">${arte}</div><b>${t}</b><span>${sub}</span></a>`;
  $('lugares').innerHTML=l('packs','#f0a04a','Packs',!ok?'':S.saq+S.g.pr.length?`${S.saq+S.g.pr.length} to open`:`${POR_DIA} more tomorrow`,`<div class="saq"${ok&&!(S.saq+S.g.pr.length)?' style="opacity:.55"':''}>${pack()}</div>`)
   +l('album','#17694a','Album',ok?`${cheias()} of ${EQ.length} pages full`:'',`<div class="tres">${[0,1,2].map(i=>top[i]?`<div>${cromo(top[i])}</div>`:'<div class="vago"></div>').join('')}</div>`)
   +l('team','#b8330f','My Team',ok?(nt===1?'1 team':nt?`${nt} teams`:'Build your eleven'):'',`<svg viewBox="0 0 150 150" aria-hidden="true"><g fill="none" stroke="#fff8e6" stroke-width="4" opacity=".55"><path d="M18 12H132V138H18ZM18 75H132M50 138V116H100V138M50 12V34H100V12"/><circle cx="75" cy="75" r="17"/></g><g fill="#ffc93c">${[[75,126],[32,100],[60,106],[90,106],[118,100],[75,86],[42,66],[108,66],[75,52],[52,28],[98,28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8"/>`).join('')}</g></svg>`)
   +l('match','#8c1c3a','Match',ok?(S.g.o===hoje()?'Won today':esc(equipaDia().nome)):'',ok?`<div class="brasH">${brasao(equipaDia())}</div>`:'')
   +l('swaps','#6b2d7b','Swaps',ok?(ofertas()?(ofertas()===1?'1 trade offer':`${ofertas()} trade offers`):rep===1?'1 spare':rep?`${rep} spares`:'No spares yet'):'',`<svg viewBox="0 0 220 150" aria-hidden="true">${carta('#d9975b',62,75,-8)}${carta('#ffc93c',158,75,8)}<g fill="none" stroke="#fff8e6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M86 16Q110 4 134 16M124 5l11 11-14 8M134 134Q110 146 86 134M96 145L85 134l14-8"/></g></svg>`)
   +l('progress','#1f4fa3','Progress',ok?`${g.length} of ${CROMOS.length} glued`:'',`<svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="58" fill="none" stroke="#ffffff38" stroke-width="16"/>${f?`<circle cx="75" cy="75" r="58" fill="none" stroke="#ffc93c" stroke-width="16" pathLength="100" stroke-dasharray="${f*100} 100" transform="rotate(-90 75 75)"/>`:''}<text x="75" y="86" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="34" fill="#fff8e6">${pct(g.length,CROMOS.length)}</text></svg>`);
  const[t,b,fn]=!ok?['','',null]:p?[p===1?'1 sticker to glue':`${p} stickers to glue`,'Glue',()=>$('falta').click()]:!g.length?['Your album is empty','Open a pack',()=>location.hash='packs']:['','',null];
  atalho=fn;$('dica').hidden=!fn;$('dica').innerHTML=`<span>${esc(t)}</span><b>${b}</b>`}

/* ---------- navegação ---------- */
const ROTA={album:'indice',page:'album',friends:'amigos',friend:'amigo',trade:'negocio',superstars:'super'},MENU={super:'album',indice:'album',amigos:'progress',amigo:'progress',negocio:'swaps'},VIS=['home','packs','indice','album','team','match','swaps','progress','profile','amigos','amigo','negocio','super'];
const vista=()=>{const v=location.hash.slice(1);return ROTA[v]||(!Object.values(ROTA).includes(v)&&VIS.includes(v)?v:'home')};
function tudo(){veste();chapa();const v=vista(),n=S?CROMOS.filter(x=>colado(x.id)).length:0,p=S?EQ.reduce((s,e)=>s+pend(e),0):0;
  {$('progT').textContent=`${n} of ${CROMOS.length} glued`;$('progB').style.width=n/CROMOS.length*100+'%'}$('falta').hidden=!p;$('falta').textContent=`${p} to glue`;
  if(v==='home')casa();else if(v==='packs'){if(!$('pack').classList.contains('r'))packs()}else if(v==='indice')indice();else if(v==='super')superP();else if(v==='amigos')amigos();else if(v==='amigo')amigo();else if(v==='negocio')negocio();else if(v==='album')pagina();else if(v==='swaps')swaps();else if(v==='team')times();else if(v==='match')jogo();else if(v==='profile'){if(!edita||!$('pForm'))perfil()}else progress()}
let antes='';
function mostra(){const v=vista();if(v==='swaps'&&antes!=='swaps'&&antes!=='negocio')swT=ofertas()?'prop':'rep';if(v!=='profile')edita=null;if(antes&&antes!==v)scrollTo(0,0);antes=v;document.body.classList.toggle('casa',v==='home');document.body.classList.toggle('noSuper',v==='super');for(const i of VIS)$(i).hidden=i!==v;for(const a of document.querySelectorAll('nav a'))a.hash==='#'+(MENU[v]||v)?(a.setAttribute('aria-current','page'),a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.offsetLeft-90):a.removeAttribute('aria-current');if(v!=='packs'&&abertos&&viradas===LOTE)abertos=null;(v==='album'?document.querySelector('#album .setas'):$('barra')).append($('falta'));tema();tudo();if(['amigos','amigo','negocio','swaps','progress'].includes(v))agendaAm(50,true)}
function vaiPara(i){eq=EQ.indexOf(TODOS[i].e);location.hash='page';mostra();$('folha').querySelector(`[data-i="${i}"]`)?.scrollIntoView({block:'center'})}
const passa=d=>{eq=(eq+d+EQ.length)%EQ.length;pagina()};

$('gersel').innerHTML=GERACOES.map((g,k)=>`<option value="${k}">${esc(ger(g))}</option>`).join('');
$('gersel').onchange=e=>{eq=EQ.findIndex(t=>t.g===+e.target.value);pagina()};
$('pack').onclick=$('toque').onclick=abre;$('leque').onclick=e=>{const b=e.target.closest('[data-k]');if(b)vira(+b.dataset.k)};
$('virar').onclick=()=>abertos.forEach((a,k)=>a.v||vira(k));$('outra').onclick=()=>{const p=seguinte();if(!p)return;abertos=null;packs();setTimeout(()=>p==='dia'?abre():abrePremio(S.g.pr.indexOf(p)),60)};
const proximo=()=>{for(let d=0;d<EQ.length;d++){const e=EQ[(eq+d)%EQ.length],x=e.cromos.find(x=>Q(x.id)&&!colado(x.id));if(x)return x.id}return null};
/* depois de um pack: o índice abre já nas gerações onde caíram cromos por colar */
$('seguir').onclick=()=>{gerAb=(l=>l.sort((a,b)=>l.filter(g=>g===b).length-l.filter(g=>g===a).length)[0]??null)(abertos.filter(a=>!colado(a.x.id)).map(a=>a.x.e.g));abertos=null;location.hash='album';mostra()};
$('falta').onclick=()=>{if(vista()!=='album'){location.hash='album';return}const i=proximo();if(i!=null)vaiPara(i)};
$('todas').onclick=()=>{location.hash='album'};
$('dica').onclick=()=>atalho?.();
addEventListener('resize',ajusta);document.fonts?.ready.then(ajusta);
$('ant').onclick=()=>passa(-1);$('prox').onclick=()=>passa(1);
addEventListener('keydown',e=>{if(vista()!=='album'||$('dlg').open||e.target.closest('select,textarea,input'))return;if(e.key==='ArrowLeft')passa(-1);if(e.key==='ArrowRight')passa(1)});
$('lista').onclick=e=>{const b=e.target.closest('[data-e]');if(b){eq=+b.dataset.e;pagina();$('folha').scrollIntoView()}};
$('folha').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;if(pronto&&Q(i)&&!colado(i))cola(i);else detalhe(i)};
$('gers').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.sup!=null){spg=prontoS().length?SUPS.indexOf(prontoS()[0])/SPAG|0:spg;location.hash='superstars'}
  else if(d.g!=null){const k=+d.g,y=b.getBoundingClientRect().top;gerAb=gerAb===k?null:k;indice();const n=$('gers').querySelector(`[data-g="${k}"]`);n.focus({preventScroll:true});scrollBy({top:n.getBoundingClientRect().top-y,behavior:'instant'})}
  else if(d.tudo!=null)colaEq(EQ[+d.tudo]);else if(d.e!=null){eq=+d.e;location.hash='page'}
  else if(d.i!=null&&!b.disabled){b.disabled=true;b.classList.add('colou');setTimeout(()=>cola(+d.i),matchMedia('(prefers-reduced-motion:reduce)').matches?0:260)}};
$('repL').onclick=e=>{const b=e.target.closest('[data-i]');if(b)detalhe(+b.dataset.i)};
$('dlg').onclick=e=>{const b=e.target.closest('button');if(e.target===$('dlg')||b?.hasAttribute('data-f'))return $('dlg').close();if(!b)return;if(b.dataset.t)troca(...b.dataset.t.split(',').map(Number));else if(b.dataset.am!=null){$('dlg').close();swT='meu';location.hash='swaps';swaps();scrollTo(0,0)}else if(b.dataset.im){alvoImg=+b.dataset.im;$('umaImg').click()}else if(b.dataset.ix)tiraImg(+b.dataset.ix);else if(b.dataset.cp)copiar(b.dataset.cp,t=>b.textContent=t)};
$('cads').onclick=e=>{const b=e.target.closest('[data-c]');if(b){gerAb=+b.dataset.c;location.hash='album'}};
$('inst').onclick=async()=>{try{const i=desk.install,s=await i.state();await(s==='installed'&&i.open?i.open():i.request())}catch{aviso('It didn’t install. Try the install option in the page’s menu in the Claude desktop app.')}};
$('gera').onclick=()=>{if(!pronto)return;$('copia').value=codigoS();copiar($('copia').value,t=>$('copiaM').textContent=t+'.')};
let confirma=false;$('repoe').onclick=()=>{let s;try{s=JSON.parse(atob($('copia').value.trim()))}catch{}if(!pronto||!valido(s)){$('copiaM').textContent='That code isn’t valid.';return}
  if(!confirma){confirma=true;$('repoe').textContent='Confirm: replace collection';$('copiaM').textContent='Your current collection will be replaced by the one in the code.';return}
  confirma=false;$('repoe').textContent='Restore collection';if(!limpaPerfil(s.perfil)&&S.perfil)s.perfil=S.perfil;if(!Array.isArray(s.times)&&S.times)s.times=S.times;const velho=S.g,falta=!s.g;if(falta)s.g=velho;S=s;limpaS();S.nt=limpaNt(S.nt);S.mk=limpaMk(S.mk);reserva();S.g=limpaG(S.g);if(falta)semPremio(S.g);J=null;grava();contaDias();tudo();devolve();$('copiaM').textContent='Collection restored.'};
$('copia').oninput=()=>{confirma=false;$('repoe').textContent='Restore collection'};
$('som').onclick=()=>{mudo=!mudo;por('onze-mudo',mudo?'1':'0');progress()};
addEventListener('hashchange',mostra);document.addEventListener('visibilitychange',()=>{if(!document.hidden)contaDias()});setInterval(contaDias,60000);
$('escolheImg').onclick=()=>$('variasImg').click();$('variasImg').onchange=e=>{const f=[...e.target.files];e.target.value='';importa(f)};
$('fotF').onsubmit=e=>{e.preventDefault();if(bf&&$('fotP').value.trim())desbloqueia($('fotP').value)};
$('umaImg').onchange=async e=>{const f=e.target.files[0],i=alvoImg;e.target.value='';if(!f||i==null)return;try{await guardaImg(i,f);tudo();detalhe(i)}catch{abreD('<h3>That picture didn’t work</h3><p>Try a PNG, JPEG or WebP file.</p>')}};
$('listaImg').onclick=()=>{$('nomesImg').hidden=false;$('nomesImg').value=CROMOS.map(x=>`${x.n} ; ${ger(GERACOES[x.e.g])} - ${x.e.nome} - ${x.nome}`).concat(SUPS.map(x=>`Superstar - ${x.todo}`)).join('\n');copiar($('nomesImg').value,t=>$('imgM').textContent=t+'.')};
try{history.scrollRestoration='manual'}catch{}
/* o navegador salta para a secção do endereço: volta ao topo depois de carregar */
addEventListener('load',()=>requestAnimationFrame(()=>scrollTo(0,0)));
mostra();liga();if(con?.uid)carregaNuvem();abreImgs().then(iniciaF);
}
