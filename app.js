{
const $=s=>document.querySelector(s),app=$('#app'),sheet=$('#sheet'),pick=$('#pick');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const nf=new Intl.NumberFormat('es-ES',{maximumFractionDigits:0,useGrouping:'always'}),n0=x=>nf.format(Math.round(x)||0);
// Piezas enteras (o medias) de un alimento; null si se mide en gramos
const pcs=it=>{const w=!it.m&&PIECE[it.f];if(!w||!it.g)return null;const n=it.g/w;return Math.abs(n*2-Math.round(n*2))<.02?Math.round(n*2)/2:null};
const qty=it=>{const n=pcs(it);return n==null?gr(it.g):String(n).replace('.5',n<1?'½':' ½').replace(/^0/,'')+' '+(n<=1?FOODS[it.f].un:pl(2,FOODS[it.f].un).slice(2))};
const gr=g=>{const d=Math.round(g*10)/10;return(d<1000?String(d).replace('.',','):n0(g))+' g'};
const svg=(d,v=24)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${d}</svg>`;
const X=svg('<path d="M6 6l12 12M18 6L6 18"/>'),TICK=svg('<path pathLength="1" d="M5 12.500l4.500 4.500L19 7.500"/>'),CAM=svg('<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.500"/>');

/* ---------- movimiento ---------- */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,OUT='cubic-bezier(.2,.8,.2,1)',SPR='cubic-bezier(.34,1.56,.64,1)';
const an=(el,kf,o)=>!el||calm()?null:el.animate(kf,{duration:320,easing:OUT,...o});
const pop=(el,from=.6,o)=>an(el,[{transform:`scale(${from})`},{transform:'none'}],{easing:SPR,duration:380,...o});
const rise=(L,step=35)=>[...L].slice(0,14).forEach((e,j)=>an(e,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{delay:j*step,fill:'backwards',duration:360}));
const vals=root=>Object.fromEntries([...root.querySelectorAll('[data-k]')].map(e=>[e.dataset.k,+e.dataset.to]));
function count(e,x,y){const t0=performance.now(),pre=e.dataset.pre||'',f=t=>{if(!e.isConnected)return;const q=Math.min(1,Math.max(0,(t-t0)/550)),v=x+(y-x)*(1-(1-q)**3);e.textContent=pre+n0(q<1?v:y);if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
// Lleva números, barras y arco desde su valor anterior hasta el nuevo.
function play(root,old){if(calm())return;root.querySelectorAll('[data-k]').forEach(e=>{const y=+e.dataset.to,x=old[e.dataset.k]??0;if(x===y)return;const o={duration:600};
  if('bar'in e.dataset)an(e,[{width:x+'%'},{width:y+'%'}],o);else if('arc'in e.dataset)an(e,[{strokeDasharray:x+' 200'},{strokeDasharray:y+' 200'}],o);else count(e,x,y)})}
const draw=(p,o)=>p&&an(p,[{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{duration:260,fill:'backwards',...o});
function shut(d,cb){if(!d.open||calm()){if(d.open)d.close();cb?.();return}if(d.dataset.out)return;d.dataset.out=1;const y=d.style.transform||'none';
  d.animate([{transform:y},{transform:'translateY(100%)'}],{duration:220,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});d.classList.add('out');
  setTimeout(()=>{d.close();d.getAnimations().forEach(x=>x.cancel());d.classList.remove('out');d.style.transform='';delete d.dataset.out;cb?.()},210)}

/* ---------- fechas ---------- */
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const add=(k,n)=>{const d=dt(k);d.setDate(d.getDate()+n);return key(d)};
const dow=k=>(dt(k).getDay()+6)%7,pd=k=>dow(k)+(k<CUT?0:7),today=()=>key(new Date()),mins=t=>{const[h,m]=t.split(':').map(Number);return h*60+m},nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};

/* ---------- datos guardados ---------- */
const S={days:{},set:{u:0}};let col=null,ready=false;const LS='menu-macros-v1';
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch{}
const keep=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch{}};
const busy={};
async function push(id){ // una escritura a la vez por documento
  if(!col||!ready)return;if(busy[id]){busy[id]=2;return}busy[id]=1;
  try{await col.doc(id).set(JSON.parse(JSON.stringify(id==='ajustes'?S.set:S.days[id])))}catch(e){toast('Guardado solo en este dispositivo. Se subirá al volver a abrir la app.')}
  const again=busy[id]===2;delete busy[id];if(again)push(id)}
const save=id=>{(id==='ajustes'?S.set:S.days[id]).u=Date.now();keep();push(id);if(!window.claude?.use)ghPronto()};
const day=k=>S.days[k]??={meals:{},u:0};
const meals=k=>S.days[k]?.meals||{};
const time=i=>S.set.times?.[i]||SLOT[i][2];

/* ---------- macros ---------- */
const food=it=>it.m?it:(FOODS[it.f]||{n:'Alimento',m:[0,0,0,0]});
const mac=its=>{const t=[0,0,0,0];for(const it of its){const m=food(it).m;for(let j=0;j<4;j++)t[j]+=m[j]*it.g/100}return t};
const sum=(a,b,s=1)=>a.map((x,j)=>x+s*b[j]);
const planCache={};
const plan=(d,i)=>planCache[d+'-'+i]??=MENU[d][i].map(x=>typeof x==='string'?{n:DISH[x].n,id:x,items:Object.entries(DISH[x].i).map(([f,g])=>({f,g}))}:x.d?{n:DISH[x.d].n,id:x.d,items:Object.entries(x.i).map(([f,g])=>({f,g}))}:{n:x[2],items:[{f:x[0],g:x[1]}]});
const flat=ds=>ds.flatMap(d=>d.items),planM=(d,i)=>mac(flat(plan(d,i)));
const planDay=d=>[0,1,2,3,4].reduce((t,i)=>sum(t,planM(d,i)),[0,0,0,0]);
const eaten=k=>Object.values(meals(k)).reduce((t,m)=>sum(t,mac(m.items||[])),[0,0,0,0]);

/* ---------- adaptación: reparte lo que falta o sobra entre las comidas que quedan ---------- */
const W=[1/2500,1/25,1/144,1/25];
function solve(vars,fixed,T){const r=sum(fixed,T,-1);for(const v of vars)for(let j=0;j<4;j++)r[j]+=v.a[j]*v.x;
  for(let k=0;k<250;k++)for(const v of vars){let A=v.l/v.s**2,B=v.l*v.g0/v.s**2;for(let j=0;j<4;j++){const q=r[j]-v.a[j]*v.x;A+=W[j]*v.a[j]**2;B-=W[j]*v.a[j]*q}
    const x=Math.min(v.hi,Math.max(v.lo,B/A));for(let j=0;j<4;j++)r[j]+=v.a[j]*(x-v.x);v.x=x}
  let c=0;for(let j=0;j<4;j++)c+=W[j]*r[j]**2;for(const v of vars)c+=v.l*((v.x-v.g0)/v.s)**2;return{c,r}}
const FRUTA=new Set('platano naranja manzana pera kiwi mandarina melocoton melon sandia pina freson freson2'.split(' '));
const EXTRA=[['yogur_p2',120],['platano',105],['frutos',25]];
const rnd=g=>g>=30?Math.round(g/5)*5:Math.round(g);
function adapt(k,i){
  const M=meals(k),d=pd(k);if(M[SLOT[i][0]])return null;
  let diff=[0,0,0,0],why=[],last=-1;
  SLOT.forEach(([s,n],j)=>{if(!M[s])return;last=j;const x=sum(planM(d,j),mac(M[s].items||[]),-1);diff=sum(diff,x);if(Math.abs(x[0])>=30)why.push([n,-x[0]])});
  if(M.ext){const x=mac(M.ext.items);diff=sum(diff,x,-1);if(x[0]>=30)why.push(['Fuera del plan',x[0]])}
  if(Math.abs(diff[0])<60&&Math.abs(diff[1])<8)return null;
  const t=k===today(),open=SLOT.map((s,j)=>j).filter(j=>!M[SLOT[j][0]]&&j>last&&(!t||j===4||nowM()<mins(time(j))+120));
  if(!open.includes(i))return null;
  const base=planM(d,i),share=base[0]/open.reduce((a,j)=>a+planM(d,j)[0],0),T=sum(base,diff,share);
  const ds=plan(d,i),mk=()=>{const vars=[],fixed=[];ds.forEach((dd,a)=>dd.items.forEach((it,b)=>{const f=FOODS[it.f];
    if(!f.t){fixed.push(it);return}const up=it.f==='salmon2'?Math.max(1,250/it.g):f.t==='F'?1.5:1.7;vars.push({a:f.m.map(x=>x/100),x:it.g,g0:it.g,s:it.g,lo:it.g*.6,hi:it.g*up,l:f.t==='F'?.5:.25,at:[a,b]})}));return[vars,mac(fixed)]};
  let best=null;const WHOLE=f=>PIECE[f]||({pan_int2:29,yogur_gr2:125,yogur_p2:120,atun2:60,qf02:62,salmon2:125})[f];
  const run=ex=>{const[v,f]=mk();ex.forEach(([id,max])=>v.push({a:FOODS[id].m.map(x=>x/100),x:0,g0:0,s:max,lo:0,hi:max,l:.1,id}));solve(v,f,T);
    for(const q of v){const id=q.id||ds[q.at[0]].items[q.at[1]].f,w=WHOLE(id);if(!w)continue;let n=Math.round(q.x/w);if(!q.id)n=Math.max(1,n);q.x=q.lo=q.hi=n*w}
    const o=solve(v,f,T);o.c+=ex.length*1.5;if(!best||o.c<best.c)best={...o,v}};
  run([]);if(T[0]>base[0]){const has=new Set(flat(ds).map(x=>x.f)),fru=[...has].some(f=>FRUTA.has(f)),E=EXTRA.filter(e=>!has.has(e[0])&&!(fru&&FRUTA.has(e[0])));E.forEach((e,a)=>{run([e]);E.slice(a+1).forEach(g=>run([e,g]))})}
  const out=ds.map(x=>({...x,items:x.items.map(it=>({...it,o:it.g}))})),extra=[],chg=[];
  for(const v of best.v){const g=WHOLE(v.id||out[v.at[0]].items[v.at[1]].f)?v.x:rnd(v.x);if(v.id){if(g>=8){extra.push({f:v.id,g});chg.push([v.id,0,g])}}
    else{const it=out[v.at[0]].items[v.at[1]];if(Math.abs(g-it.g)>=Math.max(2,it.g*.06)){chg.push([it.f,it.g,g,flat(ds).filter(q=>q.f===it.f).length>1?ds[v.at[0]].n:'']);it.g=g}}}
  if(!chg.length)return null;
  extra.forEach(e=>out.push({n:FOODS[e.f].n,items:[{...e,o:0}],nu:1}));
  const got=mac(flat(out));return{ds:out,chg,why,diff,left:T[0]-got[0]}}

/* ---------- estado de pantalla ---------- */
const U={tab:'dia',date:today(),ed:null,open:null};let sample=null,imgLim=null,ai=null,undo=null,tt;
const tEl=$('#toast');
function toast(t,u){const e=tEl;undo=u||null;e.innerHTML=`<span>${esc(t)}</span>${u?'<button data-a="undo">Deshacer</button>':''}`;e.hidden=false;clearTimeout(tt);tt=setTimeout(hideT,u?7000:4500);
  const pie=sheet.open&&sheet.querySelector('.ft');e.style.bottom=pie?pie.offsetHeight+10+'px':'';if(sheet.open)sheet.append(e);else document.body.append(e);an(e,[{opacity:0,transform:'translateY(24px) scale(.96)'},{opacity:1,transform:'none'}],{easing:SPR})}
function hideT(){const x=an(tEl,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(16px)'}],{duration:180});if(x)x.onfinish=()=>tEl.hidden=true;else tEl.hidden=true}
const ST={ok:['Cumplida','--ok'],log:['Registrada a mano','--log'],skip:['Saltada','--skip']};
const EMO=['🍳','🍌','🥗','🍓','🌙'];
const bar=(e,p,j)=>p?Math.round(Math.min(100,e[j]/(p[j]||1)*100)*10)/10:100;
const m3=(e,p)=>`<div class="m3">${[['Proteínas',1,'p','🍗'],['Hidratos',2,'c','🍞'],['Grasas',3,'f','🫒']].map(([n,j,c,m])=>`<div style="--k:var(--${c})"><em>${m} ${n}</em><div class="v"><b class="r" data-k="m${j}" data-to="${Math.round(e[j])}">${n0(e[j])}</b><span class="dim">${p?' / '+n0(p[j]):''} g</span></div><i><u data-k="b${j}" data-bar data-to="${bar(e,p,j)}" style="width:${bar(e,p,j)}%"></u></i></div>`).join('')}</div>`;
const totals=(m,p)=>`<p class="kc"><b class="r" data-k="kc" data-to="${Math.round(m[0])}">${n0(m[0])}</b> <span class="dim">${p&&Math.round(p[0])!==Math.round(m[0])?`de ${n0(p[0])} `:''}kcal</span></p>${m3(m,p)}`;
// Resumen del día: objetivo, estado y consumido. Mismos tramos que Nutrium: hasta +10 %, hasta +40 %, más.
function summary(e,p){const q=e[0]/p[0],d=p[0]-e[0],[x,t,pre]=q<.97?[d,'por comer','']:q<=1.1?['👌','En tu objetivo']:[-d,q<=1.4?'Algo por encima':'Por encima','+'],A='M31 111A60 60 0 1 1 117 111';
  return`<div class="card"><div class="sumr"><div><b class="r" data-k="obj" data-to="${Math.round(p[0])}">${n0(p[0])}</b><span>Objetivo</span></div><div class="arc"><svg viewBox="0 0 148 122" aria-hidden="true"><path d="${A}" stroke="var(--soft)" stroke-width="9"/><path data-k="arc" data-arc data-to="${Math.min(100,q*100).toFixed(1)}" d="${A}" pathLength="100" stroke="var(--${q>1.1?'skip':'ok'})" stroke-width="9" stroke-dasharray="${Math.min(100,q*100).toFixed(1)} 200" ${q>0?'':'opacity="0"'}/></svg><p>${pre==null?`<b class="r ok1">${x}</b>`:`<b class="r" data-k="mid" data-pre="${pre}" data-to="${Math.round(x)}">${pre+n0(x)}</b>`}<span>${t}</span></p></div><div><b class="r" data-k="eat" data-to="${Math.round(e[0])}">${n0(e[0])}</b><span>Consumido</span></div></div>${m3(e,p)}</div>`}
const nowI=k=>k!==today()?-1:SLOT.findIndex(([s],j)=>!meals(k)[s]&&nowM()>=mins(time(j))&&nowM()<mins(time(j))+60);
const ICO={ok:TICK,log:svg('<path d="M5 19l1-4L16 5l3 3L9 18z"/>'),skip:svg('<path pathLength="1" d="M7 7l10 10M17 7L7 17"/>')};
function mealRow(k,i){const[s,n]=SLOT[i],m=meals(k)[s],e=edP(k,s),ad=m||e?null:adapt(k,i),o=isO(k,s),ds=e?[{n:'',items:e.items}]:ad&&!o?ad.ds:plan(pd(k),i),kc=mac(m?m.items:flat(ds))[0],fut=k>today(),now=nowI(k)===i;
  const names=e?e.items.map(x=>food(x).n):m?.s==='log'?m.items.map(x=>food(x).n):m?.s==='skip'?plan(pd(k),i).map(x=>x.n):(m?.ds||ds).map(x=>x.id||/^\d/.test(x.n)&&(x.items[0].o==null||x.items[0].o===x.items[0].g)?x.n:`${x.n}, ${gr(x.items[0].g)}`);
  const sub=m?(m.s==='ok'?`${n0(kc)} kcal`:m.s==='skip'?'Saltada':`Editada · ${n0(kc)} kcal`):`${time(i)} · ${n0(kc)} kcal`;
  const tag=now?'<span style="color:var(--ok);font-weight:600"><i class="dot"></i>Ahora · </span>':'';
  return`<section class="meal ${m?'done':now?'now':''}" data-m="${i}"><button data-a="meal" data-x="${i}"><span class="em" aria-hidden="true">${EMO[i]}</span><span><h2>${n}</h2><span class="meta">${tag}${sub}</span></span>${m?'':`<ul>${names.map(x=>`<li>${esc(x)}</li>`).join('')}${e||ad&&!o?`<li class="sm" style="color:var(--log)">${e?'Tu versión editada':'Cantidades adaptadas a tu día'}</li>`:''}</ul>`}</button>${m?`<button class="ck on" style="--k:var(${ST[m.s][1]})" data-a="quita" data-x="${i}" aria-label="${n}: ${ST[m.s][0]}. Desmarcar"><i>${ICO[m.s]}</i></button>`:fut?'':`<button class="ck" data-a="ok" data-x="${i}" aria-label="Marcar ${n} como cumplida"><i>${TICK}</i></button>`}${now?`<div class="act"><button class="b ok" data-a="ok" data-x="${i}">Cumplida</button><button class="b" data-a="skip" data-x="${i}">Saltada</button><button class="b txt" data-a="edit" data-x="${i}">Editar</button></div>`:''}</section>`}
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function vDia(){const k=U.date,t=today(),d=dow(k),mon=add(k,-d),e=eaten(k),p=planDay(pd(k)),L=k===t?'Hoy':k===add(t,-1)?'Ayer':k===add(t,1)?'Mañana':DOW[d];
  const wk=[...Array(7)].map((_,j)=>add(mon,j)),ext=meals(k).ext;
  return`<div class="w day"><header class="row sp" style="padding-top:12px"><h1>${L}<span class="dim" style="font-size:17px;font-weight:500"> ${dt(k).getDate()} ${MES[dt(k).getMonth()]}</span></h1><div class="row" style="gap:0"><button class="ic" data-a="go" data-x="-7" aria-label="Semana anterior">${svg('<path d="M15 5l-7 7 7 7"/>')}</button><button class="ic" data-a="go" data-x="7" aria-label="Semana siguiente">${svg('<path d="M9 5l7 7-7 7"/>')}</button><button class="ic" data-a="cfg" aria-label="Ajustes">${svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>')}</button></div></header>
  <div class="days">${wk.map((x,j)=>{const c=SLOT.filter(([s])=>meals(x)[s]).length;return`<button data-a="date" data-x="${x}" class="${c===5?'full':c?'part':''}" aria-pressed="${x===k}" aria-label="${DOW[j]} ${dt(x).getDate()}, ${c} de 5 comidas registradas">${'LMXJVSD'[j]}<b class="r">${dt(x).getDate()}</b><u></u></button>`}).join('')}</div>
  ${summary(e,p)}${SLOT.map((s,i)=>mealRow(k,i)).join('')}
  ${ext?`<section class="meal"><button data-a="edit" data-x="ext"><span class="em" aria-hidden="true">🍪</span><span><h2>Fuera del plan</h2><span class="meta">${n0(mac(ext.items)[0])} kcal · ${esc(ext.items.map(x=>food(x).n).join(', '))}</span></span></button></section>`:k<=t?'<button class="b full txt" style="margin-top:10px" data-a="edit" data-x="ext">+ Añadir algo fuera del plan</button>':''}</div>`}

/* ---------- ficha de una comida ---------- */
const steps=(id,items)=>{const g=Object.fromEntries(items.map(x=>[x.f,x.g]));return DISH[id].s.map(s=>`<li>${s.replace(/\{(\w+)\}/g,(_,f)=>`<b>(${qty({f,g:g[f]})})</b>`)}</li>`).join('')};
const dishH=d=>`<article class="dish${d.id||d.ate?'':' solo'}"><div class="row sp"><h3>${esc(d.n)}</h3><span class="dim">${d.nu?'añadido':n0(mac(d.items)[0])+' kcal'}</span></div>${d.id?'<h4>Ingredientes</h4>':''}<ul class="ing">${d.items.map(x=>{const c=x.o!=null&&x.o!==x.g;return`<li><span>${esc(food(x).n)}</span><span>${c&&x.o?`<s>${qty({...x,g:x.o})}</s>`:''}<span class="${c?'x':''}">${qty(x)}</span></span></li>`}).join('')}</ul>${d.id?`<h4>Preparación</h4><ol>${steps(d.id,d.items)}</ol>`:''}</article>`;
// Lo comido frente al plan: cantidad prevista tachada si cambia y, debajo, tachado lo que no se comió.
function versus(items,pl,t1='Lo que comiste',t2='Lo que no comiste'){const P={},E={},own=[];for(const x of flat(pl))P[x.f]=(P[x.f]||0)+x.g;for(const x of items)if(x.m)own.push(x);else E[x.f]=(E[x.f]||0)+x.g;
  const ate=[...Object.entries(E).map(([f,g])=>({f,g,o:P[f]==null?undefined:gr(P[f])===gr(g)?g:P[f]})),...own],no=Object.entries(P).filter(([f])=>!E[f]);
  const miss=no.length?`<ul class="ing no">${no.map(([f,g])=>`<li><span><s>${esc(food({f}).n)}</s></span><span><s>${qty({f,g})}</s></span></li>`).join('')}</ul>`:'';
  return(ate.length?dishH({n:t1,items:ate,ate:1})+(miss?`<article class="dish"><h3>${t2}</h3>${miss}</article>`:''):`<article class="dish"><h3>No comiste nada</h3>${miss}</article>`)+(pl.some(d=>d.id)?`<details class="rec"><summary>Ver receta original</summary><div class="mini">${pl.map(dishH).join('')}</div></details>`:'')}
function head(t,sub,extra=''){return`<div class="top"><div class="row sp"><h2 id="sh-t">${t}</h2><button class="ic" data-a="close" aria-label="Cerrar">${X}</button></div><p>${sub}</p>${extra}</div>`}
function openMeal(i){U.open={k:U.date,i};U.ed=null;drawMeal();if(!sheet.open)sheet.showModal();sheet.querySelector('.bd').scrollTop=0}
function drawMeal(){const{k,i}=U.open,[s,n]=SLOT[i],m=meals(k)[s],e=edP(k,s),ad=m||e?null:adapt(k,i),o=isO(k,s),pl=plan(pd(k),i);
  const showA=ad&&!o,ds=showA?ad.ds:m?.s==='ok'&&m.ds?m.ds.map(x=>({...x,id:DISH[x.id]?x.id:undefined})):pl,tot=mac(m?m.items:e?e.items:flat(ds));
  let b='';
  if(ad){b+=`<div class="seg2"><i class="sl${o?' r1':''}"></i><button data-a="orig" data-x="0" aria-pressed="${!o}">Adaptada</button><button data-a="orig" data-x="1" aria-pressed="${!!o}">Original</button></div>`;}
  if(e)b+=versus(e.items,pl,'Tu versión editada','Lo que has quitado');else if(m&&m.s!=='ok')b+=versus(m.items,pl);
  else b+=ds.map(dishH).join('');
  const ft=m?`<button class="b" data-a="${m.s==='log'?'revert':m.s==='skip'?'noskip':'clear'}" data-x="${i}">${m.s==='log'?'Original':m.s==='skip'?(m.p?'Recuperar editada':'No saltar'):'Borrar registro'}</button><button class="b pri" data-a="edit" data-x="${i}">Editar</button>`:k>today()?'':`<button class="b ok" data-a="ok" data-x="${i}">Cumplida</button><button class="b" data-a="skip" data-x="${i}">Saltada</button>${e?`<button class="b" data-a="revert" data-x="${i}">Original</button><button class="b" data-a="edit" data-x="${i}">Editar</button>`:`<button class="b txt" data-a="edit" data-x="${i}">Editar</button>`}`;
  sheet.innerHTML=head(EMO[i]+' '+n,`${DOW[dow(k)]}, ${time(i)}${m?'. '+ST[m.s][0]:''}`)+`<div class="bd"><div class="mh">${totals(tot,planM(pd(k),i))}</div>${b}</div>${ft?`<div class="ft">${ft}</div>`:''}`}

/* ---------- registrar a mano ---------- */
function openEd(x){const k=sheet.open&&U.open?U.open.k:U.date,s=x==='ext'?'ext':SLOT[x][0],m=meals(k)[s];U.open=null;ai=null;
  U.ed={k,x,s,items:(m&&m.s!=='skip'?m.items:m?.p?m.p.items:s!=='ext'&&S.days[k]?.e?.[s]?S.days[k].e[s].items:x==='ext'?[]:flat(plan(pd(k),x))).map(({f,n,m,g})=>m?{n,m:[...m],g}:{f,g})};drawEd();if(!sheet.open)sheet.showModal()}
function drawEd(){const e=U.ed,n=e.x==='ext'?'Fuera del plan':SLOT[e.x][1];
  sheet.innerHTML=head(e.x==='ext'?n:'¿Qué has comido?',e.x==='ext'?'Lo que comes aparte de tu menú':n,'<div id="ed-t"></div>')+`<div class="bd">
  <input type="file" id="foto" hidden accept="${imgLim?.mediaTypes?.join(',')||'image/jpeg,image/png,image/webp'}">
  <div class="chips" style="margin-top:0">${imgLim?`<button class="b pri" data-a="foto">${CAM.replace('<svg','<svg style="vertical-align:-5px;margin-right:6px"')}Foto del plato</button>`:''}</div><div id="ai"></div>
  <div id="ed-l"></div><button class="b full" style="margin-top:14px" data-a="add">Añadir alimento o plato</button>
  <div class="chips">${[[.5,'× ½'],[.75,'× ¾'],[1.25,'× 1¼']].map(([v,t])=>`<button class="b" data-a="mul" data-x="${v}">${t}</button>`).join('')}<button class="b txt" data-a="empty">Vaciar</button></div></div>
  <div class="ft"><button class="b pri" data-a="saveEd">Guardar</button></div>`;drawL();drawAi()}
const inP=it=>it.z??=pcs(it)!=null;const edV=it=>String(Math.round((inP(it)?it.g/PIECE[it.f]:it.g)*100)/100).replace('.',',');
const edW=e=>{e.style.width=Math.max(1,e.value.length)+.4+'ch'},edPon=(j,it)=>{const e=$('#eg'+j);if(e){e.value=edV(it);edW(e)}};
const edNum=v=>{v=v.replace(/\./g,',').replace(/[^\d,]/g,'');const[a,...b]=v.split(',');return(b.length?(a||'0')+','+b.join('').slice(0,2):a).slice(0,7)};
function drawL(){const l=$('#ed-l');if(!l)return;l.innerHTML=U.ed.items.map((it,j)=>`<div class="ed"><span>${esc(food(it).n)}<br><small class="dim" id="ek${j}">${ekT(it)}</small></span><span class="stp"><button data-a="step" data-x="${j},-1" aria-label="Menos">−</button><label class="num"><input id="eg${j}" data-g="${j}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" style="width:${edV(it).length+.4}ch" value="${edV(it)}" aria-label="${inP(it)?"Piezas":"Gramos"} de ${esc(food(it).n)}"><span aria-hidden="true">${inP(it)?'ud':'g'}</span></label><button data-a="step" data-x="${j},1" aria-label="Más">+</button></span><button class="ic" style="width:40px" data-a="del" data-x="${j}" aria-label="Quitar ${esc(food(it).n)}">${X}</button></div>`).join('')||'<p class="dim" style="padding:18px 0">Todavía no hay alimentos. Añade el primero.</p>';edT()}
const ekT=it=>`${n0(mac([it])[0])} kcal`;
function edT(){const e=$('#ed-t');if(!e)return;const v=vals(e);e.innerHTML=totals(mac(U.ed.items),U.ed.x==='ext'?null:planM(pd(U.ed.k),U.ed.x));if('kc'in v)play(e,v)}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function openPick(){pick.innerHTML=`<div class="top"><div class="row sp"><h2>Añadir</h2><button class="ic" data-a="pclose" aria-label="Cerrar">${X}</button></div><input class="fld" id="q" type="search" placeholder="Busca un alimento o plato" aria-label="Buscar" autocomplete="off" style="margin-top:4px"></div><div class="bd" id="pl"></div><div class="ft"><button class="b" data-a="newF">Crear alimento</button></div>`;pick.showModal();drawP('')}
function drawP(q){q=norm(q.trim());const hit=n=>!q||norm(n).includes(q),F=Object.entries(FOODS).filter(([,f])=>!f.h),C=S.set.foods||[];let h='';
  const r=(a,x,n,m,t)=>`<button class="pk" data-a="${a}" data-x="${x}"><span>${esc(n)}<small>P ${n0(m[1])} · H ${n0(m[2])} · G ${n0(m[3])} ${t}</small></span><span class="dim">${n0(m[0])} kcal</span></button>`;
  const mine=C.map((x,j)=>[x,j]).filter(([x])=>hit(x.n));if(mine.length)h+='<h3 class="cat">Creados por ti</h3>'+mine.map(([x,j])=>r('pickC',j,x.n,x.m,'por 100 g')).join('');
  const D=Object.entries(DISH).filter(([,d])=>!d.h&&hit(d.n)),dh=D.length?'<h3 class="cat">Platos de tu menú</h3>'+D.map(([id,d])=>r('pickD',id,d.n,mac(Object.entries(d.i).map(([f,g])=>({f,g}))),'por ración')).join(''):'';
  const fh=CAT.map((c,s)=>{const L=F.filter(([,f])=>f.s===s&&hit(f.n));return L.length?`<h3 class="cat">${c}</h3>`+L.map(([id,f])=>r('pickF',id,f.n,f.m,'por 100 g')).join(''):''}).join('');
  $('#pl').innerHTML=(h+(q?fh+dh:dh+fh))||'<p class="dim">No está en la lista. Puedes crearlo abajo con los datos de la etiqueta.</p>'}
function newF(){pick.querySelector('.bd').innerHTML=`<h3 style="font-size:20px">Alimento nuevo</h3><p class="dim sm">Copia de la etiqueta los valores por 100 g.</p>${[['nn','Nombre','text'],['n1','Proteína (g)'],['n2','Hidratos (g)'],['n3','Grasa (g)'],['n0','Calorías (vacío: las calculo)']].map(([i,l,t])=>`<label style="display:block;margin-top:14px">${l}<input class="fld" id="${i}" ${t?'':'inputmode="decimal"'} autocomplete="off"></label>`).join('')}`;
  pick.querySelector('.ft').innerHTML='<button class="b pri" data-a="mkF">Guardar y añadir</button>';$('#nn').focus()}
const inRow=n=>[...document.querySelectorAll('#ed-l .ed')].slice(-n).forEach((e,j)=>an(e,[{opacity:0,transform:'translateX(-16px)'},{opacity:1,transform:'none'}],{delay:120+j*45,fill:'backwards'}));
const put=it=>{U.ed.items.push(it);drawL();inRow(1)};

/* ---------- foto con Claude ---------- */
function drawAi(){const e=$('#ai');if(!e)return;e.innerHTML=!ai?'':ai.run?`<div class="chg">${ai.url?`<div class="scan"><img src="${ai.url}" alt="Tu foto"></div>`:''}<p><b>Mirando tu plato…</b> Suele tardar entre 10 y 60 segundos.</p><button class="b" style="margin-top:10px" data-a="stop">Cancelar</button></div>`:`<div class="chg"><p>${esc(ai.t)}</p></div>`}
async function photo(file){if(!file||!sample||ai?.run)return;const ctl=new AbortController(),e=U.ed;const url=URL.createObjectURL(file);ai={run:1,ctl,url};drawAi();
  const pl=e.x==='ext'?'':`Hoy tocaba: ${plan(pd(e.k),e.x).map(d=>`${d.n} (${n0(flat([d]).reduce((a,x)=>a+x.g,0))} g)`).join(', ')}. Puede que el plato sea eso o algo distinto; fíate de la foto.`;
  const pr=`Eres un dietista. Estima qué alimentos hay en la foto de este plato y cuántos gramos de cada uno, usando como escala el plato, los cubiertos o las manos. ${pl}
Desglosa en ingredientes. Incluye el aceite o la salsa que probablemente lleve. Los gramos son tal como se ven servidos: para arroz, pasta, patata o pollo ya cocinados usa las entradas "ya cocido" o "ya cocinada". Usa el id de esta lista siempre que encaje; si no, id null con nombre y valores por 100 g.
Lista: ${Object.entries(FOODS).filter(([,f])=>!f.h).map(([i,f])=>i+'='+f.n).join('; ')}
Responde solo con JSON: {"items":[{"id":"arroz_co","g":150},{"id":null,"nombre":"Curry de pollo","g":200,"kcal":140,"p":12,"h":6,"gr":8}],"nota":"una frase corta en español sobre lo que es más dudoso"}. Si no hay comida en la foto, items vacío y explícalo en nota.`;
  try{const r=await sample.json(pr,{images:file,signal:ctl.signal,cache:false}),lim=(v,m)=>Math.min(m,Math.max(0,Number(v)||0));
    const its=(Array.isArray(r?.items)?r.items:[]).slice(0,25).map(x=>FOODS[x?.id]?{f:x.id,g:PIECE[x.id]?Math.max(.5,Math.round(lim(x.g,3000)/PIECE[x.id]*2)/2)*PIECE[x.id]:Math.round(lim(x.g,3000))}:{n:String(x?.nombre||'Alimento').slice(0,60),m:[lim(x?.kcal,900),lim(x?.p,100),lim(x?.h,100),lim(x?.gr,100)],g:Math.round(lim(x?.g,3000))}).filter(x=>x.g>0);
    if(U.ed!==e)return;if(its.length)e.items=its;ai={t:(its.length?'Estimación a ojo: revisa los gramos antes de guardar. ':'')+String(r?.nota||'').slice(0,240)};drawL();if(its.length)inRow(its.length)}
  catch(x){if(U.ed!==e)return;const c=x?.code;ai=c==='cancelled'?null:{t:c==='clave'?'Tu clave de Claude no vale o se ha borrado. Cámbiala en Ajustes.':c==='saldo'?'No te queda saldo en la API de Claude.':c==='muchas'?'Demasiadas fotos seguidas. Espera un minuto.':c==='red'?'Sin conexión. Prueba otra vez.':c==='rate_limited'?'Has llegado al límite de uso de Claude por ahora. Prueba más tarde o apúntalo a mano.':c==='not_granted'?'Sin tu permiso no puedo enviar la foto a Claude. Puedes apuntarlo a mano.':c==='image_rejected'?'Esa imagen no se puede leer. Prueba con otra foto.':'No he podido analizar la foto. Prueba otra vez o apúntalo a mano.'}}
  finally{URL.revokeObjectURL(url)}
  drawAi()}

/* ---------- foto en la web app, con la clave propia de la API ---------- */
const IA={k:'menu-ia',m:'claude-sonnet-5-6',st:''};try{IA.key=localStorage.getItem(IA.k)||''}catch{}
const iaH=()=>({'x-api-key':IA.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'}),iaE=c=>Object.assign(Error(c),{code:c});
const iaCod=async r=>{const t=await r.text().catch(()=>'');return r.status===401||r.status===403?'clave':/credit balance|billing/i.test(t)||r.status===402?'saldo':r.status===429?'muchas':r.status===413||r.status===400&&/image/i.test(t)?'image_rejected':'otro'};
async function iaJpg(f){let b;try{b=await createImageBitmap(f,{imageOrientation:'from-image'})}catch{throw iaE('image_rejected')}
  const q=Math.min(1,1568/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*q));c.height=Math.max(1,Math.round(b.height*q));c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close?.();return c.toDataURL('image/jpeg',.85).split(',')[1]}
if(!window.claude?.use){imgLim={mediaTypes:['image/jpeg','image/png','image/webp']};sample={async json(pr,{images,signal}){let r;const data=await iaJpg(images);
  try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{...iaH(),'content-type':'application/json'},body:JSON.stringify({model:IA.m,max_tokens:8000,messages:[{role:'user',content:[{type:'image',source:{type:'base64',media_type:'image/jpeg',data}},{type:'text',text:pr}]}]})})}
  catch(x){throw iaE(signal.aborted?'cancelled':'red')}
  if(!r.ok)throw iaE(await iaCod(r));let j;try{j=await r.json()}catch{throw iaE(signal.aborted?'cancelled':'red')}
  const t=(j.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('');return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}}}
const iaCfg=()=>`<div style="margin-top:26px">${IA.key?`<p class="sm" style="margin:0">✓ Foto del plato activada</p><button class="b full" style="margin-top:10px" data-a="iaoff">Quitar clave de Claude</button>`:`<b>Foto del plato</b><input class="fld" style="width:100%;margin-top:10px" type="password" id="ia-key" placeholder="Pega aquí tu clave de Claude" aria-label="Clave de Claude" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="b pri full" style="margin-top:10px" data-a="iaon">Activar</button><p class="dim sm" id="ia-st" style="margin:10px 0 0">La clave se guarda solo en este dispositivo.</p>`}</div>`;
async function iaOn(){const v=$('#ia-key').value.trim(),say=t=>{const e=$('#ia-st');if(e)e.textContent=t};if(!v)return;say('Comprobando…');IA.key=v;let c='';try{const r=await fetch('https://api.anthropic.com/v1/models/'+IA.m,{headers:iaH()});if(!r.ok)c=await iaCod(r)}catch{c='red'}
  if(c){IA.key='';return say(c==='clave'?'La clave no vale. Revisa que esté entera.':c==='red'?'Sin conexión. Prueba otra vez.':'Claude no responde ahora. Prueba más tarde.')}
  try{localStorage.setItem(IA.k,v)}catch{}shut(sheet);toast('Foto del plato activada')}

/* ---------- guardar ---------- */
const edP=(k,s)=>meals(k)[s]?null:S.days[k]?.e?.[s]||null,setE=(D,s,e)=>{if(e)(D.e??={})[s]=e;else if(D.e)delete D.e[s]};
function setMeal(k,s,m,msg,e){const D=day(k),prev=D.meals[s],pe=D.e?.[s];const pon=(D,m,e)=>{if(m)D.meals[s]=m;else delete D.meals[s];setE(D,s,e);save(k)};pon(D,m,e);shut(sheet,()=>{render();toast(msg,()=>{pon(day(k),prev,pe);render()})})}
function quita(k,i){const[s,n]=SLOT[i],m=meals(k)[s];if(!m)return;if(m.s==='skip')return unskip(k,i);setMeal(k,s,null,n+': pendiente',m.s==='log'?m:null)}
// Saltar guarda la versión editada (p) para recuperarla al deshacer el salto
const salto=(k,s)=>{const m=meals(k)[s],p=m?.s==='log'?m:m?.p;return{s:'skip',items:[],t:Date.now(),...(p?{p}:{})}};
function unskip(k,i){const[s,n]=SLOT[i],p=meals(k)[s]?.p;setMeal(k,s,p||null,p?`${n}: vuelve tu versión editada`:n+': pendiente',p?null:S.days[k]?.e?.[s])}
// Elegir «Original» se guarda con el día, para que siga así al cerrar la app
const isO=(k,s)=>!!S.days[k]?.o?.[s],setO=(k,s,v)=>{const D=day(k);if(v)(D.o??={})[s]=1;else if(D.o)delete D.o[s]};
const clean=x=>x.map(({f,n,m,g})=>m?{n,m,g}:{f,g});
function ok(i){const k=sheet.open&&U.open?U.open.k:U.date,[s,n]=SLOT[i],ya=meals(k)[s],ed=ya?.p||S.days[k]?.e?.[s];if(ed&&ya?.s!=='ok'&&ya?.s!=='log')return setMeal(k,s,{...ed,t:Date.now()},`${n}: ${n0(mac(ed.items)[0])} kcal`);if(ya)delete S.days[k].meals[s];const ad=adapt(k,i);if(ya)S.days[k].meals[s]=ya;const use=ad&&!isO(k,s),ds=use?ad.ds:plan(pd(k),i),items=clean(flat(ds)),t=mac(items);
  setMeal(k,s,{s:'ok',items,...(use?{ds:ds.map(d=>({n:d.n,...(d.id?{id:d.id}:{}),...(d.nu?{nu:1}:{}),items:d.items.map(({f,g,o})=>({f,g,o}))}))}:{}),t:Date.now()},`${n}: ${n0(t[0])} kcal`)}

/* ---------- compra ---------- */
const shop=()=>S.set.shop??={r:(()=>{const d=dow(today()),n=SLOT.findIndex((s,j)=>nowM()<mins(time(j))+60),a=n<0?[(d+1)%7,0]:[d,n];return[...a,(a[0]+2)%7,4]})(),tick:{}};
const range=()=>{const[a,b,c,d]=shop().r,s=a*5+b,e=c*5+d,n=(e-s+35)%35+1;return[...Array(n)].map((_,j)=>(s+j)%35)};
function list(){const T={};for(const x of range())for(const d of plan(Math.floor(x/5)+7,x%5)){if(d.id==='salteado'){T.salteado=(T.salteado||0)+d.items.reduce((a,i)=>a+i.g,0);continue}for(const i of d.items)T[i.f]=(T[i.f]||0)+i.g}
  const ord=Object.keys(FOODS);return Object.entries(T).map(([f,g])=>f==='salteado'?{f,n:'Salteado de verduras',g:Math.round(g/10)*10,s:8}:{f,n:FOODS[f].n,g,s:FOODS[f].s,u:FOODS[f].u,un:FOODS[f].un}).sort((a,b)=>a.s-b.s||ord.indexOf(a.f)-ord.indexOf(b.f))}
const pl=(n,u)=>n+' '+(n===1?u:/[aeiouáéó]$/.test(u)?u+'s':u==='limón'?'limones':/ín$/.test(u)?u.replace('ín','ines'):/ón$/.test(u)?u.replace('ón','ones'):u+'es');
// packs: envases o piezas enteras que hay que comprar. cost: solo la parte de cada envase que se consume
const packs=x=>PRICE[x.f]?Math.max(1,Math.ceil(x.g/PRICE[x.f][1]-.1)):0,cost=L=>L.reduce((a,x)=>{const p=PRICE[x.f];return a+(p?p[0]*x.g/p[1]:0)},0);
const unit=x=>x.u?`≈ ${pl(Math.max(1,Math.ceil(x.g/x.u-.15)),x.un)}`:packs(x)>1?packs(x)+' uds.':'';
const wheel=(j,L,v)=>`<div class="wl" data-w="${j}" tabindex="0" role="listbox" aria-label="${['Desde, día','Desde, comida','Hasta, día','Hasta, comida'][j]}">${L.map((x,i)=>`<div role="option" data-a="whl" data-x="${j},${i}" aria-selected="${i===v}">${x}</div>`).join('')}</div>`;
function vCompra(){const r=shop().r,M=['Desayuno','M. mañana','Comida','Merienda','Cena'];return`<div class="w"><h1 style="padding:18px 0 4px">Lista de la compra</h1><div class="whs">${[['Desde',0],['Hasta',2]].map(([t,j])=>`<div><p class="dim sm" style="margin:0 0 4px 6px">${t}</p><div class="wh">${wheel(j,DOW,r[j])}${wheel(j+1,M,r[j+1])}</div></div>`).join('')}</div><div id="buy" style="padding-top:22px"></div></div>`}
function drawBuy(){const e=$('#buy');if(!e)return;const L=list(),r=shop().r,t=shop().tick,left=L.filter(x=>!t[x.f]).length,n=range().length,wrap=r[2]*5+r[3]<r[0]*5+r[1];let s=0;
  e.innerHTML=`<div class="row sp"><div><h2 id="left" style="font-size:18px">${left?left+' por comprar':'Todo comprado 🎉'}</h2><p class="dim sm">${n===1?'1 comida':n+' comidas'}, de ${DOW[r[0]].toLowerCase()} ${SLOT[r[1]][1].toLowerCase()} a ${DOW[r[2]].toLowerCase()}${wrap?' siguiente':''} ${SLOT[r[3]][1].toLowerCase()}</p></div><button class="b" data-a="copy">Copiar</button></div><div class="card" style="margin-top:12px;padding-block:10px">${L.map(x=>{const g=s&&s!==x.s;s=x.s;return`<button class="buy" ${g?'style="margin-top:14px"':''} role="checkbox" aria-checked="${!!t[x.f]}" data-a="tick" data-x="${x.f}"><i>${TICK}</i><span><span class="n">${esc(x.n)}</span></span><span>${PIECE[x.f]&&x.f!=='pina'?`<b>${qty(x)}</b>`:`<b>${gr(x.g)}</b>${unit(x)?` <small class="dim">${unit(x)}</small>`:''}`}</span></button>`}).join('')}</div><div class="row sp" style="padding:18px 18px 4px;font-size:18px"><b>Total</b><b class="r">${cost(L).toFixed(2).replace('.',',')} €</b></div><button class="b full" id="unt" style="margin-top:14px" data-a="untick" ${left<L.length?'':'hidden'}>Desmarcar todo</button>`}
function sync(){const t=shop().tick,B=[...document.querySelectorAll('.buy')];B.forEach(b=>{const on=!!t[b.dataset.x];if(on!==(b.getAttribute('aria-checked')==='true')){b.setAttribute('aria-checked',on);pop(b.querySelector('i'),.6)}});const n=B.filter(b=>!t[b.dataset.x]).length;$('#left').textContent=n?n+' por comprar':'Todo comprado 🎉';if(!n)pop($('#left'),.8);$('#unt').hidden=n===B.length}
let wt=[];function initW(){document.querySelectorAll('.wl').forEach(w=>{const j=+w.dataset.w;w.scrollTop=shop().r[j]*44;
  w.addEventListener('scroll',()=>{const i=Math.max(0,Math.min(w.children.length-1,Math.round(w.scrollTop/44)));[...w.children].forEach((c,q)=>c.setAttribute('aria-selected',q===i));clearTimeout(wt[j]);wt[j]=setTimeout(()=>{if(w.isConnected&&shop().r[j]!==i){shop().r[j]=i;shop().tick={};save('ajustes');drawBuy();rise(document.querySelectorAll('.buy'),16)}},140)});
  w.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();w.scrollBy({top:44*d})}})})}

/* ---------- ajustes ---------- */
/* ---------- copia en GitHub ---------- */
const GH={repo:'polocallaghan/mi-menu-datos',file:'registro.json',k:'menu-gh',st:'',t:0};try{GH.key=localStorage.getItem(GH.k)||''}catch{}
const ghCfg=()=>`<div style="margin-top:22px">${GH.key?`<p class="sm" style="margin:0" id="gh-st">${GH.st||'Conectando con GitHub…'}</p><button class="b full" style="margin-top:10px" data-a="ghoff">Desconectar GitHub</button>`:`<b>Guardar mis días en GitHub</b><input class="fld" style="width:100%;margin-top:10px" type="password" id="gh-key" placeholder="Pega aquí tu clave" aria-label="Clave de GitHub" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="b pri full" style="margin-top:10px" data-a="ghon">Conectar</button><p class="dim sm" id="gh-st" style="margin:10px 0 0">${GH.st||'Ahora se guarda solo en este dispositivo.'}</p>`}</div>`;
const ghSay=t=>{GH.st=t;const e=$('#gh-st');if(e)e.textContent=t};
const ghFetch=(p,o={})=>fetch('https://api.github.com/repos/'+GH.repo+p,{...o,cache:'no-store',headers:{Authorization:'Bearer '+GH.key,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...o.headers}});
const ghErr=(m,c)=>Object.assign(Error(m),{c});
async function ghLee(){const r=await ghFetch('/contents/'+GH.file);if(r.status===401)throw ghErr('La clave no vale o ha caducado.',401);
  if(r.status===404){const q=await ghFetch('');if(q.status===401)throw ghErr('La clave no vale o ha caducado.',401);if(!q.ok)throw ghErr('La clave no da acceso a mi-menu-datos.',404);if(!(await q.json()).private)throw ghErr('El repositorio mi-menu-datos tiene que ser privado.',1);return{d:{days:{},set:{u:0}}}}
  if(!r.ok)throw ghErr('GitHub no responde ahora.',r.status);const j=await r.json();let t;
  if(j.content)t=new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\s/g,'')),c=>c.charCodeAt(0)));else{const w=await ghFetch('/contents/'+GH.file,{headers:{Accept:'application/vnd.github.raw+json'}});if(!w.ok)throw ghErr('GitHub no responde ahora.',w.status);t=await w.text()}
  const d=JSON.parse(t);return{sha:j.sha,d:{days:d.days||{},set:d.set||{u:0}}}}
// Une lo de GitHub con lo del móvil: de cada día gana lo último que se guardó. Devuelve si el móvil tiene algo más nuevo
function ghUne(d){let ch=false,mas=false;for(const k in d.days)if((d.days[k].u||0)>(S.days[k]?.u||0)){S.days[k]=d.days[k];ch=true}
  for(const k in S.days)if((S.days[k].u||0)>(d.days[k]?.u||0))mas=true;if((d.set.u||0)>(S.set.u||0)){S.set=d.set;ch=true}else if((S.set.u||0)>(d.set.u||0))mas=true;
  if(ch){keep();if(U.tab==='compra')app.innerHTML='';render()}return mas}
async function ghSync(){if(!GH.key)return;if(GH.run){GH.otra=true;return}GH.run=true;clearTimeout(GH.t);
  try{for(let i=0;;i++){GH.otra=false;const{sha,d}=await ghLee();if(ghUne(d)){const by=new TextEncoder().encode(JSON.stringify({days:S.days,set:S.set},null,1));let b='';for(let q=0;q<by.length;q+=8192)b+=String.fromCharCode(...by.subarray(q,q+8192));
        const r=await ghFetch('/contents/'+GH.file,{method:'PUT',body:JSON.stringify({message:'Registro '+today(),content:btoa(b),...(sha?{sha}:{})})});
        if((r.status===409||r.status===422)&&i<4){await new Promise(z=>setTimeout(z,400*(i+1)));continue}
        if(r.status===403||r.status===404)throw ghErr('La clave no tiene permiso para escribir.',403);if(!r.ok)throw ghErr('GitHub no responde ahora.',r.status)}
      if(!GH.otra)break}
    GH.mal=0;ghSay('✓ Tus días se guardan en GitHub')}
  catch(e){ghSay(e.c?e.message:'Sin conexión. Se guardará en GitHub al volver.');if([401,403,404,1].includes(e.c)&&!GH.mal){GH.mal=1;toast('No se guarda en GitHub. Mira Ajustes.')}
    if(!e.c||e.c>=429)GH.t=setTimeout(ghSync,30000)}finally{GH.run=false}}
const ghPronto=()=>{if(!GH.key)return;clearTimeout(GH.t);GH.t=setTimeout(ghSync,1500)};
if(!window.claude?.use){document.addEventListener('visibilitychange',()=>ghSync());addEventListener('online',()=>ghSync());setTimeout(ghSync,600)}
async function ghOn(){const k=$('#gh-key').value.trim();if(!k)return;GH.key=k;ghSay('Conectando…');await ghSync();if(!GH.st.startsWith('✓')){GH.key='';clearTimeout(GH.t);return}try{localStorage.setItem(GH.k,k)}catch{}shut(sheet);toast('GitHub conectado')}
const openCfgR=()=>{sheet.close();openCfg()};
function openCfg(){U.open=U.ed=null;sheet.innerHTML=head('Ajustes','Hora de cada comida')+`<div class="bd">${SLOT.map((s,i)=>`<label class="row sp" style="padding:8px 0"><span>${EMO[i]} ${s[1]}</span><input class="fld" style="width:130px" type="time" id="tm${i}" data-t="${i}" value="${time(i)}"></label>`).join('')}<button class="b full" style="margin-top:20px" data-a="pdf">Descargar menú en PDF</button>${window.claude?.use?(ready?'':'<p class="dim sm" style="margin-top:18px">Guardado solo en este dispositivo.</p>'):ghCfg()+iaCfg()}</div>`;sheet.showModal();cargaPDF().catch(()=>{})}
/* ---------- menú en PDF ---------- */
let pdfOk=null;const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)});
const cargaPDF=()=>pdfOk??=Promise.all(['pdf/jspdf.min.js','pdf/fuentes.js','pdf/menu-pdf.js'].map(script)).catch(e=>{pdfOk=null;throw e});
const SEC=['','Frutas y verduras','Panadería','Huevos','Lácteos y quesos','Carne','Pescado','Charcutería','Congelados','Conservas y legumbres','Arroz, pasta y cereales','Aceite, salsas y condimentos','Frutos secos, especias y otros'];
function datosPDF(){const R=new Map(),dias=DOW.map((n,d)=>({n,comidas:SLOT.map((s,i)=>{const ds=plan(d+7,i);return{hora:time(i),n:s[1],platos:ds.map((x,j)=>{let r;const it=x.items[0],post=(i===2||i===4)&&j===ds.length-1&&j>0&&(x.id==='naranja_c2'||['naranja','manzana','pera','pina','kiwi','mandarina'].includes(it.f)&&!x.id);
      if(x.id){const k=x.id+JSON.stringify(x.items);if(!R.has(k))R.set(k,{id:'x'+R.size,x,dias:[]});const o=R.get(k);if(!o.dias.some(q=>q[0]===d&&q[1]===i))o.dias.push([d,i]);r='r'+o.id}
      const g=x.items.reduce((a,b)=>a+b.g,0),t=!x.id&&pcs(it)!=null?x.n:`${x.n} (${gr(g)})`;return{t:post?'Postre: '+t[0].toLowerCase()+t.slice(1):t,r}})}})}));
  const L=[...R.values()],y=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0];
  const recetas=L.map(o=>{const D=[...new Set(o.dias.map(q=>DOW[q[0]].toLowerCase()))],m=mac(o.x.items),g=Object.fromEntries(o.x.items.map(q=>[q.f,q.g])),t=y(D);
    return{id:o.id,dia:o.dias[0][0],n:o.x.n+(L.filter(q=>q.x.n===o.x.n).length>1?` (versión ${t})`:''),sub:`${t[0].toUpperCase()+t.slice(1)} · ${n0(m[0])} kcal · ${n0(m[1])} g de proteína, ${n0(m[2])} g de hidratos, ${n0(m[3])} g de grasa`,ing:o.x.items.map(q=>[food(q).n,qty(q)]),pasos:DISH[o.x.id].s.map(s=>s.replace(/\{(\w+)\}/g,(_,f)=>`(${qty({f,g:g[f]})})`))}});
  const T={};for(let d=7;d<14;d++)for(let i=0;i<5;i++)for(const q of flat(plan(d,i)))T[q.f]=(T[q.f]||0)+q.g;const ord=Object.keys(FOODS),A=Object.keys(T).sort((a,b)=>FOODS[a].s-FOODS[b].s||ord.indexOf(a)-ord.indexOf(b)),S={};
  for(const f of A)(S[FOODS[f].s]??=[]).push([FOODS[f].n,f==='pina'?gr(T[f]):qty({f,g:T[f]})]);
  return{dias,recetas,compra:Object.entries(S).map(([s,l])=>[SEC[s],l]),total:cost(A.map(f=>({f,g:T[f]}))).toFixed(2).replace('.',',')+' €'}}
async function bajaPDF(){const b=sheet.querySelector('[data-a=pdf]');if(b)b.disabled=true;try{await cargaPDF();const data=crearMenuPDF(datosPDF()),filename='Plan de comidas de Pol.pdf';
    const dl=window.claude?.use?await claude.use('downloads').catch(()=>null):null;if(dl){await dl.save({filename,data});return}
    if(window.claude?.use){toast('Abre la app en claude.ai para descargar el PDF');return}
    const file=new File([data],filename,{type:'application/pdf'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return}
    const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }catch(e){if(e?.name!=='AbortError')toast(e?.name==='NotAllowedError'?'Toca otra vez para guardar el PDF':'No se ha podido crear el PDF')}finally{if(b)b.disabled=false}}

/* ---------- eventos ---------- */
let last={v:{}};const stOf=k=>SLOT.map(([s])=>meals(k)[s]?.s||'');
function pillTo(){const b=$('#t-'+U.tab),p=$('#pill');p.style.width=b.offsetWidth+'px';p.style.transform=`translateX(${b.offsetLeft}px)`}
function render(){for(const t of['dia','compra']){const b=$('#t-'+t);if(U.tab===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}pillTo();
  const newTab=last.tab!==U.tab;
  if(U.tab==='dia'){const hs={};app.querySelectorAll('[data-m]').forEach(e=>hs[e.dataset.m]=e.offsetHeight);const k=U.date,st=stOf(k);
    app.innerHTML=vDia();play(app,last.v);
    if(newTab)rise(app.querySelectorAll('.card,.meal'));
    else if(last.date!==k){const x=k>last.date?28:-28;app.querySelectorAll('.card,.meal').forEach((e,j)=>an(e,[{opacity:0,transform:`translateX(${x}px)`},{opacity:1,transform:'none'}],{delay:j*22,fill:'backwards',duration:300}));pop(app.querySelector('.days [aria-pressed=true] b'),.7)}
    else app.querySelectorAll('[data-m]').forEach(e=>{const m=e.dataset.m,o=hs[m],n=e.offsetHeight;if(o&&Math.abs(o-n)>1)an(e,[{height:o+'px',overflow:'hidden'},{height:n+'px',overflow:'hidden'}],{duration:380});
      if(st[m]&&st[m]!==last.st[m]){const c=e.querySelector('.ck i');pop(c,.3,{duration:480});draw(c.querySelector('path'),{delay:140});c.classList.add('rip');if(st[m]==='skip')an(e.querySelector('.em'),[{transform:'none'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:260});else pop(e.querySelector('.em'),1.25)}});
    if(!newTab&&last.date===k&&st.every(Boolean)&&!last.st.every(Boolean))an(app.querySelector('.arc'),[{transform:'none'},{transform:'scale(1.07)'},{transform:'none'}],{duration:620,delay:420,easing:'ease-in-out'});
    if(!(last.v.mid==null&&!newTab))pop(app.querySelector('.ok1'),.2,{delay:250,fill:'backwards'});
    last={tab:'dia',date:k,st,v:vals(app)}}
  else{if(!$('#buy')){app.innerHTML=vCompra();initW()}drawBuy();if(newTab)rise(app.querySelectorAll('.wh,.buy'),22);last.tab='compra'}}
const A={tab(x){U.tab=x;render();scrollTo(0,0)},date(x){U.date=x;render()},go(x){U.date=add(U.date,+x);render()},meal:x=>openMeal(+x),ok:x=>ok(+x),edit:x=>openEd(x==='ext'?x:+x),cfg:openCfg,ghon:()=>ghOn(),ghoff(){GH.key=GH.st='';clearTimeout(GH.t);try{localStorage.removeItem(GH.k)}catch{}openCfgR()},pdf:bajaPDF,close:()=>shut(sheet),pclose:()=>shut(pick),
  orig(x){const{k}=U.open,s=SLOT[U.open.i][0],o=x==='1';if(isO(k,s)===o)return;setO(k,s,o);save(k);const b=sheet.querySelector('.bd').scrollTop,v=vals(sheet);drawMeal();sheet.querySelector('.bd').scrollTop=b;play(sheet,v);
    an(sheet.querySelector('.sl'),[{transform:`translateX(${o?0:100}%)`},{transform:`translateX(${o?100:0}%)`}],{duration:280});sheet.querySelectorAll('.ing .x').forEach((e,j)=>pop(e,.7,{delay:j*40}));render()},
  clear(x){setMeal(U.open.k,SLOT[x][0],null,'Registro borrado')},skip(x){const k=U.ed?.k||(sheet.open&&U.open?.k)||U.date,i=+(x??U.ed.x);setMeal(k,SLOT[i][0],salto(k,SLOT[i][0]),SLOT[i][1]+': saltada',S.days[k]?.e?.[SLOT[i][0]])},quita(x){quita(U.date,+x)},noskip(x){unskip(U.open.k,+x)},revert(x){const{k}=U.open,[s,n]=SLOT[x],D=day(k),prev=D.meals[s],pe=D.e?.[s],pinta=()=>{save(k);if(sheet.open&&U.open)drawMeal();render()};delete D.meals[s];setE(D,s);setO(k,s,1);pinta();toast(n+': original',()=>{const D=day(k);if(prev)D.meals[s]=prev;setE(D,s,pe);setO(k,s,0);pinta()})},
  add:openPick,del(x){const L=U.ed.items,it=L[+x],e=$('#eg'+x)?.closest('.ed'),go=()=>{const q=L.indexOf(it);if(q>=0){L.splice(q,1);if(U.ed)drawL()}};const n=an(e,[{height:e.offsetHeight+'px',opacity:1,overflow:'hidden'},{height:0,opacity:0,padding:0,overflow:'hidden',transform:'translateX(24px)'}],{duration:200});if(n)n.onfinish=go;else go()},mul(x){U.ed.items.forEach(i=>i.g=Math.round(i.g*x*10)/10);drawL();document.querySelectorAll('.stp input').forEach((e,j)=>pop(e,x>1?.75:1.25,{delay:j*25}))},empty(){U.ed.items=[];drawL()},
  step(x){const[j,d]=x.split(',').map(Number),it=U.ed.items[j],s=inP(it)?PIECE[it.f]:it.g<30||(it.g===30&&d<0)?1:10;it.g=Math.max(0,Math.round(it.g+d*s));edPon(j,it);an($('#eg'+j),[{transform:`translateY(${d*7}px)`,opacity:.3},{transform:'none',opacity:1}],{duration:160});$('#ek'+j).textContent=ekT(it);edT()},
  saveEd(){const e=U.ed,items=clean(e.items.filter(x=>x.g>0)),t=mac(items);if(e.x==='ext')return setMeal(e.k,'ext',items.length?{s:'log',items,t:Date.now()}:null,items.length?`Añadido: ${n0(t[0])} kcal`:'Sin extras');if(!items.length)return A.skip();setO(e.k,e.s,0);setMeal(e.k,e.s,{s:'log',items,t:Date.now()},`${SLOT[e.x][1]}: ${n0(t[0])} kcal`)},
  pickF(x){put({f:x,g:FOODS[x].u||100});shut(pick)},pickC(x){const c=S.set.foods[x];put({n:c.n,m:[...c.m],g:100});shut(pick)},pickD(x){Object.entries(DISH[x].i).forEach(([f,g])=>U.ed.items.push({f,g}));drawL();inRow(Object.keys(DISH[x].i).length);shut(pick)},
  newF,mkF(){const v=i=>Math.max(0,parseFloat(String($('#'+i).value).replace(',','.'))||0),n=$('#nn').value.trim();if(!n){$('#nn').focus();return}const p=v('n1'),c=v('n2'),f=v('n3'),m=[v('n0')||p*4+c*4+f*9,p,c,f];(S.set.foods??=[]).push({n,m});save('ajustes');put({n,m:[...m],g:100});shut(pick)},
  foto(){if(!window.claude?.use&&!IA.key){ai={t:'Para usar la foto, pega tu clave de Claude en Ajustes.'};drawAi();return}$('#foto').click()},iaon:()=>iaOn(),iaoff(){IA.key='';try{localStorage.removeItem(IA.k)}catch{}openCfgR()},stop:()=>ai?.ctl?.abort(),undo(){const u=undo;undo=null;clearTimeout(tt);hideT();u?.()},
  tick(x){const t=shop().tick;t[x]?delete t[x]:t[x]=1;save('ajustes');sync()},untick(){shop().tick={};save('ajustes');sync()},whl(x){const[j,i]=x.split(',');document.querySelector(`[data-w="${j}"]`).scrollTo({top:i*44,behavior:'smooth'})},
  copy(){navigator.clipboard.writeText(list().map(x=>`${x.n}: ${qty(x)}`).join('\n')).then(()=>toast('Lista copiada'),()=>toast('No se ha podido copiar'))}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a]?.(b.dataset.x);else if(e.target===sheet)shut(sheet);else if(e.target===pick)shut(pick)});
// Al tocar una cantidad, lo primero que se escribe sustituye al número anterior
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset.g){t.dataset.nuevo=1;t.select()}});
document.addEventListener('beforeinput',e=>{const t=e.target;if(!t.dataset?.g||!t.dataset.nuevo)return;delete t.dataset.nuevo;if(e.inputType.startsWith('insert')&&e.data!=null){e.preventDefault();t.value=e.data;t.dispatchEvent(new Event('input',{bubbles:true}))}});
document.addEventListener('focusout',e=>{const t=e.target;if(t.dataset.g&&U.ed?.items[+t.dataset.g])edPon(+t.dataset.g,U.ed.items[+t.dataset.g])});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset?.g)e.target.blur()});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.g){const j=+t.dataset.g,it=U.ed.items[j],v=edNum(t.value);if(v!==t.value)t.value=v;edW(t);if(!v)return;it.g=(parseFloat(v.replace(',','.'))||0)*(inP(it)?PIECE[it.f]:1);$('#ek'+j).textContent=ekT(it);edT()}else if(t.id==='q')drawP(t.value)});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.t&&t.value){S.set.times=SLOT.map((_,i)=>time(i));S.set.times[+t.dataset.t]=t.value;save('ajustes');render()}else if(t.id==='foto'){photo(t.files[0]);t.value=''}});
sheet.addEventListener('close',()=>{ai?.ctl?.abort();document.body.append(tEl);U.open=U.ed=null;ai=null});
for(const d of[sheet,pick]){d.addEventListener('cancel',e=>{if(e.target!==d)return;e.preventDefault();shut(d)});let y0=null,t0,dy=0; // arrastrar la cabecera hacia abajo cierra
  d.addEventListener('touchstart',e=>{y0=e.touches.length===1&&e.target.closest('.top')&&!e.target.closest('input,button')?e.touches[0].clientY:null;t0=Date.now();dy=0},{passive:true});
  d.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);d.style.transform=`translateY(${dy}px)`},{passive:true});
  const end=()=>{if(y0==null)return;y0=null;if(!dy)return;if(dy>120||dy/(Date.now()-t0)>.6)shut(d);else{an(d,[{transform:`translateY(${dy}px)`},{transform:'none'}],{easing:SPR});d.style.transform=''}};d.addEventListener('touchend',end);d.addEventListener('touchcancel',end)}
{let s=null;app.addEventListener('touchstart',e=>{const t=e.touches[0];s=U.tab==='dia'&&!e.target.closest('.meal')&&e.touches.length===1&&t.clientX>28&&t.clientX<innerWidth-28?[t.clientX,t.clientY]:null},{passive:true}); // deslizar cambia de día
  app.addEventListener('touchend',e=>{if(!s)return;const t=e.changedTouches[0],x=t.clientX-s[0],y=t.clientY-s[1];s=null;if(Math.abs(x)>70&&Math.abs(x)>2.5*Math.abs(y)){e.preventDefault();A.go(x<0?1:-1)}})}
{let c=null,u=null,x0,y0,dx=0,lock=0,t0,on=0,mode=0,quiet=0,wt2,ate=0; // deslizar una comida: derecha = comida, izquierda = saltada; repetir el mismo gesto lo quita. Dedo, ratón y trackpad
  const LIM=72,BACK=svg('<path d="M9 7L4.500 11.500 9 16M5 11.500h9a5 5 0 0 1 0 10h-2"/>'),off=()=>{u?.remove();u=c=null;lock=dx=on=0};
  const begin=(m,x,y)=>{off();if(!m||U.tab!=='dia')return false;c=m;x0=x;y0=y;t0=Date.now();mode=U.date>today()?0:1;est=meals(U.date)[SLOT[m.dataset.m][0]]?.s;lado=null;return true};
  let est,lado;const acc=r=>r?est==='ok'||est==='log'?'quita':'ok':est==='skip'?'quita':'skip',TIPO={ok:['ok',TICK],skip:['',ICO.skip],quita:['bk',BACK]};
  const under=()=>{lock=1;u=document.createElement('div');u.className='und';u.innerHTML='<i></i>';u.style.cssText=`top:${c.offsetTop}px;left:${c.offsetLeft}px;width:${c.offsetWidth}px;height:${c.offsetHeight}px`;if(!mode)u.style.visibility='hidden';app.prepend(u);c.classList.add('drag')};
  const drag=d=>{dx=mode?d:d*.2;c.style.transform=`translateX(${dx}px)`;if(lado!==dx>0){lado=dx>0;const[k,ic]=TIPO[acc(lado)];u.className='und '+k+(lado?'':' r');u.firstChild.innerHTML=ic;on=0}const q=mode?Math.min(1,Math.abs(dx)/LIM):0,i=u.firstChild,now=q===1?1:0;i.style.transform=`scale(${.5+.5*q})`;i.style.opacity=q;
    if(now!==on){on=now;u.classList.toggle('on',!!on);if(on){an(i,[{transform:'scale(1.3)'},{transform:'none'}],{easing:SPR});navigator.vibrate?.(8)}}};
  // Devuelve true si el movimiento ya es nuestro
  const move=(x,y)=>{if(!c)return false;if(!c.isConnected){off();return false}const X=x-x0,Y=y-y0;
    if(!lock){if(Math.abs(Y)>8&&Math.abs(Y)>Math.abs(X)){c=null;return false}if(Math.abs(X)<6||Math.abs(X)<=Math.abs(Y))return false;x0+=Math.sign(X)*6;under()}
    drag(x-x0);return true};
  const end=()=>{if(!c||!lock)return off();const m=+c.dataset.m,x=dx,que=acc(x>0),go=mode&&c.isConnected&&(on||(Math.abs(x)>32&&Math.abs(x)/(Date.now()-t0)>.4));
    if(go){off();A[que](m);an(app.querySelector(`[data-m="${m}"]`),[{transform:`translateX(${x}px)`},{transform:'none'}],{duration:420,easing:SPR})}
    else{const b=u,e=c;an(e,[{transform:`translateX(${x}px)`},{transform:'none'}],{duration:300});an(b,[{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});setTimeout(()=>b.remove(),220);e.style.transform='';e.classList.remove('drag');u=null;off()}};
  const card=e=>e.target.closest?.('.meal[data-m]');
  app.addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length>1)return end();if(t.clientX<14||t.clientX>innerWidth-14)return off();begin(card(e),t.clientX,t.clientY)},{passive:true});
  app.addEventListener('touchmove',e=>{const t=e.touches[0];if(move(t.clientX,t.clientY)&&e.cancelable)e.preventDefault()},{passive:false});
  for(const n of['touchend','touchcancel'])app.addEventListener(n,end);
  app.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){ate=0;begin(card(e),e.clientX,e.clientY)}});
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&c&&e.buttons&1&&move(e.clientX,e.clientY))ate=1});
  addEventListener('pointerup',e=>{if(e.pointerType==='mouse')end()});
  document.addEventListener('click',e=>{if(ate){ate=0;e.stopPropagation();e.preventDefault()}},true);
  app.addEventListener('dragstart',e=>{if(card(e))e.preventDefault()});
  app.addEventListener('wheel',e=>{const m=card(e);if(!m||e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||Math.abs(e.deltaX)<1)return;e.preventDefault();clearTimeout(wt2);
    if(quiet){wt2=setTimeout(()=>quiet=0,160);return} // la inercia del trackpad no repite el gesto
    if(!lock||c!==m){if(!begin(m,0,0))return;under()}
    drag((mode?dx:dx*5)-e.deltaX);const fin=()=>{end();quiet=1;wt2=setTimeout(()=>quiet=0,160)};if(on&&Math.abs(dx)>LIM*1.35)fin();else wt2=setTimeout(()=>{end();quiet=0},150)},{passive:false})}
{let h1,h2,held=0;const stop=()=>{clearTimeout(h1);clearInterval(h2)}; // mantener pulsado + o −
  document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a=step]');held=0;if(!b)return;h1=setTimeout(()=>{held=1;h2=setInterval(()=>b.isConnected?A.step(b.dataset.x):stop(),90)},420)});for(const n of['pointerup','pointercancel','pointerleave'])document.addEventListener(n,stop);
  document.addEventListener('click',e=>{if(held&&e.target.closest('[data-a=step]')){e.stopPropagation();held=0}},true)}
addEventListener('resize',pillTo);
let shown=today(),sig='';setInterval(()=>{const t=today();if(t!==shown){if(U.date===shown)U.date=t;shown=t}const s=t+nowI(t)+SLOT.map((_,j)=>nowM()<mins(time(j))+120);if(s!==sig){sig=s;if(U.tab==='dia')render()}},15000);

const start=d=>{if(d?.tab){U.tab=d.tab;U.date=d.date}render();const sp=$('#splash');if(sp)requestAnimationFrame(()=>{sp.classList.add('fuera');dispatchEvent(new Event('lista'));setTimeout(()=>sp.remove(),260)});if(d?.ed){U.ed=d.ed;drawEd();sheet.showModal()}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({tab:U.tab,date:U.date===today()?undefined:U.date,ed:U.ed}));
const boot=d=>start(d&&{...d,date:d.date||today()});if(hot?.ready)hot.ready(boot);else boot(hot?.data);

/* ---------- cuenta: guardado y Claude ---------- */
if(window.claude?.use){(async()=>{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const id=db&&user&&await user.id();if(!id)return;col=db.collection('data/users/'+id);
  col.onSnapshot(s=>{let ch=false;const seen={};for(const x of s.docs){const v=JSON.parse(JSON.stringify(x.data()||{}));seen[x.id]=v.u||0;
      if(x.id==='ajustes'){if((v.u||0)>(S.set.u||0)){S.set=v;ch=true}}else if((v.u||0)>(S.days[x.id]?.u||0)){S.days[x.id]=v;ch=true}}
    if(!s.metadata.fromCache&&!ready){ready=true;for(const k in S.days)if(S.days[k].u>(seen[k]||0))push(k);if(S.set.u>(seen.ajustes||0))push('ajustes')}
    if(ch){keep();if(U.tab==='compra')app.innerHTML='';render()}},()=>{ready=false;col=null})})().catch(()=>{});
 (async()=>{const s=await claude.use('sample');const l=s&&await s.limits().catch(()=>null);if(l?.images){sample=s;imgLim=l.images;if(U.ed&&sheet.open&&!$('[data-a=foto]'))drawEd()}})().catch(()=>{})}
}
