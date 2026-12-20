{
const D=window.TRIP, PL=window.PLACES||{}, ST=window.STATIONS||{}, PH=window.PHOTOS||{};
const TZ='Europe/Rome';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K={tren:'Tren',metro:'Metro',bus:'Bus',coche:'Coche',barco:'Ferry',pie:'A pie',visita:'Visita',comida:'Comida',casa:'Casa',fijo:'Hora fija'};
const VERB={tren:'Sale el tren',metro:'Metro',bus:'Bus',coche:'Salida en coche',barco:'Ferry',fijo:'Hora fija'};

// Hora actual en Italia
function romeNow(){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const h=+p.hour%24;
  return {date:`${p.year}-${p.month}-${p.day}`,min:h*60+ +p.minute,hm:String(h).padStart(2,'0')+':'+p.minute};
}
const toMin=t=>{const [h,m]=t.split(':');return h*60+ +m};
const abs=(date,min)=>Math.round((Date.parse(date+'T00:00:00Z')-Date.parse('2026-12-23T00:00:00Z'))/6e4)+min;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

let done=store.get('italia-done',{});
let open=store.get('italia-open',{});
let sel=0;
let tickets={};            // id del paso -> [{_id,asset,url,name,type}]
let db=null, assets=null;  // capacidades de Claude (si están disponibles)

function fmtDur(m){
  if(m<60)return m+' min';
  if(m<24*60){const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'')}
  const d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d+(d>1?' días':' día')+(h?' y '+h+' h':'');
}
function pickDefault(){
  const n=romeNow(),i=D.findIndex(x=>x.d===n.date);
  return i>=0?i:(n.date<D[0].d?0:D.length-1);
}

function renderTabs(){
  const today=romeNow().date;
  $('days').innerHTML=D.map((x,i)=>`<button role="tab" id="tab-${i}" aria-selected="${i===sel}" class="${x.d===today?'today':''}" data-i="${i}"><small>${x.w}</small><b>${+x.d.slice(8)}</b><small>${esc(x.n)}</small></button>`).join('');
}

function photo(key){
  const p=PH[key];if(!p)return '';
  return `<figure><img src="${esc(p.f)}" alt="${esc((PL[key]||ST[key]||{}).n)}" loading="lazy"><figcaption>Foto: ${esc(p.a)} · ${esc(p.l)} · Wikimedia Commons</figcaption></figure>`;
}
function placeCard(k){
  const p=PL[k];if(!p)return '';
  return `<div class="card">${photo(k)}<h4>${esc(p.n)}</h4><p>${esc(p.i)}</p>${p.kid?`<div class="kid"><b>Para los niños:</b> ${esc(p.kid)}</div>`:''}${p.tip?`<p class="tip">${esc(p.tip)}</p>`:''}</div>`;
}
function stationCard(k){
  const s=ST[k];if(!s)return '';
  return `<div class="card">${photo(k)}<h4>${esc(s.n)}</h4><ol>${s.st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`;
}
function tixHtml(id){
  const l=tickets[id]||[];
  return l.map((t,n)=>`<button class="th" data-tid="${esc(id)}" data-n="${n}" aria-label="Ver ${esc(t.name)}">${/^image\//.test(t.type)?`<img src="${esc(t.url)}" alt="">`:'PDF'}</button>`).join('');
}

function renderDay(){
  const x=D[sel];
  $('day').innerHTML=`<div class="dayhead"><h2>${x.w} ${+x.d.slice(8)} · ${esc(x.n)}</h2><p class="goal">${esc(x.goal)}</p></div>
  <ul class="fix">${x.fix.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
  <ol id="tl">${x.it.map((it,j)=>{
    const id=x.d+'_'+j, isDone=!!done[id], isOpen=!!open[id];
    const tc=it.tag?(/Reserv/.test(it.tag)?'res':/Pend/.test(it.tag)?'pend':''):'';
    const go=it.go?`<a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(it.go[0])}&travelmode=${it.go[1]}" target="_blank" rel="noopener">Cómo llegar</a>`:'';
    const cards=(it.p||[]).map(placeCard).join('')+(it.s||[]).map(stationCard).join('');
    const info=cards?`<button class="tog" data-open="${id}" aria-expanded="${isOpen}">${it.s&&!it.p?'Cómo orientarse':'Ficha'}</button>`:'';
    const nt=(tickets[id]||[]).length;
    const up=(it.tk&&assets)?`<label>${nt?'Otro billete':'Añadir billete'}<input type="file" accept="image/*,application/pdf" data-up="${id}"></label>`:'';
    return `<li class="it k-${it.k}${isDone?' done':''}" id="it-${j}">
      <time>${it.t}</time><span class="dot"></span>
      <div class="box"><div class="ttl"><h3>${esc(it.h)}</h3>${it.tag?`<span class="tag ${tc}">${esc(it.tag)}</span>`:`<span class="tag">${K[it.k]}</span>`}</div>
      ${it.x?`<div class="note">${esc(it.x)}</div>`:''}
      ${it.a?`<div class="note">Aviso ${it.a} min antes</div>`:''}
      ${nt?`<div class="tix">${tixHtml(id)}</div>`:''}
      <div class="acts">${go}${info}${up}<button class="chk" data-id="${id}" aria-pressed="${isDone}">${isDone?'Hecho':'Marcar hecho'}</button></div>
      ${cards&&isOpen?cards:''}</div></li>
      ${it.nx&&j<x.it.length-1?`<li class="link">${esc(it.nx)}</li>`:''}`}).join('')}</ol>
  <div class="extras">${(x.more||[]).map(([t,l])=>`<details><summary>${esc(t)}</summary><ul>${l.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>`).join('')}</div>`;
  markCurrent();
}

function markCurrent(){
  const x=D[sel],n=romeNow();
  document.querySelectorAll('.it.cur').forEach(e=>e.classList.remove('cur'));
  if(x.d!==n.date)return;
  let c=-1;x.it.forEach((it,j)=>{if(toMin(it.t)<=n.min)c=j});
  if(c>=0)$('it-'+c)?.classList.add('cur');
}

function renderNow(){
  const n=romeNow(),nowA=abs(n.date,n.min);
  $('clock').textContent='Italia '+n.hm;
  const all=[];D.forEach(x=>x.it.forEach((it,j)=>all.push({x,it,j,A:abs(x.d,toMin(it.t))})));
  const box=$('now');box.classList.remove('go');
  if(nowA<-60){
    box.innerHTML=`<div class="lbl">Sale el ferry de ida en</div><div class="cd">${fmtDur(-60-nowA)}</div><div class="what">Ferry de ida: Barcelona, martes 22 a las 23:00</div><div class="sub">Llegada a Civitavecchia el 23 a las 20:00</div>`;
    return;
  }
  const next=all.find(e=>e.A>nowA);
  if(!next){box.innerHTML=`<div class="lbl">Fin del viaje</div><div class="cd">Buen regreso</div><div class="what">Llegada a Barcelona el 29 a las 19:00</div>`;return}
  const nextA=all.find(e=>e.A>nowA&&e.it.a);
  if(nextA&&nextA.A-nowA<=nextA.it.a){
    box.classList.add('go');
    box.innerHTML=`<div class="lbl">Toca ponerse en marcha</div><div class="cd">${nextA.it.t} · en ${fmtDur(nextA.A-nowA)}</div><div class="what">${esc(nextA.it.h)}</div>${nextA.it.x?`<div class="sub">${esc(nextA.it.x)}</div>`:''}`;
    return;
  }
  const same=next.x.d===n.date;
  box.innerHTML=`<div class="lbl">${same?'Siguiente':'Próximo: '+next.x.w+' '+(+next.x.d.slice(8))}</div><div class="cd">${next.it.t} · en ${fmtDur(next.A-nowA)}</div><div class="what">${esc(next.it.h)}</div>${nextA&&nextA!==next?`<div class="sub">Próxima salida: ${esc(nextA.it.h)} a las ${nextA.it.t}${nextA.x.d!==n.date?' ('+nextA.x.w+' '+(+nextA.x.d.slice(8))+')':''}</div>`:''}`;
}

function select(i,scroll){
  sel=i;store.set('italia-sel',{i,on:romeNow().date});
  renderTabs();renderDay();
  if(scroll)$('tab-'+i)?.scrollIntoView({inline:'center',block:'nearest'});
}

// Lista de todos los billetes guardados
function itemById(id){const [d,j]=id.split('_');const x=D.find(y=>y.d===d);return x&&{x,it:x.it[+j]}}
function renderTixList(){
  const ids=Object.keys(tickets).filter(id=>tickets[id].length&&itemById(id)).sort();
  $('tixlist').innerHTML=ids.length?ids.map(id=>{const {x,it}=itemById(id);return `<li><b>${x.w} ${+x.d.slice(8)} · ${it.t}</b> ${esc(it.h)}<div class="tix">${tixHtml(id)}</div></li>`}).join(''):'';
}

// Visor de billetes a pantalla completa
let cur=null;
function showTicket(id,n){
  const t=(tickets[id]||[])[n];if(!t)return;
  cur={id,n,t};
  $('vname').textContent=t.name||'Billete';
  $('vopen').href=t.url;
  const pic=$('vpic');pic.textContent='';
  if(/^image\//.test(t.type)){const im=document.createElement('img');im.src=t.url;im.alt=t.name||'Billete';pic.append(im)}
  else{const a=document.createElement('a');a.href=t.url;a.target='_blank';a.rel='noopener';a.textContent='Abrir el PDF';a.style.cssText='font-size:20px;font-weight:600;color:#1f6fc4';pic.append(a)}
  $('vdel').textContent='Borrar';$('vdel').dataset.armed='';
  $('viewer').classList.add('on');$('vclose').focus();
}
function closeViewer(){$('viewer').classList.remove('on');cur=null}
$('vclose').addEventListener('click',closeViewer);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)closeViewer()});
$('vdel').addEventListener('click',async e=>{
  const b=e.currentTarget;if(!cur||!db)return;
  if(!b.dataset.armed){b.dataset.armed='1';b.textContent='¿Seguro? Pulsa otra vez';return}
  try{await db.doc('tickets/'+cur.t._id).delete();closeViewer()}catch(err){b.textContent='No se ha podido borrar'}
});

// Eventos
$('days').addEventListener('click',e=>{const b=e.target.closest('button');if(b)select(+b.dataset.i)});
$('days').addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&sel<D.length-1){select(sel+1,1);$('tab-'+sel).focus()}if(e.key==='ArrowLeft'&&sel>0){select(sel-1,1);$('tab-'+sel).focus()}});
document.addEventListener('click',e=>{
  const c=e.target.closest('.chk');
  if(c){const id=c.dataset.id;if(done[id])delete done[id];else done[id]=1;store.set('italia-done',done);renderDay();return}
  const o=e.target.closest('.tog');
  if(o){const id=o.dataset.open;if(open[id])delete open[id];else open[id]=1;store.set('italia-open',open);renderDay();return}
  const th=e.target.closest('.th');
  if(th){showTicket(th.dataset.tid,+th.dataset.n)}
});
document.addEventListener('change',async e=>{
  const inp=e.target.closest('input[data-up]');if(!inp||!inp.files[0])return;
  const f=inp.files[0],id=inp.dataset.up,lab=inp.parentElement;
  if(!assets||!db){$('msg').textContent='Para guardar billetes abre la app desde Claude con tu cuenta.';return}
  lab.firstChild.textContent='Subiendo…';
  try{
    const r=await assets.upload(f);
    await db.collection('tickets').add({item:id,asset:r.id,name:f.name.slice(0,120),type:r.contentType||f.type,at:Date.now()});
  }catch(err){lab.firstChild.textContent='No se ha podido subir';console.error(err)}
});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.closest('figure'))e.target.closest('figure').remove()},true);

// Calendario .ics con avisos (Italia en diciembre = UTC+1)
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
let dl=null;
$('ics').addEventListener('click',async()=>{
  const m=$('msg');
  if(!dl){m.textContent='Desde aquí no se puede descargar. Abre el archivo viaje-italia.ics que te mandé en el chat y pulsa «Añadir todo».';return}
  try{await dl.save({filename:'viaje-italia.ics',data:new Blob([buildICS()],{type:'text/calendar'})});m.textContent='Abre el archivo y pulsa «Añadir todo» para guardar los avisos en el Calendario.'}
  catch(e){m.textContent='No se ha guardado. Puedes usar el archivo viaje-italia.ics del chat.'}
});
$('copy').addEventListener('click',async()=>{
  const x=D[sel];const t=`${x.w} ${+x.d.slice(8)} · ${x.n}\n`+x.it.map(i=>`${i.t} ${i.h}${i.x?' — '+i.x:''}${i.nx?'\n   ↓ '+i.nx:''}`).join('\n');
  try{await navigator.clipboard.writeText(t);$('msg').textContent='Plan del día copiado.'}catch(e){$('msg').textContent='No se ha podido copiar.'}
});

// Arranque
let start=pickDefault();
const s=store.get('italia-sel',null);if(s&&s.on===romeNow().date&&D[s.i])start=s.i;
select(start,1);renderNow();renderTixList();
let lastDate=romeNow().date;
setInterval(()=>{const d=romeNow().date;if(d!==lastDate){lastDate=d;select(pickDefault(),1)}renderNow();markCurrent()},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){renderNow();markCurrent()}});

// Capacidades de Claude: descargas, subida de billetes y base de datos
(async()=>{
  const c=window.claude;if(!c?.use)return;
  try{dl=await c.use('downloads')}catch(e){}
  try{[assets,db]=await Promise.all([c.use('assets'),c.use('db')])}catch(e){}
  if(!db){$('tixhelp').textContent='Para guardar billetes abre la app desde Claude con tu cuenta.';return}
  if(!assets)$('tixhelp').textContent='Puedes ver los billetes guardados; para añadir otros hace falta ser editor de la app.';
  renderDay();
  db.collection('tickets').onSnapshot(snap=>{
    const t={};
    snap.docs.forEach(d=>{const v=d.data();if(!v||typeof v.item!=='string'||typeof v.asset!=='string')return;(t[v.item]??=[]).push({_id:d.id,asset:v.asset,url:'/_blob/'+encodeURIComponent(v.asset),name:String(v.name||'Billete'),type:String(v.type||''),at:+v.at||0})});
    Object.values(t).forEach(l=>l.sort((a,b)=>a.at-b.at));
    tickets=t;renderDay();renderTixList();
  },err=>{$('tixhelp').textContent='No se pueden cargar los billetes ahora mismo.'});
})();
}
