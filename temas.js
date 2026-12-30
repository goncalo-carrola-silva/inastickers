/* Temas das páginas do álbum: uma linha por equipa, na ordem de dados.js.
   cor1 cor2 cor3 (do emblema) | céu: c claro, v vivo, e escuro | horizonte | edifício | adereços | clima | relvado: neve, areia, noite, pedra (vazio = relva com a cor da equipa)
   Todos os desenhos são originais e feitos aqui, em SVG. */
const TEMAS={};
{
const T={
IE1:`f09618 ffd75a 3a5a8c|v|cidade|escola|arvores|
2b5b48 b0271a 14161c|e|cidade|fortaleza|holofotes|nevoa|noite
2d6787 e98f19 0f3558|v|cidade|ponte|arvores|
284d6d d4342d 04070e|e|floresta|gotico|campas|nevoa|noite
95153c 72ad74 501217|v|colinas|escola|sakura|petalas
106b31 f29b0d 0a2a12|v|floresta|arvore|fetos|folhas
70706a f6e42a 14140f|e|cidade|lab|holofotes||pedra
b0295a fb7591 63103a|v|cidade|lojas|lampioes|
ef9719 8d9aa0 2e302f|c|colinas|escola|sakura|petalas
4e194e 857b52 1c0a22|e|montes|pagode|lanternas|folhas|noite
6d5528 a7884e 31402a|c|montes|celeiro|trigo|
d56e56 edf3b3 531a28|v|colinas|colegio|arvores|folhas
11712e d9c36a 08300f|c|nuvens|grego|tochas|`,
IE2:`e07f1c 2f4f86 1f2b45|e|cidade|escola|lampioes|estrelas
9ccc2c 334e2e 1c2c14|e|floresta|base|cristais|estrelas|noite
94712b 471509 c5ab52|v|floresta|torii|arvores|folhas
9fd0ea cc782a 2f6fa3|c|alpes|chale|pinheiros|neve|neve
c05a2c efaead 57290d|v|montes|pagode|lanternas|petalas
b01530 f8f24c 2b1622|e|rochas|base|cristais|brasas|noite
6b538f d22455 2a1430|e|mar|fortaleza|holofotes|chuva|noite
1c86b0 ffb0c8 0d4a6e|v|cidade|roda|bandeiras|
ad492d 504f2e c8b9a7|c|mar|escola|palmeiras|
2aa6b9 0f304e cfecf5|c|mar|ilha|palmeiras|bolhas|areia
d43414 b48c33 3a1210|e|rochas|vulcao|tochas|brasas|noite
58c5d3 0a344d d9f6fb|c|alpes|cristal|cristais|neve|neve
d43614 078d94 24161a|e|rochas|vulcao|cristais|neve|noite
7d53b8 d9c0f5 24183c|e|montes|base|cristais|estrelas|noite
1a8678 c3e237 191c26|e|floresta|ruina|cristais|nevoa|noite`,
IE3:`075892 ecb207 0a2f52|v|mar|estadio|bandeiras|
298cc5 c9b24f 0a4a70|c|mar|ilha|palmeiras|bolhas|areia
ad9310 931508 318e27|v|dunas|piramide|palmeiras|areia|areia
77778a d2adaf 32355a|c|montes|dojo|sakura|petalas
aa1604 d4a53a 3a1c24|v|montes|muralha|lanternas|brasas
af0809 eeb489 3a3d52|c|colinas|castelo|bandeiras|
4631b5 d1a950 4d0c0e|e|colinas|coliseu|tochas|estrelas
4eafaa b7ab51 675611|c|alpes|torreao|rochas|penas
302f91 ad2b11 f7eded|v|cidade|arranha|bandeiras|
c21d0a e0b52a 3c0a08|v|colinas|arena|bandeiras|areia|areia
c9ae2b 3a6fb0 6b5a10|c|colinas|coliseu|arvores|
8fc49a f2e6a0 507a66|c|nuvens|grego|colunas|penas
7a2a6a cb0a0d 1c0d1c|e|rochas|vulcao|tochas|brasas|noite
715090 89c878 241a33|e|rochas|gotico|cristais|penas|noite
36972e e6c22e 1f3f86|v|floresta|cascata|palmeiras|folhas
7d2338 d3abb5 3a1020|e|floresta|mansao|lampioes|chuva|noite
0b94b0 e5e206 4c7052|v|savana|cabana|palmeiras|
8e2e8b d34e4e 2a0428|e|rochas|nave|cristais|relampagos|noite
2f7fa8 b11213 074a6e|c|colinas|torre|roseiras|petalas
8c1705 d3a02a 1f120a|e|floresta|castelo|bandeiras|folhas|noite
4f7058 ebd92b a9241b|v|savana|cabana|fetos|folhas`,
GO:`f2c516 5f8fa8 2d4a5c|c|cidade|moderna|sakura|petalas
6f6a7a e7980f 1d1b22|e|colinas|castelo|tochas|chuva|noite
cd2324 f8d652 3e3931|v|cidade|ponte|sakura|
30679a abd4f1 083050|c|cidade|arranha|arvores|
cf1513 ebae4e 300604|e|colinas|observatorio|lampioes|estrelas
b01b35 fdea6a 142d4b|e|montes|coliseu|tochas|petalas|noite
3f8b68 b02719 2a1520|e|cidade|fortaleza|bandeiras|relampagos|noite
28706e e8b84b ccf2f6|v|mar|barco|palmeiras|bolhas|areia
485c92 f1f3f5 2d3034|c|colinas|colegio|arvores|folhas
c6b9b5 e8ce54 122f4e|e|montes|pagode|lanternas|estrelas|noite
91cfeb ce770c 2d6f9c|c|alpes|cristal|pinheiros|neve|neve
e9694a ced152 7a1f14|v|mar|estadio|bandeiras|bolhas
fbdc5a fffaf0 d9b13a|c|nuvens|futuro|colunas|penas
762f48 fd8b6a 1c1720|e|rochas|futuro|cristais|relampagos|noite
d06c8b d7cbad 241c22|e|mar|estadio|holofotes|relampagos|noite
7a3cc0 e991f2 2a1240|e|cidade|neon|holofotes|estrelas|noite
335f7a d04437 b48d50|v|cidade|estadio|bandeiras|confetes
2dacb1 d4ad32 0c3827|v|montes|moinho|bandeiras|areia
d3b03f d32f24 5a7fa0|c|nuvens|grego|tochas|petalas
7a1428 f3e0b5 3a0812|e|montes|torreao|bandeiras|estrelas|noite
d48b2d fff0a0 6d4a18|v|dunas|estadio|cactos|areia|areia
4a3fb8 cfd0ee 1a1838|e|alpes|cristal|pinheiros|neve|neve
8f8f96 d8d8de 17181c|e|rochas|ruina|tochas|cinzas|noite`,
'Chrono Stone':`d11310 f5f3f3 6c1615|c|mar|cabana|palmeiras|
8a5aa8 e6e2ee 23072e|e|cidade|futuro|cristais|relampagos|noite
35a852 50ed6c 1a0820|e|cidade|futuro|cristais|estrelas|noite
b06a92 fdd8e4 4a1f3c|v|colinas|himeji|sakura|petalas
d23a5c eb8da0 240828|e|cidade|futuro|cristais|brasas|noite
af1908 d8b64c 0f0c10|e|rochas|ruina|tochas|relampagos|noite
b8c4cc f0f0f1 333438|c|canhoes|futuro|rochas||pedra
7c7a80 d0cecc 2f2626|e|rochas|ruina|rochas|relampagos|pedra
9aa6c0 f2f2f8 4a5268|c|nuvens|futuro|cristais|penas
4b9151 8ef070 0c2a33|e|rochas|ruina|cristais|nevoa|noite
12589a d0dd6c 123363|v|nuvens|torrelogio|colunas|estrelas
cf902f f8cf6e 6a4214|v|selva|cratera|fetos|folhas|areia
b41c2f d8b4c0 2a1b29|e|floresta|pagode|lanternas|estrelas|noite
0f9a94 c8d0d0 101216|e|montes|gotico|campas|nevoa|noite
89764e d8c88d 1c120c|e|montes|castelo|tochas|nevoa|noite
0943a0 e30304 0a2458|v|cidade|estadio|bandeiras|confetes
c9115b 7f9a5c 120a18|e|rochas|ruina|cristais|cinzas|noite`,
Galaxy:`2470d6 f0d32a 14223c|e|mar|estadio|holofotes|estrelas
b3271c 6a5ad0 2a0c14|v|montes|muralha|lanternas|brasas
03438b f1eaac 8ed9f5|c|mar|ilha|palmeiras|bolhas|areia
168a10 c8c356 03380a|v|dunas|palacio|palmeiras|areia|areia
b5400d f8a814 740d07|v|floresta|estupa|palmeiras|folhas
d8481a e8c07a 26262a|v|montes|dojo|bandeiras|petalas
3d8a90 f5fbfa 1f3a40|e|floresta|cabana|pinheiros|nevoa|noite
d9b40d 8a6420 4a3208|v|dunas|cupulas|cactos|areia|areia
07a5c3 aff3f5 075a80|v|recife|cupulas|corais|bolhas
d12612 f9c080 2a0c14|e|rochas|vulcao|tochas|brasas|noite
4fae2a f06a50 1f4010|v|selva|planta|fetos|folhas
6d78c8 b8c0f8 1b2040|e|planetas|celeste|colunas|estrelas|noite
2c8f9a 7ad8e0 07142c|e|planetas|nave|cristais|estrelas|noite
c9b04c fdf6d0 4a5a34|c|colinas|himeji|arvores|penas
7a4a9c cfcce7 241334|e|planetas|nave|cristais|estrelas|noite
6f4a90 c9b870 25102e|e|planetas|celeste|cristais|estrelas|noite`,
Ares:`3f8f96 fde65b 1f4448|v|mar|escola|palmeiras|
b436b4 efaf32 5a1258|v|cidade|sagrada|bandeiras|confetes
8f6eb0 f0c46f 1c2450|e|cidade|estadio|holofotes|estrelas|noite
7667b7 c9c4d0 2d2a4c|e|montes|torreao|rochas|nevoa|pedra
c04a4a d7e2e6 721108|v|colinas|colegio|arvores|folhas
8f8a4a d8d49a 2a2a18|e|cidade|lab|holofotes|chuva|pedra
4f9a68 ad342c 1d2f24|e|cidade|fortaleza|holofotes|nevoa|noite
93af2c cfd2cf 3f4a22|c|floresta|lab|arvores|folhas
36904d e8d98a 0b5238|v|nuvens|grego|tochas|penas
b2ceed ae694e 5b84ad|c|alpes|chale|pinheiros|neve|neve
4a68b8 f7dc8a 262a5c|v|colinas|estadio|arvores|petalas
b07229 a8c088 5f2c12|c|montes|celeiro|arvores|folhas
7a8a3a dfe2e8 3a3c28|c|colinas|estadio|sakura|estrelas`,
Orion:`d8030c f8f8f8 49454b|c|cidade|estadio|bandeiras|petalas
d80531 3d649a 4a0818|v|canhoes|arena|cactos|areia|areia
efdb49 3f8f86 1f4a48|e|rochas|gotico|tochas|penas|noite
2a7a8c b1e0c9 153a46|e|nuvens|teatro|lampioes|petalas|noite
cd613a f0c88b 6a2a18|v|dunas|palacio|tochas|brasas|areia
c71824 d4c08a 26262a|v|montes|tenda|lanternas|confetes
e95645 f1c752 4a1c14|v|colinas|sagrada|bandeiras|
6d7a94 cdd4e4 2a3040|c|mar|barco|holofotes|chuva
6fb0a8 354b83 c8e8e4|c|alpes|palacio|pinheiros|neve|neve
f0d312 067030 2c5c10|v|floresta|cascata|palmeiras|confetes
2b9140 938d93 151d4a|v|colinas|castelo|roseiras|chuva
6b7688 9296f4 1d2850|e|planetas|fortaleza|cristais|estrelas|noite
3c3aa8 c41a24 f0eefc|v|cidade|arranha|bandeiras|confetes`,
'Victory Road':`6e9294 f0b04a 31525a|c|nuvens|moderna|sakura|petalas
2877d1 8ee9f6 0a2444|c|mar|farol|barcos|penas|areia
116d92 d4d7ae 0b3365|v|mar|ponte|arvores|
6db211 d4e060 17401a|v|montes|escola|arvores|folhas
af722d fcea91 713109|v|colinas|celeiro|arvores|folhas
b3ab50 8f8f98 22222c|e|floresta|colegio|roseiras|petalas|noite
47708a d3d3d2 1c2630|c|mar|farol|palmeiras|chuva
6a3a90 b9a999 280a40|e|montes|dojo|lanternas|petalas|noite
699f39 d1d9e5 33421f|e|montes|pagode|pinheiros|relampagos
33acce f9ee92 142b6a|e|cidade|futuro|holofotes|estrelas|noite
ca4a6a f8b6c9 8f3349|c|colinas|biblioteca|sakura|petalas
998a6f fdf6e4 33291a|c|cidade|biblioteca|colunas|
548b6a af2717 2c1218|e|cidade|fortaleza|holofotes|relampagos|noite
8cc8f4 264aae e8f6ff|c|alpes|chale|pinheiros|neve|neve
51b357 e5d574 4a4028|c|nuvens|grego|sakura|petalas
f39715 ffd890 4e4f55|v|cidade|estadio|bandeiras|confetes`};
const cifra=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{a=cifra(a);b=cifra(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const luz=c=>{const[r,g,b]=cifra(c).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},N='#080a14',W='#ffffff';
/* escurece até o texto claro se ler bem por cima */
const fundoTexto=(c,m=6)=>{while(1.05/(luz(c)+.05)<m)c=mix(c,N,.08);return c};
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,L=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,G=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
const S=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),esp=h=>h+`<g transform="matrix(-1 0 0 1 1200 0)">${h}</g>`;
const H=432;                                                             /* linha do chão; o edifício fica centrado em x=600 */
const jan=(t,x,y,n,m,dx,dy,w,h)=>S(n*m,k=>R(x+k%n*dx,y+(k/n|0)*dy,w,h,t.e?(t.r()<.62?'#ffd97a':mix(t.k,N,.35)):(t.r()<.8?mix(t.k,'#9fd4f2',.55):'#eaf7ff'),'rx="1.5"'));
/* telhado de neve por cima de uma linha */
const neveL=(t,x,y,w,g=9)=>t.neve?P(`M${x-4} ${y+g*.5}Q${x-4} ${y-g} ${x+8} ${y-g}H${x+w-8}Q${x+w+4} ${y-g} ${x+w+4} ${y+g*.5}`+S(Math.round(w/22),i=>`q${-(w+8)/Math.round(w/22)/2} ${i%2?g*1.5:g*.8} ${-(w+8)/Math.round(w/22)} 0`)+'Z','#fff'):'';
const nuvem=(x,y,s,f,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="${f}"><ellipse cx="-62" cy="8" rx="52" ry="17"/><ellipse cx="-24" cy="-8" rx="42" ry="26"/><ellipse cx="22" cy="-14" rx="46" ry="33"/><ellipse cx="66" cy="4" rx="54" ry="20"/><rect x="-96" y="6" width="196" height="17" rx="8"/></g>`;
const bandeira=(x,y,h,c,d)=>L(`M${x} ${y}V${y-h}`,'#e9e4d8',3)+P(`M${x+1} ${y-h}q14 -7 26 0t26 0v24q-13 7 -26 0t-26 0Z`,c)+P(`M${x+1} ${y-h+8}q14 -7 26 0t26 0v8q-13 7 -26 0t-26 0Z`,d);
const pinheiro=(t,x,y,s)=>G(x,y,s,R(-4,-14,8,14,mix(t.k,'#5a3a22',.6))+[0,1,2].map(i=>P(`M0 ${-104+i*22}L${17+i*9} ${-58+i*22}H${-17-i*9}Z`,mix(t.neve?'#2f6a72':'#1f5a3c',t.k,t.e?.45:.12*i))+(t.neve?P(`M0 ${-104+i*22}L${11+i*6} ${-74+i*22}Q${5+i*2} ${-68+i*22} 0 ${-76+i*22}Q${-6-i*2} ${-68+i*22} ${-11-i*6} ${-74+i*22}Z`,'#fff'):'')).join(''));
const copa=(t,x,y,s,f)=>G(x,y,s,P('M-6 0Q-3 -30 -4 -46H5Q4 -30 8 0Z',mix(t.k,'#6a4226',.6))+C(-20,-56,22,mix(f,N,.18))+C(20,-58,23,mix(f,N,.1))+C(0,-78,27,f)+C(-10,-82,11,mix(f,W,.2)));
const palma=(t,x,y,s)=>G(x,y,s,L('M0 0Q8 -50 -4 -96',mix('#8a5a30',t.k,.2),9)+[[-60,-88],[-46,-124],[-6,-140],[40,-126],[54,-88]].map(([a,b])=>P(`M-4 -96Q${a*.6} ${b-16} ${a} ${b+14}Q${a*.5} ${b+8} -4 -96Z`,mix('#2f8a4c',t.k,t.e?.45:.08))).join('')+C(-8,-92,5,'#7a4a24')+C(3,-91,5,'#7a4a24'));
const rocha=(t,x,y,s,f)=>G(x,y,s,P('M-40 0L-30 -30L-6 -46L22 -34L40 0Z',f)+P('M-6 -46L22 -34L40 0H8Z',mix(f,N,.22)));
const cristalP=(x,y,s,f)=>G(x,y,s,P('M-10 0L-16 -46L-4 -74L8 -46L6 0Z',f)+P('M-4 -74L8 -46L6 0H-4Z',mix(f,N,.22))+P('M8 0L10 -26L20 -42L28 -24L24 0Z',mix(f,W,.25))+P('M-14 0L-26 -22L-32 -4L-28 0Z',mix(f,W,.15)));

const CEU={c:t=>[mix(t.a,W,.38),mix(t.a,W,.66),mix(t.b,W,.72)],v:t=>[mix(t.a,t.d,.35),mix(t.a,t.b,.35),mix(t.b,W,.28)],e:t=>[mix(t.d,N,.5),mix(t.d,t.a,.42),mix(t.a,t.b,.25)]};
const FUNDO={
cidade:t=>{const f=mix(t.h[1],t.d,.42),g=mix(t.h[1],t.d,.24);return S(24,i=>{const h=50+t.r()*120;return R(i*52-14,H-h,46,h+4,g)})+S(20,i=>{const h=26+t.r()*78,x=i*62-10;return R(x,H-h,54,h+4,f)+(t.e?S(4,k=>R(x+8+k%2*22,H-h+10+(k>>1)*18,9,7,'#ffd97a','opacity=".55"')):'')})},
montes:t=>P('M-20 440L120 270L230 350L360 230L520 370L680 250L820 360L960 220L1090 330L1220 260V440Z',mix(t.h[1],t.d,.22))+P('M-20 440L60 350L200 400L330 330L470 410L700 340L860 410L1010 330L1220 400V440Z',mix(t.h[1],t.d,.42)),
alpes:t=>[[-60,330,300],[180,215,380],[470,280,300],[690,190,420],[980,260,320]].map(([x,y,w])=>P(`M${x} 440L${x+w/2} ${y}L${x+w} 440Z`,mix('#7fa6c6',t.a,.3))+P(`M${x+w/2} ${y}L${x+w} 440H${x+w*.58}Z`,mix('#5f88ad',t.d,.25))+P(`M${x+w/2} ${y}l${w*.17} ${(440-y)*.34}l${-w*.06} ${-10}l${-w*.06} 20l${-w*.07} -18l${-w*.07} 16l${-w*.08} -8Z`,'#fff')).join(''),
colinas:t=>P('M-20 440V370Q160 280 380 360T800 340T1220 350V440Z',mix(t.h[1],mix('#4f8a4a',t.a,.35),.55))+P('M-20 440V400Q220 340 460 400T900 385T1220 395V440Z',mix(t.h[1],mix('#3d7a42',t.d,.3),.75)),
mar:t=>R(-20,356,1240,90,mix(mix('#1f86b8',t.a,.35),N,t.e?.45:0))+S(16,i=>L(`M${t.r()*1200} ${366+t.r()*56}h${20+t.r()*50}`,W,2.5,'opacity=".45"')),
floresta:t=>{const f=mix(mix('#2c6b3e',t.a,.3),t.d,t.e?.6:.1);return S(26,i=>C(i*48,364+t.r()*18,34+t.r()*18,mix(f,t.h[1],.42)))+S(26,i=>C(i*48+20,398+t.r()*14,32+t.r()*14,f))+R(-20,400,1240,40,f)},
selva:t=>{const f=mix('#2f7d3a',t.a,.35);return S(12,i=>{const x=i*108,y=300+t.r()*40;return R(x-7,y,14,140,mix(f,N,.4))+E(x,y,70,34,mix(f,t.h[1],.3))+E(x-26,y+18,44,22,mix(f,t.h[1],.15))})+S(26,i=>C(i*48,404,30+t.r()*14,f))},
dunas:t=>P('M-20 440V380Q150 310 330 370T700 350T1000 360T1220 340V440Z',mix('#e3b566',t.h[1],.35))+P('M-20 440V410Q250 350 520 404T1220 390V440Z',mix('#d29c4c',t.a,.2)),
savana:t=>P('M-20 440V390Q300 360 600 384T1220 376V440Z',mix('#c9a04a',t.a,.2))+[[130,1],[330,.7],[900,.8],[1090,1.1]].map(([x,s])=>G(x,398,s,L('M0 0Q-2 -34 -16 -56M0 -20Q8 -44 22 -58','#5a3a20',7)+E(0,-66,58,14,'#4f7a30')+E(18,-78,36,11,'#5f8f3a'))).join(''),
rochas:t=>S(9,i=>{const x=i*150-20,h=70+t.r()*120;return P(`M${x-80} 440L${x-34} ${440-h*.7}L${x-8} ${440-h}L${x+22} ${440-h*.86}L${x+84} 440Z`,mix(t.d,t.a,.16+t.r()*.16))}),
canhoes:t=>[[-20,300,220],[260,340,150],[800,330,170],[1010,290,230]].map(([x,y,w])=>P(`M${x} 440L${x+16} ${y}H${x+w-16}L${x+w} 440Z`,mix('#c4703c',t.d,.2))+R(x+13,y+26,w-26,12,mix('#e09a5c',t.a,.15))+R(x+8,y+66,w-16,9,mix('#e09a5c',t.a,.15))).join(''),
nuvens:t=>S(12,i=>nuvem(i*110,424-t.r()*46,1.1+t.r()*.5,mix(W,t.h[1],t.r()*.3))),
planetas:t=>C(230,170,74,mix(t.a,t.b,.4))+E(230,170,126,20,'none',`stroke="${t.b}" stroke-width="7" transform="rotate(-16 230 170)"`)+P('M166 134A74 74 0 0 0 294 206Q236 214 166 134Z',N,'opacity=".25"')+C(985,250,38,mix(t.b,t.d,.35))+C(972,238,8,t.d,'opacity=".3"')+C(996,262,11,t.d,'opacity=".3"')+C(860,130,14,t.b)+FUNDO.rochas(t),
recife:t=>S(8,i=>P(`M${i*160-40} 440Q${i*160-20} ${330+t.r()*60} ${i*160+30} ${340+t.r()*50}Q${i*160+90} 360 ${i*160+110} 440Z`,mix(t.d,t.a,.3+t.r()*.2)))+S(7,i=>P(`M${140+i*150} -10L${60+i*150} 440H${110+i*150}L${175+i*150} -10Z`,W,'opacity=".09"'))};

const ED={
escola:t=>{const w=mix(t.l,t.a,.16),s=mix(w,t.k,.28);return R(405,300,390,H-300,w)+R(405,300,390,10,s)+jan(t,424,322,9,2,40,46,24,28)+R(545,250,110,H-250,mix(w,W,.25))+P('M530 252L600 206L670 252Z',t.a)+neveL(t,405,299,136)+neveL(t,659,299,136)+C(600,282,19,W,`stroke="${t.k}" stroke-width="4"`)+L('M600 282V271M600 282L608 287',t.k,3)+R(578,378,44,H-378,t.k)+R(582,382,17,H-382,mix(t.b,W,.3))+R(601,382,17,H-382,mix(t.b,W,.3))+R(566,372,68,7,t.a)+R(560,312,80,9,t.b)+L('M600 206V176',t.k,3)+P('M601 176h28l-7 9l7 9h-28Z',t.b)},
colegio:t=>{const w=mix('#a5583c',t.a,.3),c=mix(t.l,W,.3);return R(400,316,400,H-316,w)+P('M390 318L420 284H780L810 318Z',t.k)+jan(t,420,334,4,2,34,44,20,28)+jan(t,662,334,4,2,34,44,20,28)+R(556,236,88,H-236,mix(w,N,.12))+P('M548 238L600 168L652 238Z',t.a)+C(600,268,20,c,`stroke="${t.k}" stroke-width="4"`)+L('M600 268V256M600 268H609',t.k,3)+P('M576 432V384Q600 356 624 384V432Z',t.k)+P('M582 432V388Q600 366 618 388V432Z',mix(t.b,t.k,.2))+R(400,372,156,5,c)+R(644,372,156,5,c)+neveL(t,420,284,130)+neveL(t,652,284,128)},
moderna:t=>{const w=mix(t.l,W,.45);return R(390,326,420,H-326,w)+R(390,326,420,8,t.a)+R(400,342,400,30,t.e?'#ffd97a':mix('#9fd4f2',t.a,.12))+R(400,388,400,30,t.e?'#ffd97a':mix('#9fd4f2',t.a,.12))+S(12,i=>R(430+i*31,340,4,82,w))+P('M520 432V262Q600 218 680 262V432Z',mix(w,t.a,.2))+P('M534 432V272Q600 236 666 272V432Z',mix('#8fcbee',t.d,.18))+L('M534 316H666M534 360H666M578 256V432M622 256V432',w,5)+R(566,392,68,40,t.d)+P('M500 270Q600 206 700 270L692 280Q600 224 508 280Z',t.a)},
fortaleza:t=>{const w=mix(t.d,'#59626c',.45),x=mix(w,N,.3),g=t.b;return P('M360 432L392 356H808L840 432Z',x)+R(392,350,416,10,mix(w,W,.18))+[[430,214],[486,170],[678,170],[734,214]].map(([a,y])=>P(`M${a} 432V${y+40}L${a+18} ${y}L${a+36} ${y+40}V432Z`,w)+P(`M${a+18} ${y}L${a+36} ${y+40}V432H${a+18}Z`,x)+R(a+14,y+54,6,60,g)+C(a+18,y+4,4,g)).join('')+P('M530 432V210L600 132L670 210V432Z',mix(w,W,.08))+P('M600 132L670 210V432H600Z',mix(w,N,.18))+P('M556 330V240L600 192L644 240V330Z',x)+P('M572 318V250L600 220L628 250V318Z',g)+P('M586 306V258L600 243L614 258V306Z',mix(g,'#ffe9a0',.6))+S(5,i=>R(404+i*0,374+i*11,392,3,mix(w,W,.14)))+P('M566 432V372H634V432Z',N)+L('M580 432V378M600 432V378M620 432V378',mix(w,W,.2),3)+neveL(t,392,350,416)},
grego:t=>{const m=mix('#f6f0e0',t.b,t.e?.35:.16),s=mix(m,t.d,.24);return R(390,412,420,20,s)+R(406,396,388,18,m)+R(422,380,356,18,mix(m,W,.3))+R(432,262,336,120,mix(t.d,t.a,.35))+S(7,i=>R(436+i*51,262,24,120,m)+R(436+i*51,262,7,120,mix(m,W,.5))+R(451+i*51,262,5,120,s)+R(431+i*51,254,34,10,mix(m,W,.3))+R(431+i*51,374,34,8,s))+R(418,232,364,24,m)+R(418,248,364,6,t.b)+P('M404 232L600 150L796 232Z',mix(m,W,.25))+P('M444 224L600 164L756 224Z',mix(t.a,m,.15))+C(600,204,15,t.b)+S(8,i=>`<path d="M600 184v-9" stroke="${t.b}" stroke-width="4" transform="rotate(${i*45} 600 204)"/>`)+P('M584 382V320Q600 302 616 320V382Z',mix(t.b,W,.35))},
biblioteca:t=>{const m=mix('#f3ead8',t.a,.14),s=mix(m,t.k,.3);return R(396,298,408,134,m)+R(396,290,408,12,s)+jan(t,414,320,4,2,34,46,18,30)+jan(t,656,320,4,2,34,46,18,30)+R(540,270,120,162,mix(m,W,.35))+S(4,i=>R(548+i*31,286,12,146,s))+P('M528 272L600 232L672 272Z',t.a)+P('M556 232Q600 160 644 232Z',t.a)+P('M600 196Q600 180 600 174',t.b)+R(596,164,8,24,t.b)+R(384,424,432,8,s)},
chale:t=>{const m='#a8683c',n='#7c4726',b='#d99a5a';return R(410,340,380,92,m)+S(5,i=>R(410,354+i*17,380,3,n))+P('M392 346L432 290H768L808 346Z',mix(t.d,n,.4))+P('M388 348L432 280H768L812 348Q800 358 790 346Q776 360 762 347Q744 362 728 347Q710 360 694 347H506Q490 361 472 347Q456 361 438 347Q420 360 410 346Q398 358 388 348Z','#fff')+P('M432 280H768L782 302H418Z','#e6f2fa')+R(514,300,172,132,b)+S(7,i=>R(514,316+i*17,172,3,m))+P('M490 312L600 206L710 312L700 324L600 236L500 324Z','#fff')+P('M600 236L686 314H514Z',m)+C(600,284,18,'#fff',`stroke="${t.d}" stroke-width="4"`)+L('M600 270V298M588 277L612 291M612 277L588 291',t.d,3)+[430,470,706,746].map(x=>R(x,368,26,30,'#ffe08a')+L(`M${x+13} 368V398M${x} 383H${x+26}`,n,3)+R(x-3,398,32,6,'#fff')).join('')+R(530,340,30,30,'#ffe08a')+R(640,340,30,30,'#ffe08a')+P('M576 432V366Q600 346 624 366V432Z',n)+C(615,402,3,'#ffe08a')+R(716,246,26,50,'#8a8f98')+R(711,238,36,12,'#fff')+S(3,i=>C(734+i*9,222-i*20,9+i*4,'#fff','opacity=".75"'))+S(20,i=>P(`M${402+i*20} 350l3 ${12+i%3*6}l3 -${12+i%3*6}Z`,'#d9f1ff'))},
pagode:t=>{const r=mix(t.a,N,.12),w=mix(t.l,t.a,.1),v=mix('#a02c22',t.a,.35),q=(x,y,l,h)=>P(`M${x-l/2-34} ${y+4}Q${x-l/2} ${y-4} ${x-l/2+16} ${y-h}H${x+l/2-16}Q${x+l/2} ${y-4} ${x+l/2+34} ${y+4}L${x+l/2+20} ${y+12}H${x-l/2-20}Z`,r)+R(x-l/2-20,y+8,l+40,5,t.b);return R(404,414,392,18,mix('#8b8478',t.k,.3))+R(420,344,360,70,w)+S(10,i=>R(420+i*39,344,9,70,v))+q(600,334,390,34)+R(516,254,168,52,w)+S(5,i=>R(516+i*40,254,8,52,v))+q(600,246,190,30)+R(550,184,100,36,w)+S(4,i=>R(550+i*31,184,7,36,v))+q(600,178,116,34)+L('M600 146V116',t.b,5)+C(600,116,6,t.b)+R(572,362,56,52,t.e?'#ffd97a':mix(t.k,v,.3))+L('M600 362V414M572 388H628',v,4)},
dojo:t=>{const r=mix(t.d,N,.1),w=mix(t.l,W,.2);return R(400,416,400,16,mix('#8b8478',t.k,.2))+R(420,350,360,66,w)+S(9,i=>R(420+i*44,350,8,66,mix('#6a4226',t.k,.2))+(i<8?L(`M${431+i*44} 372h30M${446+i*44} 354v58`,mix('#6a4226',w,.5),2):''))+P('M372 356Q420 346 452 284H748Q780 346 828 356L812 366H388Z',r)+R(388,361,424,5,t.b)+P('M530 288Q560 278 576 236H624Q640 278 670 288L660 296H540Z',mix(r,W,.08))+R(446,278,308,9,t.a)+C(600,266,12,t.b)+R(568,364,64,52,mix(t.a,t.k,.35))+S(3,i=>P(`M${572+i*21} 364h17v28l-8.500 -6l-8.500 6Z`,t.a))},
torii:t=>{const v=mix('#c8402a',t.a,.25);return R(470,238,18,194,v)+R(712,238,18,194,v)+P('M430 222Q600 246 770 222L778 204Q600 228 422 204Z',mix(v,N,.45))+P('M436 232Q600 254 764 232L766 222Q600 246 434 222Z',v)+R(452,276,296,15,v)+R(588,236,24,42,t.b)+R(466,418,26,14,N)+R(708,418,26,14,N)+G(600,432,.52,`<g transform="translate(-600 -432)">${ED.pagode(t)}</g>`)},
himeji:t=>{const w='#f7f4ee',r=mix(t.d,'#4a5a66',.5),q=(y,l,h)=>P(`M${600-l/2-24} ${y}Q${600-l/2} ${y-6} ${600-l/2+14} ${y-h}H${600+l/2-14}Q${600+l/2} ${y-6} ${600+l/2+24} ${y}Z`,r);return P('M410 432L446 356H754L790 432Z',mix('#8f8a80',t.k,.18))+S(10,i=>L(`M${436+i%5*68} ${376+(i/5|0)*28}h38`,mix('#8f8a80',N,.3),3))+R(476,306,248,52,w)+jan(t,494,322,8,1,28,0,10,18)+q(308,270,26)+R(510,240,180,44,w)+jan(t,526,254,6,1,28,0,10,16)+q(242,200,26)+P('M556 236L600 200L644 236Z',w)+P('M546 240L600 194L654 240L646 244L600 206L554 244Z',r)+R(552,166,96,30,w)+jan(t,562,174,3,1,30,0,14,14)+q(168,112,32)+P('M548 138q-14 -4 -10 -20q12 4 18 18Z',t.b)+P('M652 138q14 -4 10 -20q-12 4 -18 18Z',t.b)},
celeiro:t=>{const v=mix('#a8402c',t.a,.3);return P('M480 432V304L520 262L600 236L680 262L720 304V432Z',v)+S(11,i=>R(491+i*21,300,2,132,mix(v,N,.25)))+P('M462 310L512 254L600 226L688 254L738 310L728 318L682 268L600 242L518 268L472 318Z',mix(t.l,W,.2))+R(556,342,88,90,mix(v,N,.35))+L('M556 342H644V432H556ZM556 342L644 432M644 342L556 432',mix(t.l,W,.2),6)+R(578,276,44,34,'#ffe08a')+L('M600 276V310M578 293H622',mix(t.l,W,.2),4)+R(752,288,54,144,mix('#b8bcc2',t.b,.2))+P('M752 288Q779 246 806 288Z',mix(t.d,W,.2))+S(5,i=>R(752,306+i*26,54,3,mix('#8a9098',t.d,.2)))+G(440,432,1,R(-5,-112,10,112,mix('#7a5a3a',t.k,.1))+S(4,i=>`<path d="M0 -112L-9 -158H9Z" fill="${mix(t.l,W,.4)}" transform="rotate(${i*90+20} 0 -112)"/>`)+C(0,-112,7,t.b))},
moinho:t=>{const w=mix(t.l,W,.2);return ED.dojo(t)+G(430,432,1.5,P('M-20 0L-11 -118H11L20 0Z',w)+P('M-14 -116L0 -138L14 -116Z',t.a)+S(4,i=>`<g transform="rotate(${i*90+15} 0 -110)"><path d="M0 -110V-172" stroke="${t.d}" stroke-width="3"/><path d="M2 -120H17V-170H2Z" fill="${t.b}"/></g>`)+C(0,-110,5,t.d))+G(772,432,1.2,P('M-18 0L-10 -108H10L18 0Z',w)+P('M-13 -106L0 -126L13 -106Z',t.a)+S(4,i=>`<g transform="rotate(${i*90+50} 0 -100)"><path d="M0 -100V-156" stroke="${t.d}" stroke-width="3"/><path d="M2 -110H16V-154H2Z" fill="${t.b}"/></g>`)+C(0,-100,5,t.d))},
ilha:t=>P('M330 432Q430 372 600 372T870 432Z',mix('#f0d79a',t.b,.15))+P('M400 412Q470 340 600 336T800 412Z',mix('#3f9a58',t.a,.15))+R(512,300,176,84,mix(t.l,W,.5))+P('M496 304L528 262H672L704 304Z',mix(t.a,N,.05))+jan(t,528,320,5,1,32,0,20,24)+R(584,350,32,34,t.d)+P('M566 262Q600 204 634 262Z',t.b)+R(496,384,208,8,mix('#8a5a30',t.k,.1))+S(8,i=>R(502+i*27,392,6,26,mix('#8a5a30',t.k,.2)))+[[400,.9],[808,1]].map(([x,s])=>palma(t,x,420,s)).join('')+L('M330 436q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0',W,5,'opacity=".8"'),
farol:t=>P('M420 432Q450 384 520 380H690Q770 384 800 432Z',mix('#6f6a62',t.k,.2))+P('M568 384L580 208H620L632 384Z',mix(t.l,W,.6))+S(3,i=>P(`M${578.500-i*4} ${236+i*56}H${621.500+i*4}L${623.500+i*4} ${264+i*56}H${576.500-i*4}Z`,t.a))+R(572,198,56,10,t.d)+R(582,166,36,32,'#ffe9a0')+L('M594 166V198M606 166V198',t.d,3)+P('M576 168L600 140L624 168Z',t.a)+P('M582 172L330 128V206L582 190Z','#fff3b0','opacity=".35"')+P('M618 172L870 128V206L618 190Z','#fff3b0','opacity=".35"')+R(650,340,90,44,mix(t.l,W,.4))+P('M640 342L664 314H726L750 342Z',t.b)+jan(t,662,352,3,1,26,0,14,16)+R(460,356,70,26,mix(t.l,W,.3))+P('M452 358L470 336H520L538 358Z',t.a),
barco:t=>{const m=mix('#7a4a28',t.k,.25);return P('M400 352Q600 384 812 336L782 420Q600 444 436 420Z',m)+P('M400 352Q600 384 812 336L808 350Q600 396 404 366Z',t.b)+S(6,i=>R(480+i*46,386,14,12,'#ffd97a'))+L('M500 366V196M600 372V150M704 360V200',m,8)+P('M508 214Q566 226 560 300H506Q524 256 508 214Z',mix(t.l,W,.3))+P('M608 176Q690 192 678 310H606Q632 236 608 176Z',t.a)+P('M592 176Q560 230 540 312H594Z',mix(t.l,W,.4))+P('M710 218Q768 230 760 300H708Q724 258 710 218Z',mix(t.l,W,.3))+P('M600 150h42l-10 10l10 11h-42Z',t.d)+L('M400 352L330 320',m,8)+S(9,i=>E(400+i*54,430,34,8,W,'opacity=".7"'))},
ponte:t=>{const f=mix(t.a,W,.05);return P('M-20 432V404H1220V432Z',mix(mix('#2f8fb8',t.d,.25),N,t.e?.4:0))+S(12,i=>L(`M${i*104} ${410+i%3*7}h44`,W,3,'opacity=".5"'))+R(-20,344,1240,16,mix(f,N,.2))+R(-20,336,1240,9,f)+S(3,i=>{const x=170+i*430;return L(`M${x-215} 338Q${x} 300 ${x} 176Q${x} 300 ${x+215} 338`,t.b,6)+S(9,k=>{const u=(k-4)*40;return k===4?'':L(`M${x+u} 338V${338-108*(1-Math.abs(u)/215)**2.2}`,t.b,2.5)})+P(`M${x-16} 420L${x-9} 164H${x+9}L${x+16} 420Z`,f)+R(x-24,214,48,9,f)+R(x-24,280,48,9,f)})},
arvore:t=>{const m=mix('#6b4526',t.k,.2),f=mix('#2f8a3c',t.a,.4);return P('M520 432Q566 380 562 250L540 196L574 230L600 160L618 232L664 190L640 256Q640 384 690 432Q640 420 604 432Q566 420 520 432Z',m)+[[470,200,70],[540,150,74],[632,142,80],[716,190,72],[600,196,70],[416,236,44],[770,232,46]].map(([x,y,r],i)=>C(x,y,r,mix(f,i%2?N:W,i%2?.14:.05))).join('')+R(524,276,152,58,mix('#b07a44',t.b,.2))+P('M506 280L534 242H666L694 280Z',mix(t.b,N,.1))+jan(t,540,292,4,1,34,0,20,22)+R(514,332,172,8,m)+L('M560 340V430M584 340V430'+S(6,i=>`M560 ${352+i*14}H584`),mix('#d9b27a',t.k,.1),4)+[[430,372],[762,366]].map(([x,y])=>R(x-36,y,72,40,mix('#b07a44',t.b,.2))+P(`M${x-48} ${y+4}L${x} ${y-34}L${x+48} ${y+4}Z`,t.a)+R(x-9,y+14,18,26,t.k)+L(`M${x-28} ${y+40}V432M${x+28} ${y+40}V432`,m,6)).join('')},
gotico:t=>{const w=mix(t.d,t.a,.3),r=mix(t.d,N,.35),tor=(x,y,l)=>R(x,y,l,H-y,w)+P(`M${x-8} ${y+2}L${x+l/2} ${y-l*1.6}L${x+l+8} ${y+2}Z`,r)+P(`M${x+l/2-8} ${y+42}V${y+24}Q${x+l/2} ${y+10} ${x+l/2+8} ${y+24}V${y+42}Z`,'#ffd97a');return R(440,322,320,110,mix(w,N,.12))+P('M430 326L470 280H730L770 326Z',r)+tor(424,292,50)+tor(726,292,50)+tor(498,252,44)+tor(658,252,44)+R(550,236,100,196,mix(w,W,.05))+P('M540 238L600 138L660 238Z',r)+L('M600 138V110M590 120H610',t.b,4)+C(600,284,22,t.b)+L('M600 262V306M578 284H622M584 268L616 300M616 268L584 300',r,3)+P('M572 432V376Q600 336 628 376V432Z',N)+P('M580 432V380Q600 352 620 380V432Z',mix(t.b,N,.3))+[486,526,664,704].map(x=>P(`M${x-8} 384V360Q${x} 346 ${x+8} 360V384Z`,'#ffd97a')).join('')+S(5,i=>P(`M${380+i*110} ${170+i%2*40}q-10 -12 -22 -4q6 2 8 10q8 -2 14 4q6 -6 14 -4q2 -8 8 -10q-12 -8 -22 4Z`,N))},
lab:t=>{const w=mix('#aeb6bc',t.a,.22);return R(420,340,360,92,w)+R(420,340,360,8,t.b)+jan(t,436,362,11,2,31,28,20,14)+R(560,250,80,182,mix(w,W,.2))+jan(t,572,266,2,5,32,28,24,12)+P('M540 252Q600 176 660 252Z',mix('#8fcbee',t.a,.2))+L('M600 178V252M566 222Q600 210 634 222',w,4)+[[466,340,1],[734,340,-1]].map(([x,y,k])=>L(`M${x} ${y}V${y-46}`,mix(w,N,.35),7)+`<g transform="translate(${x} ${y-54}) scale(${k} 1) rotate(-28)">${P('M-46 0A46 46 0 0 0 46 0Z',mix(w,W,.45))+E(0,0,46,10,mix(w,N,.12))+L('M0 0V-34',mix(w,N,.35),4)+C(0,-36,6,t.b)}</g>`).join('')+R(584,392,32,40,t.k)+L('M600 178V142M588 156H612',mix(w,N,.35),4)+C(600,140,6,t.b)},
lojas:t=>S(7,i=>{const x=378+i*64,h=[120,170,140,220,150,186,128][i],f=mix([t.a,t.b,t.d][i%3],W,.18);return R(x,H-h,60,h,f)+jan(t,x+9,H-h+34,2,Math.max(1,(h-90)/26|0),24,26,17,15)+R(x+5,H-h+8,50,18,mix(t.b,W,i%2?.7:.1))+S(3,k=>R(x+10+k*14,H-h+13,9,8,i%2?t.a:t.k))+R(x+5,H-44,50,44,mix(t.k,N,.2))+R(x+9,H-34,42,34,'#ffe9a0')+P(`M${x} ${H-44}h60l4 14h-68Z`,i%2?t.a:t.b)+S(3,k=>P(`M${x+10+k*20} ${H-44}h10l1 14h-11Z`,W))})+R(560,150,80,54,t.k)+R(566,156,68,42,t.a)+P('M592 164L616 177L592 190Z',W),
roda:t=>ED.lojas({...t,r:()=>.5}).replace(/^/,`<g transform="translate(180 173) scale(.7 .6)">`)+'</g>'+L('M600 236L540 432M600 236L660 432',t.d,9)+C(600,236,112,'none',`stroke="${t.a}" stroke-width="9"`)+C(600,236,84,'none',`stroke="${mix(t.a,W,.4)}" stroke-width="4"`)+S(12,i=>`<path d="M600 236V124" stroke="${mix(t.a,W,.4)}" stroke-width="3" transform="rotate(${i*30} 600 236)"/>`)+S(12,i=>{const a=i*Math.PI/6,x=600+112*Math.sin(a),y=236-112*Math.cos(a);return R(x-11,y-2,22,20,[t.b,'#ffd23f','#ff7a59'][i%3],'rx="6"')+R(x-7,y+2,14,7,W)})+C(600,236,13,t.b),
base:t=>{const m=mix(t.d,'#6a7484',.35),g=mix(t.b,W,.15);return P('M380 432L420 378H780L820 432Z',m)+P('M440 380Q450 224 600 214Q750 224 760 380Z',mix(m,t.a,.3))+P('M470 372Q482 246 600 238Q718 246 730 372Z',mix(t.a,N,.15),'opacity=".85"')+L('M600 238V372M540 250Q516 304 516 372M660 250Q684 304 684 372M480 310H720',g,3,'opacity=".8"')+P('M600 262L636 316L600 370L564 316Z',g)+P('M600 262L636 316L600 370Z',mix(g,t.a,.4))+S(9,i=>C(440+i*40,404,6,g))+[[416,250],[768,250]].map(([x,y])=>P(`M${x} 384L${x+8} ${y}L${x+16} 384Z`,m)+C(x+8,y,8,g)).join('')+P('M572 432V398H628V432Z',N)+C(600,316,96,g,'opacity=".13"')},
cristal:t=>{const f=mix('#bfe9f7',t.a,.2),h=[[430,250,46],[482,190,56],[546,140,60],[610,116,66],[678,176,56],[738,240,48]];return h.map(([x,y,l],i)=>P(`M${x-l/2} 432L${x-l*.42} ${y+50}L${x} ${y}L${x+l*.42} ${y+50}L${x+l/2} 432Z`,mix(f,i%2?t.a:W,.22))+P(`M${x} ${y}L${x+l*.42} ${y+50}L${x+l/2} 432H${x+4}Z`,mix(f,t.d,.3))+P(`M${x-l*.28} ${y+64}L${x-4} ${y+22}V${y+120}Z`,W,'opacity=".6"')).join('')+R(446,352,308,80,mix(f,W,.45))+R(446,344,308,12,W)+S(7,i=>P(`M${466+i*42} 416V384Q${478+i*42} 366 ${490+i*42} 384V416Z`,i===3?t.d:mix(t.a,t.d,.35)))+neveL(t,440,344,320)+S(16,i=>P(`M${450+i*20} 356l3 ${12+i%3*7}l3 -${12+i%3*7}Z`,'#eefaff'))},
vulcao:t=>{const m=mix(t.d,'#4a3030',.4),q=mix(t.a,'#ff8a1e',.45);return P('M330 432L520 214L556 224L600 210L650 226L684 212L870 432Z',m)+P('M650 226L684 212L870 432H700Z',mix(m,N,.3))+P('M520 214L556 224L600 210L650 226L684 212L672 240L690 330L660 290L640 380L612 270L586 330L566 262L540 300L532 238Z',q)+P('M556 224L600 210L650 226L632 244L612 236L590 250L570 238Z','#ffe27a')+S(4,i=>C(560+i*26,176-i*26,30+i*9,mix(m,W,.14),`opacity="${.75-i*.13}"`))+R(516,356,168,76,mix(m,N,.35))+R(508,346,184,12,mix(m,W,.16))+S(4,i=>P(`M${532+i*38} 432V384Q${543+i*38} 368 ${554+i*38} 384V432Z`,q))+S(7,i=>C(520+i*28,190-(i*37%80),4,q))},
ruina:t=>{const m=mix('#7e7a7c',t.d,.42),s=mix(m,N,.3);return P('M400 432V316L424 300L436 326L462 290L484 318L500 432Z',m)+P('M700 432L712 280L734 306L756 270L772 312L800 326V432Z',m)+P('M536 432V226L558 206L572 232L598 190L622 224L648 212L660 432Z',mix(m,W,.08))+P('M612 216L622 224L648 212L660 432H616Z',s)+[[430,344],[452,384],[734,334],[754,376],[566,262],[626,262],[566,312],[626,312]].map(([x,y],i)=>R(x,y,18,26,i%3?N:t.b)).join('')+P('M576 432V376Q600 350 624 376V432Z',N)+S(10,i=>rocha(t,400+i*44,434,.35+t.r()*.35,i%2?m:s))+L('M548 246L560 300L552 340L566 400M640 250L632 310L644 360',t.b,4,'opacity=".8"')},
piramide:t=>{const m=mix('#e2b45c',t.a,.2),s=mix(m,'#7a4a1c',.4);return P('M330 432L470 270L610 432Z',mix(m,W,.1))+P('M470 270L610 432H500Z',s)+P('M620 432L744 292L868 432Z',mix(m,W,.1))+P('M744 292L868 432H770Z',s)+P('M430 432L600 206L770 432Z',m)+P('M600 206L770 432H640Z',s)+S(8,i=>L(`M${600-(i+1)*19.500} ${236+i*25}H${600+(i+1)*20*.5}`,s,2,'opacity=".6"'))+P('M600 206L622 236H578Z',t.b)+P('M574 432V384H626V432Z',s)+P('M582 432V392H618V432Z',N)+R(558,376,84,9,t.b)+[[536],[652]].map(([x])=>P(`M${x} 432L${x+3} 330L${x+8} 318L${x+13} 330L${x+16} 432Z`,mix(m,W,.25))).join('')},
palacio:t=>{const w=mix('#f6ead0',t.a,.12),tor=(x,y,l,f)=>R(x-l/2,y,l,H-y,mix(w,W,.2))+R(x-l/2-5,y-6,l+10,8,t.b)+P(`M${x-l*.42} ${y-6}Q${x-l*.95} ${y-l*.75} ${x} ${y-l*1.5}Q${x+l*.95} ${y-l*.75} ${x+l*.42} ${y-6}Z`,f)+P(`M${x} ${y-l*1.5}Q${x+l*.95} ${y-l*.75} ${x+l*.42} ${y-6}H${x+l*.1}Q${x+l*.4} ${y-l*.75} ${x} ${y-l*1.5}Z`,mix(f,N,.18))+L(`M${x} ${y-l*1.5}v-14`,t.b,4)+C(x,y-l*1.5-16,4,t.b);return R(424,336,352,96,w)+R(424,328,352,10,t.b)+S(9,i=>P(`M${434+i*39} 414V376Q${446+i*39} 352 ${458+i*39} 376V414Z`,mix(t.d,t.a,.3)))+tor(424,304,34,t.a)+tor(776,304,34,t.a)+tor(506,274,46,mix(t.a,t.b,.45))+tor(694,274,46,mix(t.a,t.b,.45))+tor(600,258,86,t.a)+P('M574 432V370Q600 326 626 370V432Z',t.d)+P('M600 286q-14 14 0 34q14 -20 0 -34Z',t.b)+(t.neve?R(420,322,360,9,'#fff','rx="4"'):'')},
estupa:t=>{const g=mix('#e8b43a',t.b,.3),v=mix(t.a,'#a0301c',.3);const q=(x,y,s)=>G(x,y,s,P('M-46 0Q-40 -40 -26 -58Q-8 -76 0 -170Q8 -76 26 -58Q40 -40 46 0Z',g)+P('M0 -170Q8 -76 26 -58Q40 -40 46 0H12Q16 -60 0 -170Z',mix(g,N,.16))+S(4,i=>R(-34+i*5,-22-i*14,68-i*10,4,mix(g,W,.4))));return R(408,406,384,26,mix('#d9c7a4',t.a,.15))+R(436,352,328,56,mix(W,g,.12))+S(8,i=>R(440+i*45,352,12,56,g))+P('M410 356L460 312H740L790 356Q600 340 410 356Z',v)+P('M470 316L512 276H688L730 316Q600 302 470 316Z',v)+P('M410 356L396 340M790 356L804 340',g)+L('M410 356Q398 350 396 336M790 356Q802 350 804 336M470 316Q460 310 458 298M730 316Q740 310 742 298',g,5)+q(600,284,.9)+q(446,412,.72)+q(754,412,.72)+R(578,364,44,44,t.d)},
muralha:t=>{const m=mix('#b8a58a',t.a,.14),s=mix(m,N,.25),am=(x,y,w,n)=>S(n,i=>R(x+i*w/n,y-10,w/n*.6,11,m));return P('M-20 440V380Q160 330 330 366L430 380V440ZM1220 440V372Q1040 326 880 366L770 380V440Z',s)+S(11,i=>R(-10+i*40,362-Math.sin(i/10*3)*18,20,14,s)+R(790+i*40,362-Math.sin(i/10*3)*18,20,14,s))+R(420,330,360,102,m)+am(420,330,360,14)+S(3,i=>L(`M430 ${352+i*24}H770`,s,2))+P('M566 432V384Q600 350 634 384V432Z',t.d)+R(486,266,228,56,mix('#a3271a',t.a,.4))+S(7,i=>R(492+i*35,266,8,56,t.b))+P('M452 272Q482 262 500 226H700Q718 262 748 272L736 280H464Z',mix(t.d,N,.1))+R(464,275,272,5,t.b)+R(532,198,136,30,mix('#a3271a',t.a,.4))+P('M502 204Q532 194 550 160H650Q668 194 698 204L688 211H512Z',mix(t.d,N,.1))+R(512,206,176,5,t.b)+C(600,300,14,t.b)},
castelo:t=>{const m=mix('#a9a69c',t.a,.16),s=mix(m,t.d,.4),w=t.e?mix(m,t.d,.45):m,am=(x,y,l,n)=>S(n,i=>R(x+i*l/n,y-11,l/n*.58,12,w)),tor=(x,y,l,f)=>R(x,y,l,H-y,w)+R(x+l*.7,y,l*.3,H-y,s,'opacity=".5"')+am(x-4,y,l+8,4)+R(x-4,y,l+8,7,s)+(f?P(`M${x-6} ${y-8}L${x+l/2} ${y-l*1.45}L${x+l+6} ${y-8}Z`,f)+L(`M${x+l/2} ${y-l*1.45}v-22`,s,3)+P(`M${x+l/2+1} ${y-l*1.45-22}l22 7l-22 7Z`,t.b):'')+P(`M${x+l/2-6} ${y+44}V${y+26}Q${x+l/2} ${y+16} ${x+l/2+6} ${y+26}V${y+44}Z`,t.e?'#ffd97a':t.k);return R(430,330,340,102,w)+am(430,330,340,15)+S(3,i=>L(`M440 ${354+i*22}H760`,s,2,'opacity=".6" stroke-dasharray="22 10"'))+tor(412,290,52,t.a)+tor(736,290,52,t.a)+tor(512,250,50,t.a)+tor(638,250,50,t.a)+R(558,280,84,152,mix(w,W,.08))+am(558,280,84,5)+P('M572 432V384Q600 350 628 384V432Z',t.k)+L('M586 432V376M600 432V368M614 432V376M574 400H626',s,3)+P('M582 296H618V332L600 344L582 332Z',t.a)+P('M582 308H618V318H582Z',t.b)+neveL(t,430,320,80)},
torreao:t=>{const m=mix('#b7a890',t.a,.18),s=mix(m,N,.3);return P('M400 432Q420 392 480 388H720Q780 392 800 432Z',mix('#7a7468',t.k,.2))+P('M520 392L534 156H666L680 392Z',t.e?mix(m,t.d,.4):m)+P('M620 156H666L680 392H624Z',s,'opacity=".55"')+R(522,140,156,18,s)+S(7,i=>R(524+i*23,128,13,14,s))+S(5,i=>L(`M${533-i*3} ${190+i*42}H${667+i*3}`,s,3))+S(15,i=>P(`M${552+i%3*42} ${182+(i/3|0)*42}v-16q6 -9 12 0v16Z`,t.e?'#ffd97a':t.k))+P('M580 392V368Q600 348 620 368V392Z',t.k)+L('M600 128V88',s,4)+P('M602 88q20 -8 34 0t30 0v26q-16 8 -30 0t-34 0Z',t.a)+R(430,330,72,62,mix(m,N,.12))+R(698,330,72,62,mix(m,N,.12))+P('M422 334L466 300L510 334ZM690 334L734 300L778 334Z',t.b)},
coliseu:t=>{const m=mix('#dcbf90',t.a,.12),w=t.e?mix(m,t.d,.35):m,s=mix(w,'#5a3a1c',.4);return P('M378 432V262L520 244L552 262L640 238L822 270V432Z',w)+P('M378 262L520 244L552 262L640 238L822 270V282H378Z',mix(w,W,.25))+[290,342,392].map((y,r)=>R(378,y-12,444,5,s)+S(12,i=>P(`M${388+i*36.500} ${y+34}V${y+12}Q${400+i*36.500} ${y-6} ${412+i*36.500} ${y+12}V${y+34}Z`,t.e&&i%3?'#ffb84a':mix(s,t.d,.35)))).join('')+R(566,372,68,60,s)+P('M574 432V394Q600 366 626 394V432Z',t.d)+[440,520,680,760].map((x,i)=>bandeira(x,256,46,i%2?t.a:t.b,W)).join('')},
estadio:t=>{const w=mix(t.l,W,.35),v=t.e?mix(w,t.d,.35):w;return P('M362 432Q352 350 392 318H808Q848 350 838 432Z',v)+S(13,i=>P(`M${380+i*34} 432L${392+i*32} 322h12L${394+i*34} 432Z`,i%2?t.a:mix(v,t.d,.25)))+E(600,318,238,58,mix(v,N,.12))+E(600,316,226,50,mix(v,W,.4))+E(600,322,176,34,mix(t.d,N,.2))+E(600,328,158,24,'#2f9a58')+L('M600 304V352M560 328A40 12 0 0 0 640 328A40 12 0 0 0 560 328',W,2.5,'opacity=".8"')+P('M374 316Q600 212 826 316Q600 246 374 316Z',t.a)+P('M392 306Q600 224 808 306Q600 256 392 306Z',mix(t.b,W,.2))+[[420,-1],[780,1],[500,-1],[700,1]].map(([x,k],i)=>{const y=i<2?206:180;return L(`M${x} ${i<2?300:276}V${y}`,mix(v,N,.4),5)+R(x-20,y-20,40,22,mix(v,N,.45),'rx="3"')+S(6,q=>C(x-13+q%3*13,y-14+(q/3|0)*10,4,'#fff6c8'))+(t.e?P(`M${x-16} ${y}L${x-k*190-60} 432H${x-k*190+60}L${x+16} ${y}Z`,'#fff6c8','opacity=".1"'):'')}).join('')+R(556,378,88,54,t.d)+R(556,370,88,10,t.b)},
arena:t=>{const m=mix('#c8562c',t.a,.4),c=mix('#f5e2b8',t.b,.2);return R(384,302,432,130,m)+R(384,296,432,9,c)+S(12,i=>P(`M${394+i*35.500} 414V350Q${407+i*35.500} 328 ${420+i*35.500} 350V414Z`,mix(t.d,N,.15))+L(`M${394+i*35.500} 414V350Q${407+i*35.500} 328 ${420+i*35.500} 350V414`,c,4))+[[384],[764]].map(([x])=>R(x-6,252,64,180,mix(m,N,.1))+P(`M${x-12} 254H${x+64}L${x+26} 214Z`,t.b)+P(`M${x+14} 300V280Q${x+26} 264 ${x+38} 280V300Z`,c)).join('')+R(530,240,140,192,mix(m,W,.06))+P('M518 242Q600 178 682 242Z',c)+P('M534 240Q600 192 666 240Z',t.a)+P('M556 432V334Q600 272 644 334V432Z',c)+P('M568 432V340Q600 292 632 340V432Z',t.d)+C(600,268,14,t.b)},
arranha:t=>S(9,i=>{const h=[150,230,180,280,316,250,200,240,140][i],x=378+i*50,f=mix([t.a,mix(t.a,W,.45),t.d][i%3],'#8fa6c0',.3);return R(x,H-h,44,h,f)+R(x+34,H-h,10,h,mix(f,N,.18))+jan(t,x+6,H-h+12,2,h/20-2|0,14,20,9,11)+(i===4?P(`M${x} ${H-h}L${x+22} ${H-h-52}L${x+44} ${H-h}Z`,mix(f,W,.2))+L(`M${x+22} ${H-h-52}v-20`,t.b,4):R(x-2,H-h-5,48,6,i%2?t.b:t.a))}),
cascata:t=>{const m=mix('#6e6a5a',t.a,.25),v=mix('#3a8f45',t.a,.3);return P('M340 432L372 214Q440 186 520 206L540 432Z',m)+P('M860 432L828 210Q760 184 682 204L660 432Z',m)+P('M352 246Q380 190 446 194T524 214L520 234Q440 214 352 246ZM848 244Q820 186 756 190T678 212L682 232Q760 212 848 244Z',v)+P('M520 210Q600 196 682 208L672 432H530Z',mix('#8fdcf5',t.b,.06))+S(8,i=>L(`M${538+i*18} ${222+i%3*10}V${400+i%2*16}`,W,5,'opacity=".65"'))+E(600,428,130,18,W,'opacity=".85"')+C(520,420,16,W)+C(684,422,18,W)+E(600,166,150,20,mix(t.l,W,.4))+E(600,160,130,14,mix(t.d,N,.1))+E(600,162,108,10,'#2f9a58')+R(462,166,276,18,t.b,'rx="8"')+S(6,i=>R(490+i*42,180,9,36,mix(t.l,t.k,.2)))},
cabana:t=>[[430,1],[770,1],[600,1.75]].map(([x,s])=>G(x,432,s,R(-42,-52,84,52,mix('#b98148',t.a,.12))+S(7,i=>R(-42+i*13,-52,3,52,mix('#7a4d26',t.k,.2)))+P('M-62 -46L0 -118L62 -46Q46 -40 38 -48Q24 -38 12 -48Q0 -38 -12 -48Q-24 -38 -38 -48Q-46 -40 -62 -46Z',mix(t.e?mix('#d1a458',t.d,.3):'#d9ac5c',t.b,.12))+L('M-40 -58L-12 -100M-14 -56L-4 -104M14 -56L4 -104M40 -58L12 -100',mix('#8a6228',t.k,.1),2.5)+P('M-14 0V-28Q0 -44 14 -28V0Z',t.k)+R(-36,-34,14,12,t.a)+R(22,-34,14,12,t.a)+L('M0 -118V-134',t.a,4)+P('M0 -134h18l-5 6l5 6h-18Z',t.b))).join(''),
mansao:t=>{const w=mix(t.l,t.a,.28),v=mix(w,t.d,.3),r=mix(t.d,N,.15);return R(396,320,408,112,v)+P('M384 324L426 278H774L816 324Z',r)+jan(t,412,338,5,2,30,42,16,28)+jan(t,652,338,5,2,30,42,16,28)+R(536,276,128,156,mix(v,W,.12))+P('M522 278L600 224L678 278Z',t.a)+S(4,i=>R(542+i*36,300,10,132,mix(v,W,.4)))+R(536,292,128,8,t.b)+P('M578 432V376Q600 350 622 376V432Z',N)+[[416],[754]].map(([x])=>R(x,250,30,74,v)+P(`M${x-6} 252L${x+15} 206L${x+36} 252Z`,r)+R(x+9,264,12,22,'#ffd97a')).join('')+S(18,i=>L(`M${-10+i*24} 432v-34M${820+i*24} 432v-34`,N,4))+L('M-20 408H390M810 408H1220',N,4)},
nave:t=>{const m=mix(t.d,'#7a8494',.42),g=mix(t.b,W,.2);return E(600,420,220,18,g,'opacity=".28"')+P('M540 300L470 432H730L660 300Z',g,'opacity=".22"')+P('M330 262Q430 214 600 210T870 262Q770 322 600 326T330 262Z',m)+P('M330 262Q430 296 600 298T870 262Q770 322 600 326T330 262Z',mix(m,N,.35))+P('M498 220Q520 140 600 136T702 220Q600 236 498 220Z',mix(t.a,'#a8e0ff',.35))+P('M520 208Q536 158 582 148Q548 176 544 212Z',W,'opacity=".5"')+S(9,i=>C(392+i*52,274+Math.sin(i/8*3.14)*20,8,g))+P('M380 250L300 190L340 256ZM820 250L900 190L860 256Z',t.a)+L('M600 136V104',m,5)+C(600,102,7,g)+R(420,404,360,28,mix(m,N,.2))+R(420,398,360,8,g)},
torre:t=>{const f=mix('#6c5a50',t.d,.4);return P('M508 432Q576 350 588 190H612Q624 350 692 432H650Q628 384 600 384T550 432Z',f)+R(558,314,84,11,mix(f,W,.15))+R(576,240,48,9,mix(f,W,.15))+R(582,184,36,9,mix(f,W,.15))+P('M590 184L600 100L610 184Z',f)+L('M566 312L634 356M634 312L566 356M578 312L618 252M622 312L582 252M584 238L612 196M616 238L588 196',mix(f,t.h[1],.65),4)+P('M600 100h30v18h-30Z',t.b)+R(600,100,10,18,'#2b4fa0')+R(610,100,10,18,W)+esp(R(400,362,104,70,mix(t.l,W,.4))+P('M392 364L410 332H494L512 364Z',t.a)+jan(t,412,376,4,2,23,26,13,17)+S(4,i=>C(420+i*24,428,14,mix('#3a8f45',t.a,.1))))},
sagrada:t=>{const m=mix('#dfb983',t.a,.12),s=mix(m,'#6a3f22',.35),q=(x,y,l,f)=>P(`M${x-l/2} 432V${y+90}Q${x-l*.42} ${y+26} ${x} ${y}Q${x+l*.42} ${y+26} ${x+l/2} ${y+90}V432Z`,m)+P(`M${x} ${y}Q${x+l*.42} ${y+26} ${x+l/2} ${y+90}V432H${x+l*.12}Q${x+l*.2} ${y+80} ${x} ${y}Z`,s,'opacity=".5"')+S(5,i=>R(x-3,y+48+i*26,6,15,s,'rx="3"'))+C(x,y-3,8,f)+L(`M${x} ${y-10}v-12`,f,4);return R(418,340,364,92,m)+S(8,i=>P(`M${428+i*45} 420V376Q${440+i*45} 350 ${452+i*45} 376V420Z`,[t.a,t.b,mix(t.d,W,.3)][i%3]))+q(456,232,46,t.a)+q(744,232,46,t.a)+q(514,184,52,t.b)+q(686,184,52,t.b)+q(600,132,72,t.a)+P('M560 432V378Q600 316 640 378V432Z',s)+P('M570 432V384Q600 336 630 384V432Z',t.d)+C(600,302,18,t.b)+C(600,302,10,t.a)},
teatro:t=>{const w=mix(t.l,W,.25),v=t.e?mix(w,t.d,.25):w;return P('M390 432V350Q390 330 420 330H780Q810 330 810 350V432Z',v)+[0,1,2].map(i=>P(`M${408+i*46} 334Q${430+i*46} ${212-i*22} ${544+i*24} ${198-i*16}Q${528+i*20} 280 ${534+i*14} 334Z`,mix(w,i%2?t.b:W,.4))+P(`M${792-i*46} 334Q${770-i*46} ${212-i*22} ${656-i*24} ${198-i*16}Q${672-i*20} 280 ${666-i*14} 334Z`,mix(w,i%2?t.a:t.b,.35))).join('')+jan(t,412,352,13,1,29,0,17,40)+R(560,346,80,86,t.d)+P('M566 432V352Q600 350 634 352V432Q622 392 600 352Q578 392 566 432Z',t.a)+R(550,338,100,9,t.b)},
tenda:t=>P('M372 432L398 338Q600 300 802 338L828 432Z',mix(t.l,W,.4))+S(7,i=>P(`M${400+i*58} ${336-Math.sin((i+.5)/7*3.14)*17}L${376+i*65} 432h33L${429+i*57} ${336-Math.sin((i+1)/7*3.14)*17}Z`,t.a))+P('M388 344Q540 296 600 182Q660 296 812 344Q600 306 388 344Z',mix(t.l,W,.4))+P('M600 182Q584 286 470 326L520 317Q590 280 600 182ZM600 182Q616 286 730 326L680 317Q610 280 600 182ZM600 182Q600 270 582 312H618Q600 270 600 182Z',t.a)+S(13,i=>P(`M${388+i*32.600} ${344-Math.sin(i/12*3.14)*30}q16 24 32.600 0Z`,t.b))+P('M560 432L600 338L640 432Z',t.d)+P('M560 432L600 338Q584 400 578 432ZM640 432L600 338Q616 400 622 432Z',t.b)+L('M600 182V140',t.d,5)+P('M602 140L642 152L602 165Z',t.b)+L('M388 344L330 432M812 344L870 432',mix(t.l,t.k,.3),3),
futuro:t=>{const w=mix(t.l,W,.5),v=t.e?mix(t.d,'#7c88a4',.4):w,g=mix(t.b,W,.1);return S(7,i=>{const h=[130,190,150,0,160,200,120][i],x=392+i*62;return h?P(`M${x} 432V${H-h+22}Q${x} ${H-h} ${x+22} ${H-h}H${x+44}V432Z`,mix(v,i%2?t.a:t.d,.22))+R(x+8,H-h+26,5,h-40,g)+R(x+20,H-h+26,5,h-60,mix(t.a,W,.3)):''})+P('M560 432Q584 300 576 150Q600 108 624 150Q616 300 640 432Z',v)+P('M600 126Q616 134 624 150Q616 300 640 432H606Z',mix(v,N,.2))+E(600,226,96,16,mix(v,N,.15))+E(600,220,96,14,mix(v,W,.25))+E(600,218,70,8,g)+E(600,300,70,12,mix(v,W,.2))+E(600,298,50,6,g)+L('M600 118V84',g,4)+C(600,82,6,g)+L('M360 360Q600 300 840 360',g,5,'opacity=".7"')+L('M360 360Q600 300 840 360',W,2,'opacity=".7"')+S(3,i=>R(430+i*150,330-i%2*14,34,11,t.a,'rx="5"'))},
torrelogio:t=>ED.futuro(t)+C(600,190,52,W,`stroke="${t.a}" stroke-width="9"`)+C(600,190,38,'none',`stroke="${t.b}" stroke-width="3"`)+L('M600 190V158M600 190L622 202',t.d,6)+S(12,i=>`<path d="M600 148v8" stroke="${t.d}" stroke-width="4" transform="rotate(${i*30} 600 190)"/>`),
neon:t=>P('M370 432L410 300H790L830 432Z',mix(t.d,N,.3))+R(410,292,380,10,t.b)+S(3,i=>L(`M${392+i*14} ${412-i*24}H${808-i*14}`,i%2?t.b:t.a,4))+P('M470 300Q600 120 730 300Z',mix(t.d,N,.15))+L('M470 300Q600 120 730 300M506 300Q600 164 694 300M544 300Q600 206 656 300',t.b,5)+[[430,238],[770,238],[520,176],[680,176],[600,232]].map(([x,y],i)=>C(x,y,i>3?26:20,N)+C(x,y,i>3?26:20,'none',`stroke="${i%2?t.a:t.b}" stroke-width="6"`)+C(x,y,i>3?12:9,i%2?t.b:t.a)).join('')+P('M546 404L594 424L588 432L536 414ZM654 404L606 424L612 432L664 414Z',t.b)+C(600,372,13,W)+[[420,-150],[780,150],[540,-60],[660,60]].map(([x,d])=>P(`M${x} 300L${x+d-22} 40H${x+d+22}Z`,t.b,'opacity=".14"')).join(''),
observatorio:t=>{const w=mix(t.l,t.a,.12),v=t.e?mix(w,t.d,.3):w;return R(400,344,400,88,v)+jan(t,414,360,4,2,32,32,18,20)+jan(t,668,360,4,2,32,32,18,20)+R(400,336,400,9,t.a)+R(530,286,140,146,mix(v,W,.15))+P('M518 288Q518 186 600 186T682 288Z',mix('#c8ccd4',t.a,.2))+P('M584 187L622 188L640 286H590Z',N)+`<g transform="rotate(28 604 236)">${R(594,150,24,96,t.b)+R(590,144,32,12,t.a)}</g>`+R(514,284,172,9,t.b)+P('M574 432V376Q600 350 626 376V432Z',t.d)+jan(t,544,310,4,1,32,0,16,22)},
cupulas:t=>[[430,86,54],[770,86,54],[520,140,70],[682,132,66],[600,206,96]].map(([x,h,r],i)=>{const f=mix([t.a,t.b][i%2],W,.18);return P(`M${x-r} 432Q${x-r*1.1} ${H-h*.9} ${x} ${H-h}Q${x+r*1.1} ${H-h*.9} ${x+r} 432Z`,f)+P(`M${x} ${H-h}Q${x+r*1.1} ${H-h*.9} ${x+r} 432H${x+r*.4}Q${x+r*.6} ${H-h*.7} ${x} ${H-h}Z`,mix(f,t.d,.3))+S(i>2?6:3,k=>C(x-r*.5+k%3*r*.42,H-h*.62+(k/3|0)*r*.42,r*.13,k%2?'#fff2b0':t.d))+L(`M${x} ${H-h}v-20`,t.d,4)+C(x,H-h-22,6,t.b)+(i===4?P('M574 432V390Q600 356 626 390V432Z',t.d):'')}).join(''),
planta:t=>{const v=mix('#3f9a34',t.a,.4),f=t.b;return P('M580 432Q566 320 594 236H610Q640 330 622 432Z',v)+[[-1],[1]].map(([k])=>`<g transform="translate(600 0) scale(${k} 1)">${P('M8 372Q90 300 190 340Q120 402 8 392Z',mix(v,W,.12))+P('M8 320Q60 250 140 262Q96 330 8 338Z',mix(v,N,.1))+L('M12 382Q100 334 180 342M12 330Q66 276 130 268',mix(v,N,.3),3)}</g>`).join('')+S(8,i=>`<ellipse cx="600" cy="150" rx="30" ry="58" fill="${i%2?f:mix(f,W,.25)}" transform="rotate(${i*45} 600 206)"/>`)+C(600,206,38,'#ffd23f')+S(9,i=>C(582+i%3*18,190+(i/3|0)*16,4,'#a8641c'))+[[452,.8],[752,.9]].map(([x,s])=>G(x,432,s,P('M-12 0Q-18 -50 -10 -78H14Q22 -50 14 0Z','#f2e6c8')+P('M-58 -70Q-46 -132 2 -134T62 -70Q2 -54 -58 -70Z',f)+C(-22,-96,9,W)+C(14,-110,11,W)+C(38,-86,7,W)+R(-7,-26,15,26,t.d,'rx="7"'))).join('')},
cratera:t=>P('M360 432Q400 356 470 340H730Q800 356 840 432Z',mix('#8a6a40',t.d,.15))+E(600,342,132,17,mix('#8a6a40',N,.35))+P('M476 344Q520 200 560 176Q600 150 648 180Q690 214 724 344Z',mix('#9aa06a',t.a,.35))+L('M520 330Q540 230 572 190M600 336V172M680 330Q664 230 632 190',mix(t.d,N,.1),4,'opacity=".6"')+R(566,300,68,46,t.d)+P('M556 304L600 268L644 304Z',t.b)+[[440,392,.8],[760,392,.8]].map(([x,y,s])=>G(x,y,s,P('M-6 40Q-14 -20 14 -62Q26 -88 48 -86L62 -76L42 -70Q34 -64 34 -40Q40 0 22 40Z',mix('#6a8f4a',t.a,.3))+C(44,-80,2.500,N))).join('')+P('M610 120q-34 -26 -74 -8q30 0 44 14q-10 10 -4 18q14 -12 28 -10q14 -2 28 10q6 -8 -4 -18q14 -14 44 -14q-34 -16 -62 8Z',mix(t.d,N,.2)),
celeste:t=>{const m=mix(t.a,W,.3),g=mix(t.b,W,.3);return E(600,424,210,18,g,'opacity=".25"')+P('M440 390Q470 432 600 434T760 390Q600 366 440 390Z',mix(t.d,t.a,.45))+P('M470 380V300L486 262L502 300V380ZM698 380V300L714 262L730 300V380Z',m)+P('M530 384V240L556 184L582 240V384ZM618 384V240L644 184L670 240V384Z',mix(m,t.a,.3))+P('M568 388V190L600 96L632 190V388Z',m)+P('M600 96L632 190V388H600Z',mix(m,t.d,.35))+C(600,200,17,g)+C(600,200,150,'none',`stroke="${g}" stroke-width="5" opacity=".55"`)+E(600,240,176,30,'none',`stroke="${t.b}" stroke-width="6"`)+S(6,i=>C(600+176*Math.cos(i*1.05+.4),240+30*Math.sin(i*1.05+.4),8,W))+P('M584 390V346Q600 322 616 346V390Z',t.d)+S(5,i=>cristalP(480+i*62,412,.4,g))}};

const par=[60,150,250,330,870,950,1050,1140];
const AD={
arvores:t=>par.map((x,i)=>copa(t,x,H+4+i%2*8,.8+i%3*.18,mix(mix('#4b9a48',t.a,.2),t.d,t.e?.45:0))).join(''),
sakura:t=>par.map((x,i)=>copa(t,x,H+4+i%2*8,.9+i%3*.2,mix(mix('#f7a8c4',t.b,.12),t.d,t.e?.3:0))).join(''),
pinheiros:t=>[30,90,170,240,320,880,950,1020,1100,1170].map((x,i)=>pinheiro(t,x,H+6+i%2*8,.9+i%4*.22)).join(''),
palmeiras:t=>[70,180,290,910,1020,1130].map((x,i)=>palma(t,x,H+8,.9+i%3*.2)).join(''),
fetos:t=>par.map((x,i)=>G(x,H+10,.8+i%3*.2,S(5,k=>P(`M0 0Q${-50+k*25} -46 ${-72+k*36} ${-44-(k===2)*34}Q${-34+k*17} -20 0 0Z`,mix(mix('#3a9a48',t.a,.3),k%2?N:W,.1))))).join(''),
lanternas:t=>esp(L('M-10 250Q150 320 330 262',mix(t.k,W,.2),3)+S(5,i=>{const x=30+i*66,y=268+Math.sin((i+.7)/5*3.14)*24;return E(x,y+16,14,18,i%2?t.b:mix('#e0452c',t.a,.3))+E(x,y+16,6,18,'#ffe9a0','opacity=".6"')+R(x-7,y-4,14,4,t.k)})),
lampioes:t=>[90,230,350,850,970,1110].map(x=>L(`M${x} ${H+6}V${H-84}`,mix(t.k,N,.2),6)+C(x,H-92,28,'#ffe9a0','opacity=".22"')+C(x,H-92,11,'#ffe9a0')).join(''),
holofotes:t=>esp([[110,190],[270,240]].map(([x,y])=>L(`M${x} ${H+6}V${y}`,mix(t.k,'#8a94a0',.4),7)+R(x-26,y-26,52,28,mix(t.k,'#8a94a0',.3),'rx="4"')+S(6,q=>C(x-16+q%3*16,y-19+(q/3|0)*13,5,'#fff6c8'))+(t.e?P(`M${x-22} ${y}L${x+100} ${H}H${x+260}L${x+22} ${y}Z`,'#fff6c8','opacity=".1"'):'')).join('')),
bandeiras:t=>[60,170,280,900,1010,1120].map((x,i)=>bandeira(x,H+6,96+i%2*22,i%2?t.b:t.a,i%2?t.a:mix(t.b,W,.4))).join(''),
rochas:t=>par.map((x,i)=>rocha(t,x,H+10,.8+i%3*.3,mix('#7c756c',t.d,.35))).join(''),
cactos:t=>[80,210,320,890,1000,1120].map((x,i)=>G(x,H+8,.8+i%2*.3,L('M0 0V-84M-24 -36V-50M-24 -36Q-22 -24 0 -24M24 -50V-66M24 -50Q22 -38 0 -38',mix('#3f8a4a',t.a,.15),15))).join(''),
tochas:t=>[80,200,320,880,1000,1120].map(x=>P(`M${x-9} ${H+8}L${x-5} ${H-66}H${x+5}L${x+9} ${H+8}Z`,mix(t.k,'#8a7a68',.3))+R(x-14,H-74,28,10,t.b)+C(x,H-92,34,'#ff9a3a','opacity=".2"')+P(`M${x-11} ${H-74}Q${x-18} ${H-96} ${x} ${H-116}Q${x+18} ${H-96} ${x+11} ${H-74}Z`,mix('#ff8a2a',t.a,.2))+P(`M${x-5} ${H-74}Q${x-8} ${H-88} ${x} ${H-98}Q${x+8} ${H-88} ${x+5} ${H-74}Z`,'#ffe27a')).join(''),
cristais:t=>par.map((x,i)=>cristalP(x,H+10,.7+i%3*.3,mix(i%2?t.b:t.a,W,.12))).join(''),
campas:t=>par.map((x,i)=>G(x,H+10,.8+i%3*.2,i%3===2?R(-5,-62,10,62,mix('#8a8f98',t.d,.4))+R(-20,-46,40,10,mix('#8a8f98',t.d,.4)):P('M-20 0V-40Q-20 -60 0 -60T20 -40V0Z',mix('#8a8f98',t.d,.4))+L('M-9 -38H9M-9 -26H9',mix(t.d,N,.2),3))).join(''),
colunas:t=>[70,170,280,920,1030,1130].map((x,i)=>{const h=i%3?120:72,m=mix('#f6f0e0',t.a,.16);return R(x-16,H-h,32,h+8,m)+R(x+6,H-h,8,h+8,mix(m,t.d,.2))+R(x-22,H-h-8,44,10,mix(m,W,.3))+R(x-22,H+2,44,10,mix(m,t.d,.15))}).join(''),
roseiras:t=>par.map((x,i)=>C(x-18,H-6,24,'#2f7a42')+C(x+18,H-4,26,'#35864a')+C(x,H-22,24,'#3d9152')+S(7,k=>C(x-30+k*10,H-8-(k*17%30),5,i%2?t.b:mix('#e0304a',t.a,.3)))).join(''),
trigo:t=>S(64,i=>{const x=i*19+t.r()*8;return x>400&&x<800?'':L(`M${x} ${H+12}q3 -20 ${t.r()*8-4} -38`,'#d9a93a',3)+E(x+t.r()*4-2,H-30,4,11,'#f0c758')}),
corais:t=>par.map((x,i)=>G(x,H+10,.9+i%3*.3,L('M0 0V-54M0 -18Q-22 -24 -24 -48M0 -28Q20 -34 22 -60M-24 -36L-36 -48',[mix('#ff7a8a',t.a,.1),mix('#ffb25a',t.a,.1),'#c98af0'][i%3],11))).join(''),
barcos:t=>[[150,392],[310,410],[930,400],[1080,388]].map(([x,y],i)=>P(`M${x-34} ${y}H${x+34}L${x+22} ${y+16}H${x-22}Z`,i%2?t.a:t.d)+P(`M${x-2} ${y-4}V${y-58}L${x-30} ${y-4}Z`,W)+P(`M${x+3} ${y-4}V${y-50}L${x+26} ${y-4}Z`,mix(t.b,W,.3))).join('')};

const CHAO={neve:['#f4f9fd','#dcebf5'],areia:['#e6c17c','#cf9f58'],pedra:['#8d8f92','#6c6f74']};
const RELVA={neve:['#d3e4ef','#c4d9e8','#4a7596'],areia:['#b98444','#ad7839','#fff1cf'],pedra:['#5c6068','#545860','#e8eaee'],noite:['#24483e','#204037','#dfeee6']};
const CLIMA={neve:['#fff',26,'50%',[5,10],9],chuva:['#cfe6ff99',34,'2px',[2,2],1.1],petalas:['#f9b4cd',18,'80% 10% 80% 30%',[9,13],11],folhas:['',16,'80% 10% 80% 10%',[9,14],10],brasas:['#ffa63d',20,'50%',[4,7],-8],cinzas:['#c9c5cc',20,'40%',[4,7],12],bolhas:['#ffffff66',16,'50%',[8,18],-13],penas:['#ffffffd9',12,'90% 10% 90% 10%',[8,12],15],confetes:['',22,'2px',[7,11],9],areia:['#f3d9a0aa',18,'50%',[3,6],0],estrelas:['#fff',34,'50%',[2,4],null],nevoa:['#ffffff',4,'50%',[0,0],null],relampagos:['',0,'',[0,0],null]};
const ordem=Object.entries(T);
/* os dados só ficam prontos aqui: uma entrada por equipa, pela posição */
for(const[g,l]of ordem)TEMAS[g]=l.split('\n').map(x=>x.trim().split('|'));
const memo={};
TEMAS.de=(g,i,chave)=>memo[chave]??=(()=>{const x=TEMAS[g]?.[i];if(!x)return null;const[cores,modo,fundo,ed,ad,clima,rel='']=x,[a,b,d]=cores.split(' ').map(c=>'#'+c);
  let s=7;for(const c of chave)s=(s*31+c.charCodeAt(0))>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/2**32;
  const neve=rel==='neve',e=modo==='e',t={a,b,d,e,neve,r,k:mix(d,N,.45),l:mix('#efe6d6',b,.12)};t.h=CEU[modo](t);if(neve&&!e)t.h=[mix(a,W,.25),mix(a,W,.68),'#f6fbff'];
  const[c1,c2]=CHAO[rel]||(e?[mix(mix('#2a5540',a,.3),N,.2),mix(mix('#1b3a30',d,.4),N,.2)]:[mix('#5a9a4c',a,.2),mix('#37743c',d,.2)]);
  const ceu=`<linearGradient id="tc" x2="0" y2="1"><stop stop-color="${t.h[0]}"/><stop offset=".55" stop-color="${t.h[1]}"/><stop offset=".85" stop-color="${t.h[2]}"/></linearGradient>`;
  const astro=fundo==='planetas'||fundo==='recife'?'':e?C(320,190,40,mix('#fff6da',b,.12))+C(320,190,66,'#fff6da','opacity=".12"')+C(308,180,8,N,'opacity=".08"')+C(334,200,11,N,'opacity=".08"'):C(320,200,42,mix('#fffbe6',b,.1),'opacity=".95"')+C(320,200,78,'#fffbe6','opacity=".25"');
  const nv=fundo==='planetas'||fundo==='recife'?'':[[170,170,.9],[880,140,1.1],[1060,230,.8],[440,120,.6]].map(([x,y,q])=>nuvem(x,y,q,e?mix(t.h[1],W,.12):mix(W,t.h[2],.12),e?.5:.85)).join('');
  const est=e||clima==='estrelas'?S(60,()=>C(r()*1200,r()*330,.8+r()*1.8,W,`opacity="${(.35+r()*.6).toFixed(2)}"`)):'';
  const raios=clima==='relampagos'?[[150,60],[420,30],[900,70],[1080,30]].map(([x,y])=>P(`M${x} ${y}L${x-30} ${y+86}H${x-6}L${x-34} ${y+190}L${x+30} ${y+66}H${x+6}L${x+32} ${y}Z`,mix(b,W,.45),'opacity=".85"')).join(''):'';
  const nev=clima==='nevoa'?S(6,i=>E(i*230,H-26-i%2*40,220,20,mix(t.h[1],W,.35),'opacity=".3"')):'';
  const chao=P(`M-20 ${H}H1220V540H-20Z`,c1)+P(`M-20 ${H+30}Q300 ${H+12} 600 ${H+30}T1220 ${H+26}V540H-20Z`,mix(c1,c2,.6));
  const svg=`<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${ceu}</defs><rect x="-20" y="-20" width="1240" height="560" fill="url(#tc)"/>${est}${astro}${nv}${raios}${FUNDO[fundo](t)}${chao}${ED[ed](t)}${AD[ad](t)}${nev}</svg>`;
  const f=RELVA[rel]||[mix('#17694a',a,.14),mix('#1c7452',a,.14),'#f4f8e8'],[cor,n,raio,tam,dur]=CLIMA[clima]||['',0,'',[0,0],null];
  const pinta=k=>clima==='folhas'?[mix('#d9822b',a,.3),mix('#7fae3a',a,.3),b][k%3]:clima==='confetes'?[a,b,W][k%3]:clima==='petalas'?mix('#f9b4cd',b,.2):cor;
  const cl=clima==='relampagos'||clima==='nevoa'||clima==='estrelas'||!n?'':S(n,k=>{const z=tam[0]+r()*(tam[1]-tam[0]),v=dur||7,q=Math.abs(v)*(.75+r()*.6);return`<i style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;width:${z.toFixed(1)}px;height:${(clima==='chuva'?26:clima==='confetes'?z*.6:z).toFixed(1)}px;background:${pinta(k)};border-radius:${raio}${clima==='neve'?';box-shadow:0 0 3px #5f8fb5':''};animation:${dur===0?'vento':dur<0?'sobe':'cai'} ${q.toFixed(1)}s ${(-r()*q).toFixed(1)}s linear infinite;--dx:${clima==='chuva'?-20:Math.round(r()*90-45)}px;--gi:${clima==='chuva'||clima==='neve'?0:Math.round(200+r()*400)}deg"></i>`});
  return{svg,clima:cl,cor:t,vars:{'--ceu':t.h[0],'--chao':mix(c1,c2,.6),'--chao2':c2,'--topoA':fundoTexto(mix(d,a,.25),9)+'f2','--topoB':fundoTexto(mix(d,a,.35),8)+'cc','--r1':f[0],'--r2':f[1],'--rl':f[2],'--vz':fundoTexto(neve?mix(d,'#2b5b80',.5):mix(d,a,.3),7),'--vzb':mix(b,W,.55),'--faixaA':a,'--faixaB':b,'--fic':mix('#fff8e6',a,.09),'--enche':fundoTexto(a,3.2)}}})();
}
