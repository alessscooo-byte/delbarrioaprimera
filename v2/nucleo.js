// Del barrio a Primera 2.0 (demo): datos, dibujo de escudos y simulación de ejemplo.
// No se conecta a nada: todo vive en esta página.
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>Number(n).toLocaleString('es-PE'),sol=n=>(n<0?'-':'')+'S/ '+nf(Math.abs(n));
const azar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>[...String(s)].reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,7)>>>0,uno=(r,l)=>l[Math.floor(r()*l.length)];

// ---------- clubes, partidos y jugadores ----------
const ART={10:'misty',3:'comas',2:'mostaza',46:'grone',33:'kcheros',38:'magdalenas',1:'maqueteros',28:'misilera',34:'surco',19:'calentones',66:'barriosaltos'};
const CAMI={10:['misty-1','misty-2'],3:['comas-1','comas-2'],2:['mostaza-1'],9:['fratton-1','fratton-2'],13:['asociacion-1','asociacion-2'],38:['magdalenas-1','magdalenas-2'],19:['calentones-1','calentones-2'],72:['tacheros-1','tacheros-2']};
const C=DATOS.c.map((c,i)=>({i,n:c[0],lugar:c[1].replace(/(^|\s)\S/g,x=>x.toUpperCase()),region:c[2],c1:c[3],c2:c[4],c3:c[5],forma:c[6],patron:c[7],simbolo:c[8],logo:c[9],estadio:c[10]||'Estadio de '+c[0],hinchas:c[11],estrellas:c[12],desde:c[13],pais:c[14],dv:c[15],g:c[16],caja:4200+hash(c[0])%5200}));
const J=DATOS.j.map((j,i)=>({i,c:j[0],n:j[1],p:j[2],edad:j[3],niv:j[4],g:j[5],a:j[6],pj:j[7],nota:j[8],cant:j[9],fis:72+hash(j[1])%28}));
const F=DATOS.f.map((f,i)=>({i,dv:f[0],g:f[1],jor:f[2],l:f[3],v:f[4],t:f[5]*1000,gl:f[6],gv:f[7],goles:f[8]||[],real:f[6]!=null}));
const K=DATOS.k.map(k=>({r:k[0],ll:k[1],l:k[2],v:k[3],w:k[4],gl:k[5],gv:k[6],pen:!!k[7]}));
const PL=C.map(c=>J.filter(j=>j.c===c.i));
const letra=g=>'ABCDEFGH'[g-1],DVN={5:'Quinta División',4:'Cuarta División'},dvN=c=>c.pais==='AR'?'Primera C de Argentina':c.dv?DVN[c.dv]:'Sin liga todavía';
const AHORA=Date.UTC(2026,11,31,1,14); // 30/12, 8:14 p. m. en Lima
const hora=t=>new Date(t-18e6).toLocaleTimeString('es-PE',{hour:'numeric',minute:'2-digit',timeZone:'UTC'}),dia=t=>Math.floor((t-18e6)/864e5),HOY=dia(AHORA);
const fecha=t=>{const d=dia(t)-HOY;return d===0?'Hoy':d===-1?'Ayer':d===1?'Mañana':new Date(t-18e6).toLocaleDateString('es-PE',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})};
const corto=n=>{const m=n.match(/^(\S+) "([^"]+)" (\S+)/);return m?m[2]+' '+m[3]:n.split(' ').slice(0,2).join(' ')},mote=n=>(n.match(/"([^"]+)"/)||[,n.split(' ')[0]])[1];
const PUE={POR:'Arquero',DFC:'Defensa central',LI:'Lateral izquierdo',LD:'Lateral derecho',MCD:'Volante de marca',MC:'Volante',MCO:'Enganche',MI:'Volante izquierdo',MD:'Volante derecho',EI:'Extremo izquierdo',ED:'Extremo derecho',DC:'Delantero'},LIN={POR:0,DFC:1,LI:1,LD:1,MCD:2,MC:2,MCO:2,MI:2,MD:2,EI:3,ED:3,DC:3};

// abreviatura de tres letras para el marcador y los sitios angostos
const ABX={6:'USG',8:'TAR',13:'ASO',18:'SJL',20:'AVH',22:'SMP',34:'SUR',33:'KCH',44:'PIL',52:'JZU',55:'IMP',56:'KCR',58:'GUI',59:'VFC',62:'OLI',65:'MFC',69:'PVR',70:'REY',72:'TAC'};
const abr=c=>c.ab??=ABX[c.i]||(()=>{const w=c.n.normalize('NFD').replace(/[^\w ]/g,'').replace('Custdia','Custodia').split(' ').filter(x=>!/^(fc|cf|cd|afc|club|de|del|los|las|la|el|tlvd)$/i.test(x));return(w.length===1?w[0].slice(0,3):w.length===2?w[0][0]+w[1].slice(0,2):w[0][0]+w[1][0]+w[2][0]).toUpperCase()})();
// 0: su puesto natural, 1: puede adaptarse, 2: fuera de puesto
const ajuste=(p,s)=>p===s?0:AF[s].includes(p)?1:2,RIN=[1,.95,.86];
// identidad de cada competición, según su logo
const COMP={4:{n:'Cuarta División',c:'LIGA 4',l:'ligas/pe-4.webp',a:'#0c4a50',b:'#27cfc6',p:'PE',sube:20,a1:'Tercera División'},5:{n:'Quinta División',c:'LIGA 5',l:'ligas/pe-5.webp',a:'#5c1422',b:'#ff7a33',p:'PE',sube:9,a1:'Cuarta División'},ar:{n:'Primera C',c:'PRIMERA C',l:'ligas/ar-4.webp',a:'#14345e',b:'#83c9f4',p:'AR'},copa:{n:'Copa del Barrio',c:'COPA',l:'copas/copa-del-barrio-logo.webp',a:'#3b2b08',b:'#ffb920',p:'PE'}};

// ---------- escudos (mismo dibujo del juego) ----------
const FO=['M4 6H60V38Q60 58 32 69Q4 58 4 38Z','M32 5A31 31 0 1 1 31.9 5Z','M32 3L60 12V38Q60 58 32 69Q4 58 4 38V12Z','M4 10Q18 13 32 4Q46 13 60 10V40Q60 58 32 69Q4 58 4 40Z','M32 3L60 19V53L32 69L4 53V19Z','M32 2L62 36L32 70L2 36Z','M6 6H58V56L32 69L6 56Z','M32 3A27 33 0 1 1 31.9 3Z'];
const PA=['M-4 38L68 12V32L-4 58Z','M32 0H64V72H32Z','M10 0H20V72H10ZM32 0H42V72H32ZM54 0H64V72H54Z','M0 12H64V24H0ZM0 36H64V48H0ZM0 60H64V72H0Z','M25 0H39V72H25ZM0 27H64V41H0Z','M32 0H64V36H32ZM0 36H32V72H0Z','M0 24H64V48H0Z','M0 20L32 44L64 20V38L32 62L0 38Z','','M32 36L0 0H20ZM32 36L44 0H64ZM32 36L64 26V46ZM32 36L64 72H44ZM32 36L20 72H0ZM32 36L0 46V26Z'];
const SI=['','M32 19L37 31L50 32L40 40L43 53L32 46L21 53L24 40L14 32L27 31Z','M32 20A16 16 0 1 1 31.9 20ZM32 28L25 33L28 41H36L39 33Z','M16 47L14 26L24 35L32 22L40 35L50 26L48 47Z','M36 17L19 39H30L27 55L45 32H34Z','M11 49L26 25L34 37L40 30L53 49Z','M32 26A10 10 0 1 1 31.9 26ZM30 15H34V22H30ZM30 50H34V57H30ZM11 34H18V38H11ZM46 34H53V38H46ZM16 23L19 20L24 25L21 28ZM40 47L43 44L48 49L45 52ZM45 20L48 23L43 28L40 25ZM21 44L24 47L19 52L16 49Z','M29 27A6 6 0 1 1 35 27V31H42V36H35V48Q43 46 45 39L41 40L48 31L53 42L49 41Q46 54 32 55Q18 54 15 41L11 42L16 31L23 40L19 39Q21 46 29 48V36H22V31H29ZM32 18A3 3 0 1 0 32.1 18Z','M32 53L16 37Q10 25 21 22Q28 21 32 29Q36 21 43 22Q54 25 48 37Z','M32 20L52 36H47V52H37V42H27V52H17V36H12Z','M10 44Q14 23 32 23Q46 24 46 35Q40 29 34 33Q31 40 40 42H54V51H10Z','M32 30L36 26L40 30L56 22Q53 38 40 41L36 52H28L24 41Q11 38 8 22L24 30L28 26Z'];
let uid=0;const ini=n=>n.split(/\s+/).filter(x=>!/^(de|del|los|las|la|fc|cf|cd|club)$/i.test(x)).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const escudo=(c,w=32)=>{const h=Math.round(w*1.125);if(c.logo)return`<img class="esc" src="escudos/${esc(c.logo)}" alt="" width="${w}" height="${h}" loading="lazy">`;const id='e'+(++uid);return`<svg class="esc" viewBox="-1 0 66 73" width="${w}" height="${h}" aria-hidden="true"><clipPath id="${id}"><path d="${FO[c.forma]}"/></clipPath><g clip-path="url(#${id})"><path d="M0 0H64V72H0Z" fill="${esc(c.c1)}"/><path d="${PA[c.patron]}" fill="${esc(c.c2)}"/></g><path d="${FO[c.forma]}" fill="none" stroke="#0b1510" stroke-width="5.400"/><path d="${FO[c.forma]}" fill="none" stroke="${esc(c.c3)}" stroke-width="3.400"/>${SI[c.simbolo]?`<path d="${SI[c.simbolo]}" fill="${esc(c.c3)}" fill-rule="evenodd" stroke="#0b1510" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>`:`<text x="32" y="43" text-anchor="middle" font-weight="900" font-size="19" fill="${esc(c.c3)}" stroke="#0b1510" stroke-width="4" paint-order="stroke">${esc(ini(c.n))}</text>`}</svg>`};
const camiseta=(c,w=120,k=0,num='')=>{const f=CAMI[c.i]?.[k];if(f)return`<img src="camisetas/${f}.webp" alt="" width="${w}" height="${Math.round(w*1.18)}" style="object-fit:contain" loading="lazy">`;const i='q'+(++uid),d='M40 10Q60 24 80 10L112 28L100 54L88 48V114H32V48L20 54L8 28Z',dos=c.c2===c.c1?(c.c3===c.c1?'#10301d':c.c3):c.c2,a=k?dos:c.c1,b=k?c.c1:dos;return`<svg viewBox="4 4 112 114" width="${w}" height="${w}" aria-hidden="true"><clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})"><rect width="120" height="120" fill="${esc(a)}"/>${c.patron===2?`<path d="M41 0H54V120H41ZM66 0H79V120H66Z" fill="${esc(b)}"/>`:`<path d="${PA[c.patron]}" transform="translate(28 14) scale(1 1.400)" fill="${esc(b)}"/>`}<path d="M88 40Q80 80 84 114H100V20Z" opacity=".18"/><path d="M36 8Q60 29 84 8M6 28L22 58M114 28L98 58" fill="none" stroke="${esc(b)}" stroke-width="7"/></g>${num?`<text x="60" y="84" text-anchor="middle" font-weight="900" font-size="38" fill="#fff" stroke="#06140c" stroke-width="6" paint-order="stroke">${num}</text>`:''}<path d="${d}" fill="none" stroke="#06140c" stroke-width="2.500"/></svg>`};

// color del club que se lee bien sobre fondo oscuro, y texto que se lee sobre ese color
const lum=h=>{const[r,g,b]=[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255).map(v=>v<=.04?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const tinta=h=>lum(h)>.32?'#06140c':'#ffffff',oscuro=(h,k)=>'#'+[1,3,5].map(p=>Math.round(parseInt(h.slice(p,p+2),16)*k).toString(16).padStart(2,'0')).join('');
const vivo=c=>[c.c1,c.c2,c.c3].find(x=>lum(x)>.03&&lum(x)<.8&&!/^#9aa5a0$/.test(x))||(lum(c.c1)>.8?'#dfe9e2':'#2a5a3e');

// tribuna: la del club si tiene arte propio; si no, una hinchada dibujada con sus colores
const TRI={};
function tribuna(c){if(ART[c.i])return`estadios/${ART[c.i]}.webp`;if(TRI[c.i])return TRI[c.i];const k=document.createElement('canvas'),W=k.width=1400,H=k.height=220,x=k.getContext('2d'),r=azar(hash(c.n)),a=vivo(c),b=c.c1===a?c.c2:c.c1,col=[a,a,a,oscuro(a,.72),b,'#e9f1ea',oscuro(a,.5)],pi=['#8a5230','#a8683f','#c98a5e','#6b3a20'];
x.fillStyle=oscuro(a,.2);x.fillRect(0,0,W,H);
for(let y=30,f=0;y<H+14;y+=15,f++)for(let q=(f%2)*7-6;q<W+8;q+=14){if(Math.abs(q%350-20)<13)continue;const o=.62+.38*y/H,z=q+r()*4,s=y+r()*4;x.fillStyle=oscuro(uno(r,col),o);x.fillRect(z-5,s,11,13);x.fillStyle=oscuro(uno(r,pi),o);x.beginPath();x.arc(z,s-3,4.2,0,7);x.fill();if(r()<.22){x.fillRect(z-7,s-10,2.5,12);x.fillRect(z+5,s-10,2.5,12)}}
for(let i=0;i<9;i++){const q=60+i*155+r()*50,y=26+r()*50,l=r()<.5?1:-1;x.strokeStyle='#cfd8d1';x.lineWidth=2;x.beginPath();x.moveTo(q,y+48);x.lineTo(q,y-22);x.stroke();x.fillStyle=i%2?a:b;x.beginPath();x.moveTo(q,y-22);x.quadraticCurveTo(q+20*l,y-32,q+44*l,y-20);x.lineTo(q+42*l,y+6);x.quadraticCurveTo(q+20*l,y-4,q,y+5);x.fill();x.fillStyle=i%2?b:a;x.fillRect(Math.min(q,q+42*l)+4,y-13,34,8)}
const t=c.n.toUpperCase();x.font='900 44px Figtree,sans-serif';const w=x.measureText(t).width+70;x.fillStyle=oscuro(a,.85);x.fillRect(W/2-w/2,112,w,64);x.fillStyle=lum(b)>.5?b:'#fff';x.fillRect(W/2-w/2,112,w,5);x.fillRect(W/2-w/2,171,w,5);x.fillStyle=tinta(oscuro(a,.85));x.textAlign='center';x.fillText(t,W/2,159);
return TRI[c.i]=k.toDataURL('image/webp',.8)}

// ---------- simulación de ejemplo (no es el motor del juego) ----------
const FORM={'4-3-3':[['POR',.04,.5],['LI',.24,.13],['DFC',.19,.37],['DFC',.19,.63],['LD',.24,.87],['MC',.46,.25],['MCD',.4,.5],['MC',.46,.75],['EI',.72,.17],['DC',.8,.5],['ED',.72,.83]],
'4-4-2':[['POR',.04,.5],['LI',.24,.13],['DFC',.19,.37],['DFC',.19,.63],['LD',.24,.87],['MI',.5,.13],['MC',.44,.36],['MC',.44,.64],['MD',.5,.87],['DC',.77,.34],['DC',.77,.66]],
'3-5-2':[['POR',.04,.5],['DFC',.21,.22],['DFC',.19,.5],['DFC',.21,.78],['MI',.54,.08],['MC',.5,.32],['MCD',.37,.5],['MC',.5,.68],['MD',.54,.92],['DC',.77,.34],['DC',.77,.66]],
'5-3-2':[['POR',.04,.5],['LI',.27,.09],['DFC',.18,.29],['DFC',.16,.5],['DFC',.18,.71],['LD',.27,.91],['MC',.46,.27],['MCD',.42,.5],['MC',.46,.73],['DC',.75,.34],['DC',.75,.66]]};
const AF={MI:['EI','LI','MC'],MD:['ED','LD','MC'],EI:['MI','DC'],ED:['MD','DC'],MCD:['MC','DFC'],MC:['MCO','MCD','MI','MD'],DC:['ED','EI','MCO'],LI:['MI','DFC'],LD:['MD','DFC'],DFC:['LI','LD','MCD'],POR:[]};
function once(ci,fo='4-3-3',fijos=[]){const li=[...PL[ci]].sort((a,b)=>(fijos.includes(b.n)-fijos.includes(a.n))||b.niv-a.niv),us=new Set,o=FORM[fo].map(()=>null);
for(const pase of[0,1,2])FORM[fo].forEach(([p],k)=>{if(o[k]!=null)return;const j=li.find(j=>!us.has(j.i)&&(pase===0?j.p===p:pase===1?AF[p].includes(j.p):j.p!=='POR'||p==='POR'));if(j){o[k]=j.i;us.add(j.i)}});return o}
const LEJ=['desde fuera del área','de volea','de cabeza','de primera','con el borde interno','tras una pared'],FR={
gol:['¡GOL de {j}! La mandó a guardar {q}.','¡GOOOL! {j} la clavó {q} y la tribuna se vino abajo.','¡Gol de {c}! {j} definió {q} y salió corriendo al córner.'],
ataja:['{r} le ahogó el grito a {j}, que había rematado {q}.','Paradón de {r}: {j} ya lo gritaba.'],
fuera:['{j} remató {q} y la pelota se fue cerquita del palo.','{j} se apuró {q} y la mandó a la calle de atrás.'],
falta:['Falta de {j}. Protesta medio equipo y no hay caso.','{j} llegó tarde y cortó el avance.'],
ama:['Amarilla para {j}: la barrida fue a la rodilla.','{j} ve la amarilla y le pide explicaciones al árbitro.'],
corner:['Córner para {c}. Suben los centrales.','{c} fuerza el córner y la hinchada empuja.']};
class Sim{
constructor(f,op={}){this.f=f;this.r=azar(op.sem??f.i*7919+13);this.fijos=op.fijos||null;this.m=0;this.g=[0,0];this.ev=[];this.st=[0,1].map(()=>({pos:0,rem:0,arco:0,cor:0,fal:0,ama:0,pas:0}));this.tac=[op.tl||{fo:'4-3-3',me:0,pr:0},op.tv||{fo:uno(this.r,['4-3-3','4-4-2','4-4-2','3-5-2']),me:0,pr:0}];const nom=(this.fijos||[]).flatMap(g=>[g[2],g[3]]);this.on=[f.l,f.v].map((c,k)=>(op.on?.[k])||once(c,this.tac[k].fo,nom));this.ini=this.on.map(o=>[...o]);this.jg={};this.on.flat().forEach(i=>this.alta(i));this.cam=[0,0];this.dom=0}
alta(i){this.jg[i]??={g:0,a:0,rem:0,ata:0,ama:0,n:6+(this.r()-.45)*.9,e:J[i].fis}}
fz(k){const o=this.on[k];return o.reduce((s,i,q)=>s+J[i].niv*RIN[ajuste(J[i].p,FORM[this.tac[k].fo][q][0])]*(.8+.2*this.jg[i].e/100),0)/11}
quien(k,tiro){const o=this.on[k],w=o.map((i,q)=>{const x=FORM[this.tac[k].fo][q][1];return q===0?0:tiro?x*x*x+.02:x+.1});let t=this.r()*w.reduce((a,b)=>a+b,0);for(let q=0;q<11;q++)if((t-=w[q])<=0)return o[q];return o[9]}
pon(t,k,j,x={}){const e={m:this.m,t,k,j,q:uno(this.r,LEJ),x:.72+this.r()*.22,y:.18+this.r()*.64,...x};e.txt=(x.txt||uno(this.r,FR[t])).replace('{j}',corto(J[j]?.n||'')).replace('{q}',e.q).replace('{c}',C[k?this.f.v:this.f.l].n).replace('{r}',corto(J[this.on[1-k][0]].n));this.ev.push(e);return e}
gol(k,j,a){this.g[k]++;const s=this.st[k];s.rem++;s.arco++;this.jg[j].g++;this.jg[j].rem++;this.jg[j].n+=1.05;if(a!=null){this.jg[a].a++;this.jg[a].n+=.6}this.on[k].forEach(i=>this.jg[i].n+=.07);this.on[1-k].forEach((i,q)=>this.jg[i].n-=q<5?.14:.05);this.pon('gol',k,j,{a})}
paso(){if(this.m>=90)return false;this.m++;const r=this.r,d=this.fz(0)-this.fz(1)+1.2+(this.tac[0].pr-this.tac[1].pr)*1.5,p0=Math.max(.3,Math.min(.7,.5+d/60+(r()-.5)*.24));this.st[0].pos+=p0;this.st[1].pos+=1-p0;this.st[0].pas+=Math.round(p0*9);this.st[1].pas+=Math.round((1-p0)*9);this.dom=(p0-.5)*2;
[0,1].forEach(k=>this.on[k].forEach(i=>{const x=this.jg[i];x.e=Math.max(28,x.e-.32-this.tac[k].pr*.12);x.n+=(r()-.49)*.05}));
if(this.fijos)for(const g of this.fijos)if(g[0]===this.m){const k=g[1]==='l'?0:1,b=n=>J.find(j=>j.c===(k?this.f.v:this.f.l)&&j.n===n)?.i,j=b(g[2])??this.quien(k,1),a=g[3]?b(g[3]):null;this.alta(j);if(a!=null)this.alta(a);this.gol(k,j,a)}
for(const k of[0,1]){const v=(k?-d:d)/22,ata=1+.28*this.tac[k].me+.2*this.tac[1-k].me,s=this.st[k];
if(r()<.125*Math.exp(v)*ata){const j=this.quien(k,1),z=r();if(!this.fijos&&z<.15){const a=r()<.72?this.quien(k):null;this.gol(k,j,a===j?null:a)}else{s.rem++;this.jg[j].rem++;if(z<.48){s.arco++;const p=this.on[1-k][0];this.jg[p].ata++;this.jg[p].n+=.16;this.jg[j].n+=.04;this.pon('ataja',k,j)}else{this.jg[j].n-=.03;this.pon('fuera',k,j)}if(r()<.4){s.cor++;if(r()<.4)this.pon('corner',k,j)}}}
if(r()<.12){const j=this.quien(k);s.fal++;if(r()<.16&&!this.jg[j].ama){s.ama++;this.jg[j].ama=1;this.jg[j].n-=.35;this.pon('ama',k,j)}else if(r()<.3)this.pon('falta',k,j)}}
if(this.m===62&&!this.manual)this.auto(1);if(this.m===66&&!this.manual0)this.auto(0);
if(this.m===45)this.ev.push({m:45,t:'pausa',txt:`Descanso. ${C[this.f.l].n} ${this.g[0]}, ${C[this.f.v].n} ${this.g[1]}.`});
if(this.m===90)this.ev.push({m:90,t:'fin',txt:`Final del partido: ${C[this.f.l].n} ${this.g[0]}, ${C[this.f.v].n} ${this.g[1]}.`});return true}
banca(k){const c=k?this.f.v:this.f.l;return PL[c].filter(j=>!this.on[k].includes(j.i)&&!this.jg[j.i])}
auto(k){const o=this.on[k],q=o.map((i,q)=>[this.jg[i].e,q]).filter(x=>x[1]).sort((a,b)=>a[0]-b[0])[0][1],j=this.banca(k).find(j=>LIN[j.p]===LIN[J[o[q]].p])||this.banca(k).find(j=>j.p!=='POR');if(j)this.cambia(k,o[q],j.i)}
cambia(k,sale,entra){if(this.cam[k]>=5)return false;const q=this.on[k].indexOf(sale);if(q<0)return false;this.on[k][q]=entra;this.alta(entra);this.cam[k]++;this.ev.push({m:this.m,t:'cambio',k,j:entra,s:sale,txt:`Cambio en ${C[k?this.f.v:this.f.l].n}: entra ${corto(J[entra].n)} por ${corto(J[sale].n)}.`});return true}
forma(k,fo){const o=this.on[k],nu=FORM[fo],li=[...o],r=nu.map(()=>null);for(const pase of[0,1,2])nu.forEach(([p],q)=>{if(r[q]!=null)return;const z=li.findIndex(i=>pase===0?J[i].p===p:pase===1?AF[p].includes(J[i].p):1);if(z>=0)r[q]=li.splice(z,1)[0]});this.on[k]=r;this.tac[k]={...this.tac[k],fo}}
corre(h=90){while(this.m<h&&this.paso());return this}
nota(i){return Math.max(4,Math.min(10,this.jg[i].n)).toFixed(1)}
mvp(){return+Object.keys(this.jg).sort((a,b)=>this.nota(b)-this.nota(a)||this.jg[b].g-this.jg[a].g)[0]}
pos(){const t=this.st[0].pos+this.st[1].pos||1;return Math.round(this.st[0].pos/t*100)}}

// ---------- la jornada de hoy: lo que ya terminó, lo que está en juego y lo que falta ----------
const SIM={},DUR=26*6e4;let MIN=31,YO=0,SEMC=25;
// amistosos de ejemplo: uno en juego entre otros clubes; el del club del usuario se agrega al entrar
const amis=(l,v,t)=>{const f={i:F.length,dv:'am',am:1,g:0,jor:0,l,v,t,gl:null,gv:null,goles:[],real:false};F.push(f);return f};
COMP.am={n:'Amistoso',c:'AMISTOSO',l:'logo.svg',a:'#1d4a33',b:'#c9d6cf',p:'PE'};DVN.am='Amistoso';
const serie=f=>f.am?'Amistoso':`${DVN[f.dv]}, grupo ${letra(f.g)}, jornada ${f.jor}`;
// quién puede ver un partido en vivo: los dos clubes que juegan y el administrador que transmite
const puedeVer=f=>estado(f)!=='vivo'||!!U&&(U.adm||f.l===YO||f.v===YO);
const estado=f=>f.real||f.fin?'fin':f.vivo?'vivo':'prox';
function cierra(f){const s=SIM[f.i];f.gl=s.g[0];f.gv=s.g[1];f.goles=s.ev.filter(e=>e.t==='gol').map(e=>[e.m,e.k?'v':'l',J[e.j].n,e.a!=null?J[e.a].n:null]);f.vivo=false;f.fin=true;if(!f.am)Object.entries(s.jg).forEach(([i,x])=>{const j=J[i];j.nota=((j.nota||6)*j.pj+ +s.nota(i))/(j.pj+1);j.pj++;j.g+=x.g;j.a+=x.a})}
function arranca(){amis(70,72,AHORA-31*6e4*.3);F.filter(f=>dia(f.t)===HOY&&f.t<AHORA).forEach(f=>{const s=SIM[f.i]=new Sim(f,f.l===11&&f.v===0?{sem:SEMC}:{});if(f.t+DUR<AHORA&&!(f.dv===4&&f.g===3)){s.corre();cierra(f)}else{f.vivo=true;s.corre(MIN);f.gl=s.g[0];f.gv=s.g[1]}})}
const acta=f=>SIM[f.i]??=(estado(f)==='prox'?null:new Sim(f,{fijos:f.goles}).corre());
const VIVOS=()=>F.filter(f=>f.vivo);
function minuto(){if(!VIVOS().length)return false;MIN++;for(const f of VIVOS()){const s=SIM[f.i];s.paso();f.gl=s.g[0];f.gv=s.g[1];if(s.m>=90)cierra(f)}return true}

// ---------- tablas ----------
function tabla(dv,g){const T={};C.filter(c=>c.dv===dv&&c.g===g).forEach(c=>T[c.i]={c,pj:0,g:0,e:0,p:0,gf:0,gc:0,pt:0,ra:[]});F.filter(f=>f.dv===dv&&f.g===g&&estado(f)!=='prox').forEach(f=>{const a=T[f.l],b=T[f.v],s=Math.sign(f.gl-f.gv);[[a,f.gl,f.gv,s],[b,f.gv,f.gl,-s]].forEach(([x,y,z,w])=>{x.pj++;x.gf+=y;x.gc+=z;x.pt+=w>0?3:w?0:1;x[w>0?'g':w?'p':'e']++;x.ra.push(w>0?'G':w?'P':'E')})});return Object.values(T).sort((a,b)=>b.pt-a.pt||b.gf-b.gc-a.gf+a.gc||b.gf-a.gf||a.c.i-b.c.i).map((x,k)=>({...x,k:k+1,z:zona(dv,k+1)}))}
const zona=(dv,k)=>dv===4?k<=4?'sube':k<=6?'po':'':k<=2?'sube':k<=4?'po':'';
const puesto=c=>c.dv?tabla(c.dv,c.g).find(x=>x.c.i===c.i):null;
const deClub=i=>F.filter(f=>!f.am&&(f.l===i||f.v===i)).sort((a,b)=>a.t-b.t),jugados=i=>deClub(i).filter(f=>estado(f)==='fin').reverse(),siguiente=i=>deClub(i).find(f=>estado(f)!=='fin');
const res=(f,i)=>{const s=Math.sign(f.gl-f.gv)*(f.l===i?1:-1);return s>0?'G':s?'P':'E'};
const RON=['','Dieciseisavos','Octavos','Cuartos','Semifinal','Final'];

// personas de ejemplo para las directivas
const APO='Chino Vega,La Flaca Rosa,Don Pepe,Kike 10,Mary Luz,El Profe Tito,Cachito,Rulo,Pati Q.,Gringo,Choche,Vane Ríos,Papi Lucho,Beto 77,Sammy,La Jefa,Nando,Pocho,Yuli,El Tío Rafa,Chelo,Fiorella,Manolo,Dieguito,Lucha,Tato,Kiara,Wily,Moncho,Ñata,Richi,Abi'.split(',');
const CAR=['Presidente','Entrenador','Tesorero','Director deportivo','Jefe de hinchada'];
const directiva=c=>{const r=azar(hash(c.n)+5),l=[...APO];return CAR.map((k,q)=>[k,q===0||r()<.62?l.splice(Math.floor(r()*l.length),1)[0]:null])};
