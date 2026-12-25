{
const D=window.TRIP, PL=window.PLACES||{}, ST=window.STATIONS||{}, PH=window.PHOTOS||{}, PHR=window.PHRASES||[];
const TZ='Europe/Rome';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K={tren:'Tren',metro:'Metro',bus:'Bus',coche:'Coche',barco:'Ferry',pie:'A pie',visita:'Visita',comida:'Comida',casa:'Casa',fijo:'Hora fija'};
const VERB={tren:'Sale el tren',metro:'Metro',bus:'Bus',coche:'Salida en coche',barco:'Ferry',fijo:'Hora fija'};

// Iconos (trazos simples, 24x24)
const P={
tren:'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 20l-2 2M15 20l2 2"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
metro:'<path d="M5 19V6l7 8 7-8v13"/>',
bus:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 21v-3M16 21v-3"/>',
coche:'<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/>',
barco:'<path d="M3 15h18l-3 5H6zM7 15V8h10v7M12 8V3"/>',
pie:'<circle cx="13" cy="4" r="2"/><path d="M11 21l2-6-3-3 1-4 4 3 3 1M10 12l-3 3"/>',
visita:'<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-6 9 6z"/>',
comida:'<path d="M7 3v8a2 2 0 002 2v8M11 3v8M7 7h4M17 3c-2 2-2 6 0 8v10"/>',
casa:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
fijo:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
tick:'<path d="M3 9V6a1 1 0 011-1h16a1 1 0 011 1v3a3 3 0 000 6v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3a3 3 0 000-6zM14 5v14"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
phone:'<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>',
down:'<path d="M12 4v16M6 14l6 6 6-6"/>',
ok:'<path d="M5 12l5 5 9-10"/>',
spk:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 010 7M18.5 6a8 8 0 010 12"/>',
map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'
};
const ic=(k,sw=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

// Hora actual en Italia
function romeNow(){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const h=+p.hour%24;
  return {date:`${p.year}-${p.month}-${p.day}`,min:h*60+ +p.minute,hm:String(h).padStart(2,'0')+':'+p.minute};
}
const toMin=t=>{const [h,m]=t.split(':');return h*60+ +m};
const abs=(date,min)=>Math.round((Date.parse(date+'T00:00:00Z')-Date.parse('2026-12-23T00:00:00Z'))/6e4)+min;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function fmtDur(m){
  if(m<60)return m+' min';
  if(m<24*60){const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'')}
  const d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d+(d>1?' días':' día')+(h?' y '+h+' h':'');
}
const dayLabel=x=>`${x.w} ${+x.d.slice(8)}`;
const mapsUrl=g=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(g[0])}&travelmode=${g[1]}`;
const itemById=id=>{const [d,j]=String(id).split('_');const x=D.find(y=>y.d===d);return x&&x.it[+j]?{x,it:x.it[+j],j:+j}:null};
function todayIdx(){const n=romeNow();const i=D.findIndex(x=>x.d===n.date);return i>=0?i:(n.date<D[0].d?0:D.length-1)}

let done=store.get('italia-done',{});
let view=store.get('italia-view','hoy');
let sel=todayIdx();
let tickets={}, contacts=[];
let db=null, assets=null, tts=null, dl=null;

// ---------- Pestañas inferiores ----------
const TABS=[['hoy','Hoy','sun'],['viaje','Itinerario','cal'],['tix','Billetes','tick'],['fr','Frases','chat'],['ut','Útil','phone']];
function renderTabs(){
  $('tabs').innerHTML=TABS.map(([k,l,i])=>`<button role="tab" aria-selected="${view===k}" data-v="${k}">${ic(i,1.8)}${l}</button>`).join('');
}
function go(v){view=v;store.set('italia-view',v);renderTabs();render();scrollTo(0,0)}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.v)});

function render(){
  ({hoy:renderHoy,viaje:renderViaje,tix:renderTix,fr:renderFrases,ut:renderUtil}[view]||renderHoy)();
}

// ---------- Filas del itinerario ----------
function rows(x){
  const n=romeNow(),isToday=x.d===n.date;
  let cur=-1;if(isToday)x.it.forEach((it,j)=>{if(toMin(it.t)<=n.min)cur=j});
  return `<ul class="list">${x.it.map((it,j)=>{
    const id=x.d+'_'+j,dn=!!done[id],nt=(tickets[id]||[]).length;
    const badge=nt?`<span class="badge t">${nt} billete${nt>1?'s':''}</span>`:(it.tag?`<span class="badge">${esc(it.tag)}</span>`:'');
    const sub=it.x?(it.x.length>70?it.x.slice(0,68)+'…':it.x):'';
    return `<li class="${dn?'done':''} ${j===cur?'cur':''}"><div class="row"><button class="row hit" data-item="${id}"><span class="tm">${it.t}</span><span class="ico k-${it.k}">${ic(it.k)}</span><span class="rt"><b>${esc(it.h)}</b>${sub?`<span>${esc(sub)}</span>`:''}</span>${badge}</button><button class="chk" data-done="${id}" aria-pressed="${dn}" aria-label="Marcar hecho: ${esc(it.h)}">${dn?ic('ok',3):''}</button></div></li>${it.nx&&j<x.it.length-1?`<li class="gap">${ic('down')}${esc(it.nx)}</li>`:''}`}).join('')}</ul>`;
}

// ---------- Hoy ----------
function sunArc(x){
  const n=romeNow(),a=toMin(x.it[0].t),b=toMin(x.it[x.it.length-1].t),span=Math.max(1,b-a);
  const f=x.d===n.date?Math.min(1,Math.max(0,(n.min-a)/span)):(x.d<n.date?1:0);
  const W=300,H=86,r=130,cx=150,cy=134;
  const pt=t=>{const ang=Math.PI*(1-(0.18+0.64*t));return [cx+r*Math.cos(ang),cy-r*Math.sin(ang)]};
  const [sx,sy]=pt(f),[x0,y0]=pt(0),[x1,y1]=pt(1);
  const ticks=x.it.filter(it=>it.a).map(it=>{const [tx,ty]=pt((toMin(it.t)-a)/span);return `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3" fill="#fff" opacity=".7"/>`}).join('');
  return `<svg class="arc" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-dasharray="3 5"/>${ticks}<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="11" fill="#ffd36b" opacity=".35"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="7" fill="#ffd36b"/></svg><div class="arcl"><span>${x.it[0].t}</span><span>Puntos: avisos de salida</span><span>${x.it[x.it.length-1].t}</span></div>`;
}
function renderHoy(){
  const n=romeNow(),nowA=abs(n.date,n.min);
  const all=[];D.forEach(x=>x.it.forEach((it,j)=>all.push({x,it,j,A:abs(x.d,toMin(it.t))})));
  const isTrip=n.date>=D[0].d&&n.date<=D[D.length-1].d,x=D[todayIdx()];
  let hero;
  if(nowA<-60){
    hero=`<section class="hero"><div class="lbl">Sale el ferry de ida en</div><div class="big">${fmtDur(-60-nowA)}</div><div class="what">Barcelona → Civitavecchia</div><div class="sub">Martes 22 a las 23:00 · llegada el 23 a las 20:00</div></section>`;
  }else{
    const next=all.find(e=>e.A>nowA),nextA=all.find(e=>e.A>nowA&&e.it.a);
    if(!next)hero=`<section class="hero"><div class="lbl">Fin del viaje</div><div class="big">Buen regreso</div><div class="what">Llegada a Barcelona el 29 a las 19:00</div></section>`;
    else{
      const goNow=nextA&&nextA.A-nowA<=nextA.it.a, e=goNow?nextA:next, id=e.x.d+'_'+e.j;
      hero=`<section class="hero${goNow?' go':''}"><div class="lbl">${goNow?'Toca ponerse en marcha':(e.x.d===n.date?'Siguiente':'Próximo: '+dayLabel(e.x))}</div><div class="big">${e.it.t} <span style="font-size:22px;font-weight:700;opacity:.85">en ${fmtDur(e.A-nowA)}</span></div><div class="what">${esc(e.it.h)}</div>${e.it.x?`<div class="sub">${esc(e.it.x)}</div>`:''}
      ${isTrip?sunArc(x):''}
      <div class="pills">${e.it.go?`<a class="pill" href="${esc(mapsUrl(e.it.go))}" target="_blank" rel="noopener">${ic('map')}Cómo llegar</a>`:''}<button class="pill" data-item="${id}">Detalles</button>${(tickets[id]||[]).length?`<button class="pill" data-tshow="${id}">${ic('tick')}Billete</button>`:''}</div></section>`;
    }
  }
  const dx=isTrip?x:D[0];
  $('view').innerHTML=`<div class="top"><h1>Hoy</h1><small>Italia ${n.hm}</small></div>${hero}
  <div class="sec">${isTrip?'Plan de hoy':'Primer día'} · ${esc(dayLabel(dx))}, ${esc(dx.n)}</div>
  ${optsHtml(dx)}
  ${rows(dx)}
  <p class="note">Toca un paso para ver la ruta, la ficha de la parada y los billetes.</p>`;
}

const optsHtml=x=>{
  const tel=(t,tt)=>/^\+\d+$/.test(t)?`<a class="mini" href="tel:${t}">${ic('phone')}${esc(tt)}</a>`:'';
  const map=q=>`<a class="mini" href="${esc(mapsUrl([q,'driving']))}" target="_blank" rel="noopener">${ic('map')}Cómo llegar</a>`;
  let h='';
  if(x.opts)h+=`<div class="sec">Elegid excursión</div>${x.opts.map(o=>`<div class="card opt"><div class="in"><h3>${esc(o.n)}</h3><div class="ft">${esc(o.tm)}</div><p>${esc(o.why)}</p><ul>${o.plan.map(l=>`<li>${esc(l)}</li>`).join('')}</ul><p><b>Comer: ${esc(o.food.n)}</b> · ${esc(o.food.p)}</p><div class="acts">${tel(o.food.tel,o.food.tt)}${map(o.go)}</div></div></div>`).join('')}`;
  if(x.dinner)h+=`<div class="sec">Cena para llevar en Santa Marinella</div>${x.dinner.map(o=>`<div class="card opt"><div class="in"><h3>${esc(o.n)}</h3><div class="ft">${esc(o.d)}</div><p>${esc(o.x)}</p><div class="acts">${tel(o.tel,o.tt)}${map(o.n+', '+o.d)}</div></div></div>`).join('')}`;
  return h;
};
// ---------- Itinerario ----------
function renderViaje(){
  const n=romeNow(),x=D[sel];
  $('view').innerHTML=`<div class="top"><h1>Itinerario</h1><small>23–28 dic</small></div>
  <div class="days" role="tablist" aria-label="Días">${D.map((y,i)=>`<button role="tab" id="d-${i}" aria-selected="${i===sel}" class="${y.d===n.date?'today':''}" data-day="${i}"><small>${y.w}</small><b>${+y.d.slice(8)}</b></button>`).join('')}</div>
  <h2 class="dtitle">${esc(x.n)}</h2><p class="goal">${esc(x.goal)}</p>
  <div class="chips">${x.fix.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
  ${optsHtml(x)}
  ${rows(x)}
  ${(x.more||[]).map(([t,l])=>`<details><summary>${esc(t)}</summary><ul>${l.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>`).join('')}
  <div class="sec">Avisos en el iPhone</div>
  <div class="info"><p>Añade todo el viaje al Calendario con avisos antes de cada salida. Suenan aunque la app esté cerrada.</p><div class="btns"><button class="btn p" id="ics">Añadir avisos al calendario</button><button class="btn" id="copy">Copiar el plan del día</button></div><div id="msg" class="tip"></div></div>
  <p class="note">Horas de Italia. Trenes según un agregador no oficial: confirmad en Trenitalia la víspera.</p>`;
  $('d-'+sel)?.scrollIntoView({inline:'center',block:'nearest'});
}


// ---------- Dónde comprar ----------
const BUY=window.BUY||{};
const pad=n=>String(n).padStart(2,'0');
function buyList(x,it){
  return [].concat(it.b||[]).map(k=>{
    const b=BUY[k];if(!b)return null;
    let f=b.f;
    if(k==='trenitalia'){
      const m=it.h.match(/Tren (.+?) → (.+)$/)||[],tn=(it.x||'').match(/(?:Tren|RV) (\d+)/);
      f=[['Origen',m[1]||''],['Destino',m[2]||''],['Fecha',`${+x.d.slice(8)}/12/2026`],['Hora',it.t+(tn?' · tren '+tn[1]:'')],['Pasajeros','2 adultos + 2 niños (11 y 8 años). De 4 a 11 años pagan la mitad'],['Tarifa','Regionale. Sin plaza asignada; vale cualquier regional del día'],['Después','Si es digital sin tren ni hora, haced el check-in en la app antes de subir']];
    }
    return {...b,f};
  }).filter(Boolean);
}
function buyHtml(x,it){
  const l=buyList(x,it);if(!l.length)return '';
  return `<div class="sec">Comprar o reservar</div>${l.map(b=>`<div class="card"><div class="in"><h3>${esc(b.l)}</h3>${b.why?`<p>${esc(b.why)}</p>`:''}${b.f?`<table class="fill"><caption>Qué rellenar (ejemplo)</caption>${b.f.map(([a,v])=>`<tr><th>${esc(a)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`:''}${/^https:\/\//.test(b.u||'')?`<a class="btn p" style="margin-top:10px" href="${esc(b.u)}" target="_blank" rel="noopener">Abrir ${esc(b.l.replace(/ \(.*\)$/,''))}</a>`:''}</div></div>`).join('')}`;
}

// ---------- Hoja de detalle ----------
const photo=k=>{const p=PH[k];return p?`<figure><img src="${esc(p.f)}" alt="" loading="lazy"><figcaption>Foto: ${esc(p.a)} · ${esc(p.l)} · Wikimedia Commons</figcaption></figure>`:''};
const placeCard=k=>{const p=PL[k];return p?`<div class="card">${photo(k)}<div class="in"><h3>${esc(p.n)}</h3><p>${esc(p.i)}</p>${p.kid?`<div class="kid"><b>Para los niños:</b> ${esc(p.kid)}</div>`:''}${p.tip?`<p class="tip" style="margin-top:8px">${esc(p.tip)}</p>`:''}</div></div>`:''};
const stationCard=k=>{const s=ST[k];return s?`<div class="card">${photo(k)}<div class="in"><h3>${esc(s.n)}</h3><ol>${s.st.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></div></div>`:''};
const tixHtml=id=>(tickets[id]||[]).map((t,n)=>`<button class="th" data-tid="${esc(id)}" data-n="${n}" aria-label="Ver ${esc(t.name)}">${/^image\//.test(t.type)?`<img src="${esc(t.url)}" alt="">`:'PDF'}</button>`).join('');
const addBtn=(id,l)=>assets?`<label class="add">${l}<input type="file" accept="image/*,application/pdf" data-up="${id}"></label>`:'';
let sheetId=null;
const foodHtml=id=>{const L=(window.FOOD||{})[id];if(!L)return '';
  return `<div class="sec">Dónde comer barato</div><div class="info"><p class="tip" style="margin:0 0 8px">${esc(window.FOOD_NOTE||'')}</p>${L.map(f=>`<div class="food"><div class="fh"><b>${esc(f.n)}</b><span class="fp">${esc(f.p)}</span></div><div class="ft">${esc(f.t)}</div><p>${esc(f.x)}</p><a class="mini" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.n+', '+f.d)}" target="_blank" rel="noopener">${ic('map')}Ver en el mapa</a></div>`).join('')}</div>`};
function openSheet(id){
  const r=itemById(id);if(!r)return;
  const keep=sheetId===id?$('pane').scrollTop:0;
  sheetId=id;const {x,it}=r,dn=!!done[id],nt=(tickets[id]||[]).length;
  const st=(it.s||[]).map(stationCard).join(''),pl=(it.p||[]).map(placeCard).join('');
  $('pane').innerHTML=`<div class="grab"></div><button class="close" data-close="1" aria-label="Cerrar">×</button><div class="sh">
  <h2>${esc(it.h)}</h2><div class="meta">${esc(dayLabel(x))} · ${it.t} · ${K[it.k]}${it.tag?' · '+esc(it.tag):''}</div>
  ${it.x||it.a||it.nx?`<div class="info">${it.x?`<p>${esc(it.x)}</p>`:''}${it.a?`<p class="tip">Aviso ${it.a} min antes en el calendario</p>`:''}${it.nx?`<p class="tip">Hasta el siguiente paso: ${esc(it.nx)}</p>`:''}</div>`:''}
  <div class="btns">${it.go?`<a class="btn p" href="${esc(mapsUrl(it.go))}" target="_blank" rel="noopener">${ic('map')}Cómo llegar</a>`:''}<button class="btn" data-done="${id}" aria-pressed="${dn}">${dn?'Hecho':'Marcar hecho'}</button></div>
  ${it.tk?`<div class="sec">Billetes y reservas</div><div class="info"><div class="tix">${tixHtml(id)}${addBtn(id,nt?'Añadir otro':'Añadir billete')}</div>${!assets?'<p class="tip" style="margin:6px 0 0">Para guardar billetes abre la app desde Claude con tu cuenta.</p>':''}</div>`:''}
  ${foodHtml(id)}
  ${buyHtml(x,it)}
  ${st?`<div class="sec">Cómo orientarse</div>${st}`:''}
  ${pl?`<div class="sec">Sobre este sitio</div>${pl}`:''}</div>`;
  const wasOpen=$('sheet').classList.contains('on');
  $('sheet').classList.add('on');$('pane').scrollTop=keep;
  if(!wasOpen)$('pane').querySelector('.close').focus();
}
function closeSheet(){$('sheet').classList.remove('on');sheetId=null}
$('sheet').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeSheet()});

// ---------- Billetes ----------
function renderTix(){
  const items=[];D.forEach(x=>x.it.forEach((it,j)=>{if(it.tk||it.b)items.push({x,it,id:x.d+'_'+j})}));
  const saved=items.filter(i=>(tickets[i.id]||[]).length).length;
  $('view').innerHTML=`<div class="top"><h1>Billetes</h1><small>${saved} de ${items.length} con billete</small></div>
  <p class="goal">Guarda aquí la foto o el PDF de cada billete, entrada o reserva y tócalo para enseñarlo a pantalla completa. Llevad también una copia en el móvil por si no hay cobertura.</p>
  ${D.map(x=>{const l=items.filter(i=>i.x===x);return l.length?`<div class="sec">${esc(dayLabel(x))} · ${esc(x.n)}</div><ul class="list">${l.map(({it,id})=>`<li class="trow"><div class="h"><span class="ico k-${it.k}">${ic(it.k)}</span><span class="rt"><b>${esc(it.h)}</b><span>${it.t}</span></span>${it.b?`<button class="mini" data-item="${id}">Comprar</button>`:''}</div>${(tickets[id]||[]).length||assets?`<div class="tix">${tixHtml(id)}${addBtn(id,(tickets[id]||[]).length?'Otro':'Añadir')}</div>`:''}</li>`).join('')}</ul>`:''}).join('')}
  ${!db?'<p class="note">Para guardar billetes abre la app desde Claude con tu cuenta.</p>':''}`;
}

// ---------- Frases ----------
function renderFrases(){
  $('view').innerHTML=`<div class="top"><h1>Frases</h1><small>Italiano</small></div>
  <p class="goal">Toca el altavoz para oírla. Debajo va una pronunciación aproximada.</p>
  ${PHR.map(([g,l],gi)=>`<div class="sec">${esc(g)}</div><ul class="list">${l.map(([es,it,pr],i)=>`<li><div class="row"><button class="say" data-say="${gi}_${i}" aria-label="Escuchar: ${esc(it)}">${ic('spk')}</button><span class="rt"><b>${esc(it)}</b><span>${esc(es)}</span><i>${esc(pr)}</i></span></div></li>`).join('')}</ul>`).join('')}`;
}
async function say(text,btn){
  btn.classList.add('on');
  try{
    if(tts)await tts.speak(text,{language:'it',rate:0.9});
    else if('speechSynthesis' in window)await new Promise(r=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='it-IT';u.rate=.9;const v=speechSynthesis.getVoices().find(v=>/^it/i.test(v.lang));if(v)u.voice=v;u.onend=u.onerror=r;speechSynthesis.speak(u)});
  }catch(e){}
  btn.classList.remove('on');
}

// ---------- Útil ----------
const telHref=t=>'tel:'+String(t).replace(/[^\d+]/g,'');
function renderUtil(){
  const all=[...(window.CONTACTS||[]).map(([n,t,x])=>({n,t,x,fixed:1})),...contacts];
  $('view').innerHTML=`<div class="top"><h1>Útil</h1><small>Teléfonos</small></div>
  <p class="goal">Toca el número para llamar. Si el móvil no lo abre, cópialo y márcalo.</p>
  <ul class="list">${all.map(c=>`<li class="trow"><div class="h"><span class="ico" style="background:#30b050">${ic('phone')}</span><span class="rt"><b>${esc(c.n)}</b>${c.x?`<span>${esc(c.x)}</span>`:''}</span></div><div class="tix"><a class="call" href="${esc(telHref(c.t))}">${esc(c.t)}</a><button class="mini" data-copy="${esc(c.t)}">Copiar</button>${c.fixed?'':`<button class="mini" data-cdel="${esc(c._id)}">Borrar</button>`}</div></li>`).join('')}</ul>
  <div class="sec">Añadir contacto</div>
  ${db?`<form class="cf" id="cform"><label>Nombre<input id="cname" required maxlength="60" placeholder="Seguro médico"></label><label>Teléfono<input id="cphone" required maxlength="30" inputmode="tel" placeholder="+34 900 000 000"></label><label>Nota<input id="cnote" maxlength="120" placeholder="Número de póliza, horario…"></label><button class="btn p" type="submit">Guardar contacto</button></form>`:'<p class="note">Para añadir contactos abre la app desde Claude con tu cuenta.</p>'}
  <p class="note">Ideas: seguro de viaje o médico, alojamiento, Grimaldi Lines, Sistina 52 y el consulado de España en Roma. Llevad la Tarjeta Sanitaria Europea.</p>`;
}

// ---------- Visor de billetes ----------
let cur=null;
function showTicket(id,n){
  const t=(tickets[id]||[])[n];if(!t)return;cur={id,t};
  $('vname').textContent=t.name||'Billete';$('vopen').href=t.url;
  const pic=$('vpic');pic.textContent='';
  if(/^image\//.test(t.type)){const im=document.createElement('img');im.src=t.url;im.alt=t.name||'Billete';pic.append(im)}
  else{const a=document.createElement('a');a.href=t.url;a.target='_blank';a.rel='noopener';a.textContent='Abrir el PDF';a.style.cssText='font-size:20px;font-weight:600;color:#007aff';pic.append(a)}
  $('vdel').textContent='Borrar';delete $('vdel').dataset.armed;
  $('viewer').classList.add('on');$('vclose').focus();
}
const closeViewer=()=>{$('viewer').classList.remove('on');cur=null};
$('vclose').addEventListener('click',closeViewer);
$('vdel').addEventListener('click',async e=>{
  const b=e.currentTarget;if(!cur||!db)return;
  if(!b.dataset.armed){b.dataset.armed='1';b.textContent='¿Seguro? Pulsa otra vez';return}
  try{await db.doc('tickets/'+cur.t._id).delete();closeViewer()}catch(err){b.textContent='No se ha podido borrar'}
});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(cur)closeViewer();else if(sheetId)closeSheet()});

// ---------- Clics ----------
document.addEventListener('click',async e=>{
  const t=e.target;
  const dn=t.closest('[data-done]');
  if(dn){const id=dn.dataset.done;if(done[id])delete done[id];else done[id]=1;store.set('italia-done',done);render();if(sheetId===id)openSheet(id);return}
  const it=t.closest('[data-item]');if(it){openSheet(it.dataset.item);return}
  const dy=t.closest('[data-day]');if(dy){sel=+dy.dataset.day;renderViaje();return}
  const th=t.closest('.th');if(th){showTicket(th.dataset.tid,+th.dataset.n);return}
  const ts=t.closest('[data-tshow]');if(ts){showTicket(ts.dataset.tshow,0);return}
  const sy=t.closest('[data-say]');if(sy){const [g,i]=sy.dataset.say.split('_');say(PHR[g][1][i][1],sy);return}
  const cp=t.closest('[data-copy]');if(cp){try{await navigator.clipboard.writeText(cp.dataset.copy);cp.textContent='Copiado'}catch(err){cp.textContent='No se pudo'}return}
  const cd=t.closest('[data-cdel]');if(cd&&db){if(!cd.dataset.armed){cd.dataset.armed=1;cd.textContent='¿Seguro?';return}try{await db.doc('contacts/'+cd.dataset.cdel).delete()}catch(err){cd.textContent='Error'}return}
  if(t.closest('#ics'))return saveIcs();
  if(t.closest('#copy'))return copyDay();
});
document.addEventListener('keydown',e=>{
  if(view!=='viaje'||!e.target.closest?.('.days'))return;
  const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!D[sel+d])return;
  sel+=d;renderViaje();$('d-'+sel)?.focus();
});
document.addEventListener('change',async e=>{
  const inp=e.target.closest('input[data-up]');if(!inp||!inp.files[0]||!assets||!db)return;
  const f=inp.files[0],id=inp.dataset.up,lab=inp.parentElement;
  lab.firstChild.textContent='Subiendo…';
  try{const r=await assets.upload(f);await db.collection('tickets').add({item:id,asset:r.id,name:f.name.slice(0,120),type:r.contentType||f.type,at:Date.now()})}
  catch(err){lab.firstChild.textContent='No se ha podido subir'}
});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='cform')return;e.preventDefault();if(!db)return;
  const n=$('cname').value.trim(),t=$('cphone').value.trim(),x=$('cnote').value.trim();if(!n||!t)return;
  const b=e.target.querySelector('button');b.disabled=true;
  try{await db.collection('contacts').add({n,t,x,at:Date.now()})}catch(err){b.textContent='No se ha podido guardar';b.disabled=false}
});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.closest('figure'))e.target.closest('figure').remove()},true);

// ---------- Calendario y copia ----------
const utc=(date,t,add=0)=>new Date(Date.parse(date+'T'+t+':00Z')-36e5+add*6e4).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
const icsTxt=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
function buildICS(){
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Viaje Italia//ES','CALSCALE:GREGORIAN','X-WR-CALNAME:Viaje Italia'];
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  D.forEach(x=>x.it.forEach((it,j)=>{
    const nx=x.it[j+1],dur=nx?Math.max(10,toMin(nx.t)-toMin(it.t)):30;
    L.push('BEGIN:VEVENT',`UID:italia-${x.d}-${j}@viaje`,`DTSTAMP:${stamp}`,`DTSTART:${utc(x.d,it.t)}`,`DTEND:${utc(x.d,it.t,dur)}`,`SUMMARY:${icsTxt(it.h)}`);
    const desc=[it.x,it.nx&&('Hasta el siguiente: '+it.nx)].filter(Boolean).join('\n');
    if(desc)L.push(`DESCRIPTION:${icsTxt(desc)}`);
    if(it.go)L.push(`LOCATION:${icsTxt(it.go[0])}`);
    if(it.a)L.push('BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${icsTxt((VERB[it.k]||'Toca')+': '+it.h+' a las '+it.t)}`,`TRIGGER:-PT${it.a}M`,'END:VALARM');
    L.push('END:VEVENT');
  }));
  L.push('END:VCALENDAR');return L.join('\r\n');
}
async function saveIcs(){
  const m=$('msg');
  if(!dl){m.textContent='Desde aquí no se puede descargar. Abre el archivo viaje-italia.ics del chat y pulsa «Añadir todo».';return}
  try{await dl.save({filename:'viaje-italia.ics',data:new Blob([buildICS()],{type:'text/calendar'})});m.textContent='Abre el archivo y pulsa «Añadir todo».'}
  catch(e){m.textContent='No se ha guardado. Usa el archivo viaje-italia.ics del chat.'}
}
async function copyDay(){
  const x=D[sel];const t=`${dayLabel(x)} · ${x.n}\n`+x.it.map(i=>`${i.t} ${i.h}${i.x?' — '+i.x:''}${i.nx?'\n   ↓ '+i.nx:''}`).join('\n');
  try{await navigator.clipboard.writeText(t);$('msg').textContent='Plan del día copiado.'}catch(e){$('msg').textContent='No se ha podido copiar.'}
}

// ---------- Arranque ----------
if(!TABS.some(t=>t[0]===view))view='hoy';
renderTabs();render();
let lastDate=romeNow().date;
setInterval(()=>{const d=romeNow().date;if(d!==lastDate){lastDate=d;sel=todayIdx()}if(view==='hoy')render()},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view==='hoy')render()});

(async()=>{
  const c=window.claude;if(!c?.use)return;
  try{dl=await c.use('downloads')}catch(e){}
  try{[assets,db,tts]=await Promise.all([c.use('assets'),c.use('db'),c.use('tts')])}catch(e){}
  render();if(sheetId)openSheet(sheetId);
  if(!db)return;
  const busy=()=>document.activeElement?.closest?.('#cform');
  db.collection('contacts').onSnapshot(snap=>{
    contacts=snap.docs.map(d=>{const v=d.data()||{};return {_id:d.id,n:String(v.n||''),t:String(v.t||''),x:String(v.x||''),at:+v.at||0}}).filter(c=>c.n&&c.t).sort((a,b)=>a.at-b.at);
    if(view==='ut'&&!busy())render();
  },()=>{});
  db.collection('tickets').onSnapshot(snap=>{
    const t={};
    snap.docs.forEach(d=>{const v=d.data();if(!v||typeof v.item!=='string'||typeof v.asset!=='string')return;(t[v.item]??=[]).push({_id:d.id,url:'/_blob/'+encodeURIComponent(v.asset),name:String(v.name||'Billete'),type:String(v.type||''),at:+v.at||0})});
    Object.values(t).forEach(l=>l.sort((a,b)=>a.at-b.at));
    tickets=t;if(!(view==='ut'&&busy()))render();if(sheetId)openSheet(sheetId);
  },()=>{});
})();
}
