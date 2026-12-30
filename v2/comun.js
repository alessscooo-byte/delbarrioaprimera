// Piezas que usan todas las pantallas: sesión, navegación, filas de partido, pestañas.
let U=null,RUTA='inicio';const APP=$('app'),VISTA={},SEG=new Set([53,72]),TAB={};
const avisa=t=>{const a=$('avi');a.textContent=t;a.classList.add('on');clearTimeout(avisa.t);avisa.t=setTimeout(()=>a.classList.remove('on'),3200)};
const color=c=>{const a=vivo(c);return`--cl:${a};--ct:${tinta(a)};--cb:${[c.c2,c.c1,c.c3].find(x=>x!==a)||'#fff'}`},kol=(c,o)=>{let a=vivo(c);if(o&&a===vivo(o))a=[c.c2,c.c1,c.c3].find(x=>x!==a)||'#e9f1ea';return`--k:${a};--kt:${tinta(a)}`};
const mt=(n,f)=>`<div class="tit"><h2>${n}</h2>${f||''}</div>`,ir=(h,t)=>`<a href="#${h}">${t}</a>`;
const cuando=f=>{const e=estado(f);return e==='vivo'?`<span class="viv">${Math.min(90,SIM[f.i].m)}'</span>`:e==='fin'?`Final<br>${fecha(f.t)}`:`${hora(f.t)}<br>${fecha(f.t)}`};
const fila=f=>{const e=estado(f),q=(i,g,o)=>`<span class="eq ${e==='fin'&&g<o?'pe':''}">${escudo(C[i],26)}<span>${esc(C[i].n)}</span>${e==='prox'?'':`<b class="ce gl">${g}</b>`}</span>`;return`<a class="pj" href="#partido-${f.i}" data-f="${f.i}"><span class="cu">${cuando(f)}</span><span class="eqs">${q(f.l,f.gl,f.gv)}${q(f.v,f.gv,f.gl)}</span></a>`};
const racha=(l)=>`<span class="ra">${l.map(x=>`<i class="${x}" title="${{G:'Ganó',E:'Empató',P:'Perdió'}[x]}">${x}</i>`).join('')}</span>`;
const pest=(id,l,cl='ap')=>`<div class="${cl}" style="--n:${l.length>5?4:l.length}" role="group">${cl==='sub'?'<div class="an">':''}${l.map(([k,t])=>`<button data-tab="${id}|${k}" aria-pressed="${TAB[id]===k}">${t}</button>`).join('')}${cl==='sub'?'</div>':''}</div>`;
const logoC=(k,h=20)=>`<img src="${COMP[k].l}" alt="" width="${h}" height="${h}" style="width:${h}px;height:${h}px;object-fit:contain;flex:none">`,tema=k=>`--d1:${COMP[k].a};--d2:${COMP[k].b}`;
const BANDE={PE:'<svg class="bd" viewBox="0 0 30 20" aria-hidden="true"><path fill="#d91023" d="M0 0h30v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/></svg>',AR:'<svg class="bd" viewBox="0 0 30 20" aria-hidden="true"><path fill="#74acdf" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.700h30v6.600H0z"/><circle cx="15" cy="10" r="2.300" fill="#f6b40e"/></svg>'};
const opc=(id,l,v)=>`<div class="op" role="group">${l.map(([k,t])=>`<button data-op="${id}|${k}" aria-pressed="${String(v)===String(k)}">${t}</button>`).join('')}</div>`;
const nota2=n=>`<span class="nt2 ${n>=7.2?'b':n<5.5?'m':''} ce">${Number(n).toFixed(1)}</span>`;
function abre(h){const d=$('dlg');d.innerHTML=h+'<button class="bt l" style="width:100%;margin-top:18px" data-cerrar>Cerrar</button>';d.showModal();d.scrollTop=0}
$('dlg').onclick=e=>{if(e.target===$('dlg')||e.target.closest('[data-cerrar]'))$('dlg').close()};

const ICO={inicio:'M3 11L12 4L21 11V20H14V14H10V20H3Z',club:'M12 3L20 6V12Q20 18 12 21Q4 18 4 12V6Z',competiciones:'M7 4H17V10Q17 15 12 15T7 10ZM7 6H3Q3 11 7 11M17 6H21Q21 11 17 11M12 15V20M8 20H16',mercado:'M4 8H18L14 4M20 16H6L10 20',perfil:'M12 12A4 4 0 1 0 11.900 12ZM4 21Q5 15 12 15T20 21'};
const NAV=[['inicio','Inicio'],['club','Mi Club'],['competiciones','Competiciones'],['mercado','Mercado'],['perfil','Perfil']];
const pend=()=>U?VOT.filter(v=>!v.mio&&!v.fin).length+(ASI.hoy?0:1):0;
function marco(){const raiz=RUTA.split('-')[0],act={partido:'competiciones',nota:innerWidth<1000?'inicio':'x',diario:innerWidth<1000?'inicio':'x',equipo:'competiciones',entrar:'perfil'}[raiz]||raiz,cur=k=>k===act?'aria-current="page"':'';
$('cab').innerHTML=`<div class="an"><a class="mar" href="#inicio"><img src="logo.svg" alt="" width="38" height="38"><span>Del barrio a Primera</span></a><nav aria-label="Secciones">${NAV.slice(0,4).map(([k,t])=>`<a href="#${k}" ${cur(k)}>${t}${k==='club'&&pend()?` <span class="num" style="margin-left:7px">${pend()}</span>`:''}</a>`).join('')}<a href="#diario" ${raiz==='diario'||raiz==='nota'?'aria-current="page"':''}>Diario</a></nav><div class="der">${U?`<a class="fi" href="#perfil" style="gap:9px;font-weight:700"><span>${esc(U.n)}</span>${escudo(C[YO],30)}</a>`:`<a class="bt s l" href="#entrar">Entrar</a><a class="bt s p" href="#entrar-nuevo">Crear cuenta</a>`}</div></div>`;
$('barra').innerHTML=NAV.map(([k,t])=>`<a href="#${k}" ${cur(k)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>${t}${k==='club'&&pend()?`<i>${pend()}</i>`:''}</a>`).join('')+`<a class="sd" href="#diario" ${raiz==='diario'||raiz==='nota'?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5H17V19H6Q4 19 4 17ZM17 9H20V17Q20 19 18 19M7 9H14M7 13H14"/></svg>Diario</a>`;
$('pie').innerHTML=`<div class="an"><div style="max-width:62ch"><b style="color:var(--tx)">Demo 2.0, segunda versión. No es la página oficial.</b> Los clubes, jugadores y resultados hasta ayer salen del juego. La jornada de hoy, los fichajes, las directivas y las declaraciones son de ejemplo. Nada de lo que hagas aquí se guarda en el juego.</div><button id="rei">Reiniciar la demo</button></div>`;$('rei').onclick=()=>{location.hash='inicio';location.reload()}}
function pinta(arriba){const[r,...x]=RUTA.split('-'),v=VISTA[r]||VISTA.inicio;clearInterval(pinta.t);pinta.fin?.();pinta.fin=null;const y=scrollY,sx=[...APP.querySelectorAll('.scroll')].map(e=>e.scrollLeft);APP.innerHTML=v(x.join('-'));marco();if(arriba)scrollTo(0,0);else{scrollTo(0,y);APP.querySelectorAll('.scroll').forEach((e,i)=>e.scrollLeft=sx[i]||0)}VISTA['on'+r]?.(x.join('-'))}
const vaya=h=>{if(location.hash.slice(1)===h)ruta();else location.hash=h},ruta=()=>{const h=location.hash.slice(1)||'inicio';RUTA=VISTA[h.split('-')[0]]?h:'inicio';pinta(true)};
APP.addEventListener('click',e=>{const b=e.target.closest('button,[data-seg]');if(!b)return;const d=b.dataset;
if(d.tab){const[i,k]=d.tab.split('|');TAB[i]=k;pinta()}
else if(d.op){const[i,k]=d.op.split('|');OPC[i]?.(k)}
else if(d.seg){const i=+d.seg;SEG.has(i)?SEG.delete(i):SEG.add(i);avisa(SEG.has(i)?`Ahora sigues a ${C[i].n}`:`Dejaste de seguir a ${C[i].n}`);pinta()}
else if(d.reta){if(!U)return vaya('entrar');b.disabled=true;b.textContent='Reto enviado';avisa(`${C[+d.reta].n} recibirá tu reto para un amistoso`)}
else if(d.ac)ACC[d.ac]?.(d.v,b)});
const OPC={},ACC={};
