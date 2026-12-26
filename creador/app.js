{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {uid,range,addDays}=IA;
const K={tren:'Tren',metro:'Metro',bus:'Bus',coche:'Coche',barco:'Barco',avion:'Avión',pie:'A pie',visita:'Visita',comida:'Comida',casa:'Alojamiento',fijo:'Hora fija'};
const VERB={tren:'Sale el tren',avion:'Vuelo',metro:'Metro',bus:'Bus',coche:'Salida en coche',barco:'Barco',fijo:'Hora fija'};
const P={
tren:'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 20l-2 2M15 20l2 2"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
metro:'<path d="M5 19V6l7 8 7-8v13"/>',
bus:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 21v-3M16 21v-3"/>',
coche:'<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/>',
barco:'<path d="M3 15h18l-3 5H6zM7 15V8h10v7M12 8V3"/>',
avion:'<path d="M12 2c1.2 0 1.6 1.4 1.6 3v4.5l7 4.3v2l-7-2.2V18l2.2 1.8V21L12 20l-3.8 1v-1.2l2.2-1.8v-4.4l-7 2.2v-2l7-4.3V5c0-1.6.4-3 1.6-3z"/>',
pie:'<circle cx="13" cy="4" r="2"/><path d="M11 21l2-6-3-3 1-4 4 3 3 1M10 12l-3 3"/>',
visita:'<path d="M3 21h18M5 21V10M9.5 21V10M14.500 21V10M19 21V10M3 10l9-6 9 6z"/>',
comida:'<path d="M7 3v8a2 2 0 002 2v8M11 3v8M7 7h4M17 3c-2 2-2 6 0 8v10"/>',
casa:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
fijo:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
tick:'<path d="M3 9V6a1 1 0 011-1h16a1 1 0 011 1v3a3 3 0 000 6v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3a3 3 0 000-6zM14 5v14"/>',
foto:'<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="M8 6l1.500-3h5L16 6"/>',
mas:'<path d="M4 7h16M4 12h16M4 17h16"/>',
phone:'<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>',
down:'<path d="M12 4v16M6 14l6 6 6-6"/>',ok:'<path d="M5 12l5 5 9-10"/>',
spk:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.500a4.500 4.500 0 010 7M18.500 6a8 8 0 010 12"/>',
map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'};
const ic=(k,sw=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

// ---------- Paisajes de cabecera ----------
const TH={
atardecer:{n:'Atardecer',s:['#2a1b4a','#d6336c','#ffb347'],sun:'#ffe0a3',l:['#a8406f','#6d2a5c','#36183f'],f:'hills'},
mar:{n:'Mar',s:['#0a5c8f','#2fa7c4','#ffd9a0'],sun:'#fff3cf',l:['#1d86a8','#11658a','#0a4263'],f:'sea'},
ciudad:{n:'Ciudad',s:['#16204a','#6a4c93','#ff9e7a'],sun:'#ffe3c2',l:['#6b4f86','#3f3466','#1b1b3a'],f:'city'},
montana:{n:'Montaña',s:['#1f5f8b','#7fb7d1','#f6dfb9'],sun:'#fff6da',l:['#5e8fa3','#33695f','#173f35'],f:'peaks'},
desierto:{n:'Desierto',s:['#7a2f2a','#e5733c','#ffd58a'],sun:'#fff0c2',l:['#cf6a35','#a3452a','#64251d'],f:'dunes'},
nieve:{n:'Nieve',s:['#22335f','#6d8fc4','#f3c9d2'],sun:'#fff',l:['#9fb6d9','#c9d8ec','#6c86b4'],f:'peaks'}};
const LAND={
hills:['M0 170Q70 120 150 155T300 140T400 150V240H0Z','M0 195Q90 150 190 185T400 170V240H0Z','M0 222Q120 180 230 212T400 200V240H0Z'],
sea:['M0 160L60 160Q95 118 140 142Q170 128 205 160L400 160V240H0Z','M0 178Q50 170 100 178T200 178T300 178T400 178V240H0Z','M0 206Q50 196 100 206T200 206T300 206T400 206V240H0Z'],
city:['M0 170H30V130H60V160H90V110H104V96H112V110H126V165H160V140H200V170H230V120H262V160H300V135H330V165H360V125H400V240H0Z','M0 195H24V165H64V190H100V150H140V185H180V172Q205 135 230 172V190H270V158H310V188H350V170H400V240H0Z','M0 215H50V198H110V214H170V200H240V216H300V196H350V212H400V240H0Z'],
peaks:['M0 175L50 120L85 150L140 80L195 150L235 115L300 165L345 125L400 170V240H0Z','M0 205L70 150L125 195L190 140L260 200L320 160L400 205V240H0Z','M0 225L60 205L130 222L210 200L300 224L400 206V240H0Z'],
dunes:['M0 175Q90 125 180 165Q270 130 400 170V240H0Z','M0 200Q120 145 215 190Q300 160 400 195V240H0Z','M0 226Q90 190 200 216Q300 186 400 214V240H0Z']};
let sc=0;
function scene(k){const t=TH[k]||TH.atardecer,g='sc'+(++sc),L=LAND[t.f];
  return `<svg class="bgp" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.s[0]}"/><stop offset=".5" stop-color="${t.s[1]}"/><stop offset=".78" stop-color="${t.s[2]}"/></linearGradient></defs><rect width="400" height="240" fill="url(#${g})"/><circle cx="268" cy="118" r="36" fill="${t.sun}" opacity=".25"/><circle cx="268" cy="118" r="22" fill="${t.sun}"/>${L.map((d,i)=>`<path d="${d}" fill="${t.l[i]}"/>`).join('')}</svg>`}

// ---------- Utilidades ----------
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const pad=n=>String(n).padStart(2,'0');
const toMin=t=>{const [h,m]=t.split(':');return h*60+ +m};
const dfmt=(d,o)=>{try{return new Intl.DateTimeFormat('es',{timeZone:'UTC',...o}).format(new Date(d+'T00:00:00Z'))}catch(e){return d}};
const wk=d=>{const w=dfmt(d,{weekday:'short'});return w[0].toUpperCase()+w.slice(1,3)};
const dayLabel=d=>wk(d)+' '+ +d.slice(8);
const spanLabel=(a,b)=>a.slice(0,7)===b.slice(0,7)?`${+a.slice(8)}–${+b.slice(8)} ${dfmt(b,{month:'short'})} ${b.slice(0,4)}`:`${+a.slice(8)} ${dfmt(a,{month:'short'})} – ${+b.slice(8)} ${dfmt(b,{month:'short'})} ${b.slice(0,4)}`;
function nowIn(tz){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));const h=+p.hour%24;return {date:`${p.year}-${p.month}-${p.day}`,min:h*60+ +p.minute,hm:pad(h)+':'+p.minute}}
const localToday=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const abs=(d,m)=>Date.parse(d+'T00:00:00Z')/6e4+m;
const fmtDur=m=>{if(m<60)return m+' min';if(m<1440){const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'')}const d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d+(d>1?' días':' día')+(h?' y '+h+' h':'')};
const blob=id=>'/_blob/'+encodeURIComponent(id);
const telHref=t=>'tel:'+String(t).replace(/[^\d+]/g,'');
const clone=o=>JSON.parse(JSON.stringify(o));
let toastT;
function toast(msg,label,fn){$('tmsg').textContent=msg;const b=$('tact');b.hidden=!label;b.textContent=label||'';b.onclick=()=>{$('toast').classList.remove('on');fn&&fn()};$('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),label?9000:4000)}
// Borrados: el primer toque arma el botón y el segundo borra.
function armed(b){if(b.dataset.armed)return true;b.dataset.armed='1';const t=b.textContent;b.textContent='¿Seguro? Toca otra vez';setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t}},4000);return false}
const AIERR={not_granted:'No has dado permiso a la app para usar Claude. Recarga la página y acéptalo para generar el viaje.',sampling_disabled:'Tu cuenta no puede usar Claude desde aquí.',rate_limited:'Has llegado al límite de uso de Claude por ahora. Lo hecho está guardado: continúa más tarde.',session_expired:'Tu sesión ha caducado. Entra otra vez en Claude.',refused:'Claude no ha querido responder a esta petición. Cambia el texto y prueba otra vez.',invalid_json:'La respuesta ha llegado incompleta. Vuelve a intentarlo.',web_search_unavailable:'Aquí no se puede buscar en la web. Desactiva esa opción en los datos del viaje.',cancelled:'Parado. Lo que ya estaba hecho se ha guardado.'};
const aiMsg=e=>AIERR[e&&e.code]||'Se ha cortado la conexión con Claude. Lo hecho está guardado: puedes continuar.';

// ---------- Estado ----------
let db=null,assets=null,sample=null,tts=null,dl=null,canWeb=false,capsReady=false,dbErr='';
let trips=null,page='lib',cur=null,tab='hoy',sel=0,extraTab='';
let days={},media=[],extra={},contacts=[],loaded=false,subs=[];
let sheet=null,viewing=null;
const gens={}; // generación en marcha por viaje
const trip=()=>(trips||[]).find(t=>t.id===cur);
const T0={outline:[],tz:'Europe/Madrid',theme:'atardecer'};

// Una escritura cada vez por documento.
const q={};
const write=(path,fn)=>{const p=(q[path]||Promise.resolve()).catch(()=>{}).then(()=>fn(db.doc(path)));q[path]=p;return p};
const setDoc=(path,data)=>write(path,r=>r.set(clone(data)));
const merge=(path,data)=>write(path,async r=>{const s=await r.get();return s.exists?r.update(clone(data)):r.set(clone(data))});
const saveFail=e=>toast(e&&e.code==='quota_exceeded'?'No queda espacio: borra algún viaje o fotos.':'No se ha podido guardar. Comprueba la conexión.');

// ---------- Formulario ----------
const LIKES=['Historia','Museos y arte','Naturaleza','Playa','Gastronomía','Pueblos','Compras','Fotografía','Deporte y aventura','Vida nocturna','Parques temáticos','Mercados','Miradores','Rutas en coche'];
const FOOD=['Cocina local','Barato y rápido','Algún sitio especial','Vegetariano','Vegano','Sin gluten','Sin lactosa','Halal','Cocinar en el alojamiento'];
const WAYS=['Avión','Tren','Coche','Ferry','Autobús'],MOVE=['Transporte público','A pie','Coche propio','Coche de alquiler','Taxi','Bici'];
const newDraft=()=>({dest:'',title:'',start:'',end:'',from:'',adults:2,kids:[],needs:'',inMode:'',inPlace:'',inTime:'',outMode:'',outPlace:'',outTime:'',move:[],stays:[{addr:'',zone:'',from:'',to:'',times:''}],pace:'Equilibrado',budget:'Medio',wake:'09:00',back:'21:00',likes:[],food:[],fixed:[],must:'',avoid:'',notes:'',theme:'',cover:'',web:true});
let F={...newDraft(),...store.get('viajes-borrador',{})},step=store.get('viajes-paso',0),editing=null,ferr='';
const STEPS=['Destino y fechas','Quién viaja','Transporte y alojamiento','Gustos y ritmo','Reservas e imprescindibles','Repasar y crear'];
const saveDraft=()=>{if(!editing){store.set('viajes-borrador',F);store.set('viajes-paso',step)}};
const inp=(p,l,o={})=>{const v=p.split('.').reduce((a,k)=>a?.[k],F);const id='f-'+p.replace(/\./g,'-');
  return `<label class="fld" for="${id}"><span>${l}</span>${o.area?`<textarea id="${id}" data-f="${p}" maxlength="1500" placeholder="${esc(o.ph||'')}">${esc(v)}</textarea>`:`<input id="${id}" data-f="${p}" type="${o.type||'text'}" maxlength="${o.max||200}" value="${esc(v)}" placeholder="${esc(o.ph||'')}"${o.min?` min="${esc(o.min)}"`:''}${o.to?` max="${esc(o.to)}"`:''}>`}${o.hint?`<small class="hint">${o.hint}</small>`:''}</label>`};
const chips=(p,l,opts,multi)=>`<div class="fld"><span id="l-${p}">${l}</span><div class="ch" role="group" aria-labelledby="l-${p}">${opts.map(o=>`<button type="button" data-chip="${p}" data-val="${esc(o)}" data-multi="${multi?1:''}" aria-pressed="${multi?F[p].includes(o):F[p]===o}">${esc(o)}</button>`).join('')}</div></div>`;
const STEPHTML=[
()=>`${inp('dest','¿Adónde vais?',{ph:'Nápoles y la Costa Amalfitana',hint:'Una ciudad, varias o una ruta entera.'})}
  <div class="two">${inp('start','Primer día',{type:'date'})}${inp('end','Último día',{type:'date',min:F.start})}</div>
  ${inp('from','Salís desde',{ph:'Barcelona'})}${inp('title','Nombre del viaje (opcional)',{ph:'Semana Santa en Nápoles',max:80})}`,
()=>`<div class="count"><span class="lg">Adultos</span><div><button type="button" data-n="-1" aria-label="Quitar adulto">−</button><output>${F.adults}</output><button type="button" data-n="1" aria-label="Añadir adulto">+</button></div></div>
  <div class="count"><span class="lg">Niños</span><div><button type="button" data-kid="-1" aria-label="Quitar niño">−</button><output>${F.kids.length}</output><button type="button" data-kid="1" aria-label="Añadir niño">+</button></div></div>
  ${F.kids.length?`<div class="two">${F.kids.map((k,i)=>inp('kids.'+i,'Edad del niño '+(i+1),{type:'number',max:2})).join('')}</div>`:''}
  ${inp('needs','Algo que debamos tener en cuenta',{area:1,ph:'Carrito de bebé, una persona mayor que anda poco, alergia a los frutos secos…'})}`,
()=>`${chips('inMode','¿Cómo llegáis?',WAYS)}<div class="two">${inp('inPlace','Lugar de llegada',{ph:'Aeropuerto de Nápoles'})}${inp('inTime','Hora de llegada',{type:'time'})}</div>
  ${chips('outMode','¿Cómo volvéis?',WAYS)}<div class="two">${inp('outPlace','Lugar de salida',{ph:'Aeropuerto de Nápoles'})}${inp('outTime','Hora de salida',{type:'time'})}</div>
  ${chips('move','Allí os movéis en',MOVE,1)}
  <div class="fld"><span>Alojamiento</span><p class="hint">Si aún no lo tenéis, déjalo vacío y el plan os dirá la mejor zona. La dirección solo se usa para abrir el mapa; a Claude se le pasa la zona.</p></div>
  ${F.stays.map((s,i)=>`<div class="box">${inp(`stays.${i}.addr`,'Nombre o dirección',{ph:'Via Toledo 100, Nápoles'})}${inp(`stays.${i}.zone`,'Zona o barrio',{ph:'Centro histórico de Nápoles'})}<div class="two">${inp(`stays.${i}.from`,'Entrada',{type:'date',min:F.start,to:F.end})}${inp(`stays.${i}.to`,'Salida',{type:'date',min:F.start,to:F.end})}</div>${inp(`stays.${i}.times`,'Horario de entrada y salida',{ph:'Entrada desde las 15:00, salida antes de las 10:00'})}${F.stays.length>1?`<button type="button" class="rm" data-rm="stays.${i}">Quitar alojamiento</button>`:''}</div>`).join('')}
  <button type="button" class="btn blue" data-add="stays">Añadir otro alojamiento</button>`,
()=>`${chips('pace','Ritmo',['Tranquilo','Equilibrado','Intenso'])}${chips('budget','Presupuesto',['Económico','Medio','Alto'])}
  <div class="two">${inp('wake','Empezar el día',{type:'time'})}${inp('back','Volver sobre las',{type:'time'})}</div>
  ${chips('likes','¿Qué os gusta?',LIKES,1)}${chips('food','Comidas',FOOD,1)}`,
()=>`<div class="fld"><span>Reservas que ya tenéis</span><p class="hint">Entradas, trenes o restaurantes con hora. El plan se construye alrededor. No pongas códigos de reserva: después podrás guardar los billetes en la app.</p></div>
  ${F.fixed.map((s,i)=>`<div class="box">${inp(`fixed.${i}.what`,'Qué es',{ph:'Entradas a Pompeya'})}<div class="two">${inp(`fixed.${i}.d`,'Día',{type:'date',min:F.start,to:F.end})}${inp(`fixed.${i}.t`,'Hora',{type:'time'})}</div>${inp(`fixed.${i}.where`,'Dónde',{ph:'Porta Marina, Pompeya'})}<button type="button" class="rm" data-rm="fixed.${i}">Quitar reserva</button></div>`).join('')}
  <button type="button" class="btn blue" data-add="fixed">Añadir reserva</button>
  ${inp('must','No nos lo queremos perder',{area:1,ph:'Pompeya, un paseo en barco, la mejor pizza'})}${inp('avoid','Mejor evitar',{area:1,ph:'Museos largos, madrugar dos días seguidos'})}${inp('notes','Algo más',{area:1,ph:'Es nuestro aniversario el día 12'})}`,
()=>`<dl class="sum box">${[['Destino',F.dest],['Fechas',F.start&&F.end?`${spanLabel(F.start,F.end)}, ${range(F.start,F.end).length} días`:''],['Viajan',`${F.adults} adultos${F.kids.length?` y ${F.kids.length} niños${F.kids.some(k=>k!=='')?' ('+F.kids.filter(k=>k!=='').join(', ')+' años)':''}`:''}`],['Llegada',[F.inMode,F.inPlace,F.inTime].filter(Boolean).join(', ')],['Vuelta',[F.outMode,F.outPlace,F.outTime].filter(Boolean).join(', ')],['Alojamiento',F.stays.map(s=>s.addr||s.zone).filter(Boolean).join(' · ')],['Estilo',`${F.pace}, presupuesto ${F.budget.toLowerCase()}`],['Gustos',F.likes.join(', ')],['Reservas',F.fixed.filter(x=>x.what).map(x=>x.what).join(' · ')]].map(([a,b])=>`<dt>${a}</dt><dd>${esc(b||'Sin indicar')}</dd>`).join('')}</dl>
  <div class="fld"><span>Portada</span><div class="themes"><button type="button" data-theme="" aria-pressed="${!F.theme}" style="color:var(--ink)">Según el destino</button>${Object.entries(TH).map(([k,t])=>`<button type="button" data-theme="${k}" aria-pressed="${F.theme===k}">${scene(k)}<span>${t.n}</span></button>`).join('')}</div>
  ${assets?`<label class="add" style="margin-top:4px">${F.cover?'Cambiar la foto de portada':'Subir una foto de portada'}<input type="file" id="f-cover" accept="image/*"></label>${F.cover?`<div class="dcover"><img src="${esc(blob(F.cover))}" alt="Portada elegida"></div>`:''}`:''}</div>
  ${sample&&canWeb?`<label class="sw"><input type="checkbox" id="f-web" data-check="web" ${F.web?'checked':''}><span><b>Comprobar horarios en la web</b><small class="hint">Más fiable, pero tarda más y gasta más de tu uso de Claude.</small></span></label>`:''}`];
function checkStep(n){
  if(n===0){if(!F.dest.trim())return 'Escribe adónde vais.';if(!F.start||!F.end)return 'Pon el primer y el último día.';if(F.end<F.start)return 'El último día es anterior al primero.';if(range(F.start,F.end).length>21)return 'El máximo son 21 días por viaje. Para viajes más largos, crea dos.'}
  if(n===1){if(F.kids.some(k=>k!==''&&(+k<0||+k>17)))return 'Las edades de los niños van de 0 a 17.'}
  if(n===4){const b=F.fixed.find(x=>x.d&&(x.d<F.start||x.d>F.end));if(b)return `La reserva «${b.what||'sin nombre'}» está fuera de las fechas del viaje.`}
  return '';
}
function renderForm(){
  step=Math.min(Math.max(+step||0,0),5);
  const old=editing&&trip(),moved=old&&(old.start!==F.start||old.end!==F.end);
  const can=!!(sample&&db);
  $('view').className='wrap';
  $('view').innerHTML=`<div class="top"><h1 style="font-size:28px">${STEPS[step]}</h1><button class="back" id="fquit">${editing?'Cancelar':'Salir'}</button></div>
  <ol class="steps" aria-label="Paso ${step+1} de 6">${STEPS.map((s,i)=>`<li class="${i<=step?'on':''}"></li>`).join('')}</ol>
  <form id="wiz" class="fs" novalidate>${STEPHTML[step]()}${ferr?`<p class="err" role="alert">${esc(ferr)}</p>`:''}
  ${step<5?`<div class="nav">${step?'<button type="button" class="btn" id="fprev">Atrás</button>':''}<button class="btn p">Siguiente</button></div>`:editing?
    `${moved?'<p class="hint">Has cambiado las fechas: hay que rehacer el itinerario.</p>':`<button type="button" class="btn p" id="fsave">Guardar sin tocar el itinerario</button>`}
     <button type="button" class="btn" id="fredo" ${can?'':'disabled'}>Rehacer el itinerario entero</button><button type="button" class="btn" id="fprev">Atrás</button>`
    :`<button type="button" class="btn p" id="fgo" ${can?'':'disabled'} style="min-height:54px;font-size:17px">Crear el viaje</button>
     <div class="nav" style="margin-top:0"><button type="button" class="btn" id="fprev">Atrás</button><button type="button" class="btn" id="fempty" ${db?'':'disabled'}>Rellenarlo a mano</button></div>
     <p class="hint">${can?'Claude escribe el plan con tu cuenta. Puedes ir viendo cada día según llega.':capsReady?(db?'Aquí no se puede usar Claude para generar el plan, pero puedes rellenarlo a mano.':'Para crear viajes, abre esta app desde Claude con tu cuenta.'):'Conectando con Claude…'}</p>`}</form>`;
}
function openForm(ed){editing=ed?cur:null;ferr='';if(ed){F={...newDraft(),...clone(trip().form||{})};step=0}else{F={...newDraft(),...store.get('viajes-borrador',{})};step=store.get('viajes-paso',0)}page='form';render();scrollTo(0,0)}
const metaOf=f=>({dest:f.dest,start:f.start,end:f.end,cover:f.cover||'',form:clone(f)});
async function createTrip(manual){
  const id=uid(),f=clone(F);
  const base={...metaOf(f),title:f.title||f.dest,theme:f.theme||'atardecer',tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Madrid',mode:manual?'mano':'ia',outline:[],at:Date.now()};
  if(manual)base.outline=range(f.start,f.end).map((d,i)=>({d,n:'Día '+(i+1),goal:'',zone:'',places:[]}));
  try{
    await setDoc('trips/'+id,base);
    if(manual)for(const o of base.outline){const it=f.fixed.filter(b=>b.what&&b.d===o.d&&b.t).map(b=>({id:uid(),t:b.t,k:'fijo',h:b.what,tag:'Reservado',tk:1,a:30,...(b.where?{go:[b.where,'transit']}:{})})).sort((a,b)=>a.t<b.t?-1:1);await setDoc(`trips/${id}/days/${o.d}`,{d:o.d,n:o.n,goal:'',fix:[],it,more:[]})}
  }catch(e){return saveFail(e)}
  F=newDraft();step=0;saveDraft();
  if(!(trips||[]).some(t=>t.id===id))trips=[...(trips||[]),{id,...base}];
  openTrip(id,'viaje');sel=0;render();scrollTo(0,0);
  if(!manual)generate(id,f,{...base,outline:null},[],true);
}

// ---------- Generación ----------
async function generate(id,form,tr,missing,needExtras,replace){
  if(gens[id]?.on||!sample||!db)return;
  const g=gens[id]={on:true,msg:'Preparando el encargo',ctl:new AbortController(),err:''};
  const up=()=>{if(cur===id&&page==='trip')render()};
  up();
  const web=!!(form.web&&canWeb);
  try{
    await IA.build({sample,form,trip:tr,missing,needExtras,web,signal:g.ctl.signal,
      onStatus:m=>{g.msg=m;up()},
      onOutline:async o=>{
        if(replace){const old=await db.collection(`trips/${id}/days`).get();for(const d of old.docs)await write(`trips/${id}/days/${d.id}`,r=>r.delete())}
        await merge('trips/'+id,o)},
      onDays:d=>setDoc(`trips/${id}/days/${d.d}`,d),
      onExtras:x=>setDoc(`trips/${id}/extra/main`,x)});
    if(cur!==id)toast('El viaje «'+(form.title||form.dest)+'» ya está listo');
  }catch(e){g.err=aiMsg(e)}
  g.on=false;up();
}
const missingDays=t=>(t.outline||[]).filter(o=>!days[o.d]).map(o=>o.d);
function genHtml(t){
  const g=gens[t.id]||{},tot=range(t.start,t.end).length,have=Object.keys(days).filter(d=>d>=t.start&&d<=t.end).length,miss=!t.outline?.length||have<tot;
  const pend=miss||(t.mode==='ia'&&!extra.main);
  if(g.on)return `<div class="gen" role="status"><b>${esc(g.msg)}</b><progress max="${tot+1}" value="${t.outline?.length?have+.5:.3}"></progress><p class="hint">${have} de ${tot} días listos. Deja la app abierta; cada parte puede tardar unos minutos.</p><button class="btn" id="gstop" style="background:var(--card2)">Parar</button></div>`;
  if(!loaded||!pend)return '';
  return `<div class="gen">${g.err?`<p class="err">${esc(g.err)}</p>`:''}<b>${miss?`Faltan ${tot-have} de ${tot} días por preparar`:'Faltan las frases, la maleta y los contactos'}</b>${sample?'<button class="btn p" id="gcont">Continuar</button>':'<p class="hint">Para continuar, abre la app desde Claude con tu cuenta.</p>'}</div>`;
}

// ---------- Viaje: datos ----------
function closeTrip(){subs.forEach(u=>u());subs=[];cur=null;days={};media=[];extra={};contacts=[];loaded=false}
function openTrip(id,v){
  closeTrip();closeSheet();cur=id;page='trip';tab=v||'hoy';extraTab='';
  const t=trip()||T0,n=nowIn(t.tz||'Europe/Madrid').date;sel=t.start?Math.min(Math.max(range(t.start,t.end).indexOf(n),0),range(t.start,t.end).length-1):0;
  store.set('viajes-abierto',id);
  if(!db)return;
  const c=(name,fn)=>subs.push(db.collection(`trips/${id}/${name}`).onSnapshot(s=>{fn(s);soft()},()=>{dbErr='No se pueden leer los datos del viaje.';soft()}));
  c('days',s=>{days={};s.docs.forEach(d=>{const v=d.data();if(v&&Array.isArray(v.it))days[d.id]=v});if(!s.metadata?.fromCache)loaded=true});
  c('media',s=>{media=s.docs.map(d=>({...d.data(),_id:d.id})).filter(m=>typeof m.asset==='string').sort((a,b)=>(a.at||0)-(b.at||0))});
  c('extra',s=>{extra={};s.docs.forEach(d=>extra[d.id]=d.data())});
  c('contacts',s=>{contacts=s.docs.map(d=>({...d.data(),_id:d.id})).filter(c=>c.n&&c.t).sort((a,b)=>(a.at||0)-(b.at||0))});
}
// Redibuja sin pisar lo que se está escribiendo.
function soft(){if(page==='form')return;if(!document.activeElement?.closest?.('#view form'))render();if(sheet?.mode==='step')openStep(sheet.d,sheet.id)}
const dates=t=>range(t.start,t.end);
const dayOf=(t,d)=>days[d]||{d,n:t.outline?.find(o=>o.d===d)?.n||'Sin preparar',goal:t.outline?.find(o=>o.d===d)?.goal||'',fix:[],it:[],more:[],_none:1};
const find=(d,id)=>days[d]?.it.find(s=>s.id===id);
const isDone=id=>!!extra.done?.[id];
const mOf=(kind,d,id)=>media.filter(m=>m.kind===kind&&(d==null||m.d===d)&&(id===undefined||m.item===id));
const lodging=(t,d)=>{const l=(t.form?.stays||[]).filter(s=>s.addr||s.zone);const s=l.find(s=>(!s.from||s.from<=d)&&(!s.to||d<s.to))||l.filter(s=>!s.from||s.from<=d).pop()||l[0];return s?[s.addr,s.zone].filter(Boolean).join(', '):t.dest+' alojamiento'};
const place=(t,d,g)=>/ALOJAMIENTO/i.test(g[0])?lodging(t,d):g[0];
const maps=(t,d,g)=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place(t,d,g))}&travelmode=${encodeURIComponent(g[1]||'transit')}`;
const say2=s=>String(s||'').replace(/\b(el|al|del|vuestro|tu) ALOJAMIENTO\b/gi,'$1 alojamiento').replace(/^ALOJAMIENTO\b/,'Alojamiento').replace(/\bALOJAMIENTO\b/g,'el alojamiento');

// ---------- Pantallas ----------
const TABS=[['hoy','Hoy','sun'],['viaje','Itinerario','cal'],['fotos','Fotos','foto'],['tix','Billetes','tick'],['mas','Más','mas']];
function renderTabs(){document.querySelector('nav.tabs').hidden=page!=='trip';$('tabs').innerHTML=TABS.map(([k,l,i])=>`<button role="tab" aria-selected="${tab===k}" data-v="${k}">${ic(i,1.8)}${l}</button>`).join('')}
function render(){
  renderTabs();
  if(page==='form')return renderForm();
  if(page==='trip'){if(!trip()){if(trips){closeTrip();page='lib'}else return}else return ({hoy:rHoy,viaje:rViaje,fotos:rFotos,tix:rTix,mas:rMas})[tab](trip())}
  rLib();
}
const cover=t=>t.cover?`<img class="bgp" src="${esc(blob(t.cover))}" alt="">`:scene(t.theme);
function rLib(){
  $('view').className='wrap wide';
  const today=localToday(),l=[...(trips||[])].sort((a,b)=>(a.end<today)-(b.end<today)||(a.end<today?(a.start<b.start?1:-1):(a.start<b.start?-1:1)));
  const draft=store.get('viajes-borrador',{}).dest;
  const cta=draft?`Seguir con ${esc(draft)}`:'Crear un viaje';
  $('view').innerHTML=`<div class="top"><h1>Mis viajes</h1>${l.length?`<div class="r"><button class="btn p" data-new="1">${draft?'Seguir borrador':'Nuevo viaje'}</button></div>`:''}</div>
  ${dbErr?`<p class="err" role="alert">${esc(dbErr)}</p>`:''}
  ${l.length?`<div class="trips">${l.map(t=>{const n=dates(t).length,left=Math.round((Date.parse(t.start)-Date.parse(today))/864e5);return `<button class="tcard" data-trip="${esc(t.id)}">${cover(t)}<b>${esc(t.title)}</b><span>${esc(spanLabel(t.start,t.end))} · ${n} ${n>1?'días':'día'}${left>0?` · faltan ${left}`:t.end>=today?' · en marcha':''}</span></button>`}).join('')}</div>`
  :trips||capsReady?`<section class="poster">${scene('mar')}<h2>Cuéntanos el viaje y te lo organizamos</h2><p>Destino, fechas, quién va y qué os gusta. El plan sale hora a hora, con trayectos, comidas, entradas y sitio para vuestras fotos.</p><button class="btn p" data-new="1">${cta}</button></section>`:'<p class="goal">Cargando tus viajes…</p>'}
  ${capsReady&&!db?'<p class="note">Para guardar viajes, abre esta app desde Claude con tu cuenta.</p>':''}`;
}
const head=(t,h,r)=>`<button class="back" id="tolib">‹ Mis viajes</button><div class="top" style="padding-top:0"><h1>${h}</h1><small>${r}</small></div>`;
function rows(t,x){
  if(!x.it.length)return `<div class="info"><p>${x._none?(gens[t.id]?.on?'Este día se está preparando.':'Este día aún no está preparado.'):'Todavía no hay pasos en este día.'}</p></div>`;
  const n=nowIn(t.tz);let c=-1;if(x.d===n.date)x.it.forEach((s,j)=>{if(toMin(s.t)<=n.min)c=j});
  return `<ul class="list">${x.it.map((s,j)=>{const dn=isDone(s.id),nt=mOf('billete',x.d,s.id).length,ph=mOf('foto',x.d,s.id)[0];
    const b=nt?`<span class="badge t">${nt} billete${nt>1?'s':''}</span>`:s.tag?`<span class="badge">${esc(s.tag)}</span>`:'';const sub=say2(s.x);
    return `<li class="${dn?'done':''} ${j===c?'cur':''}"><div class="row"><button class="row hit" data-d="${x.d}" data-item="${esc(s.id)}"><span class="tm">${esc(s.t)}</span>${ph?`<img class="sthumb" src="${esc(blob(ph.asset))}" alt="">`:`<span class="ico k-${esc(s.k)}">${ic(s.k)}</span>`}<span class="rt"><b>${esc(say2(s.h))}</b>${sub?`<span>${esc(sub.length>70?sub.slice(0,68)+'…':sub)}</span>`:''}${b?`<span>${b}</span>`:''}</span></button><button class="chk" data-done="${esc(s.id)}" aria-pressed="${dn}" aria-label="Marcar hecho: ${esc(s.h)}">${dn?ic('ok',3):''}</button></div></li>${s.nx&&j<x.it.length-1?`<li class="gap">${ic('down')}${esc(say2(s.nx))}</li>`:''}`}).join('')}</ul>`;
}
function arc(x,n){
  const a=toMin(x.it[0].t),b=toMin(x.it[x.it.length-1].t),sp=Math.max(1,b-a),f=Math.min(1,Math.max(0,(n.min-a)/sp));
  const pt=v=>{const g=Math.PI*(1-(.18+.64*v));return [(150+130*Math.cos(g)).toFixed(1),(134-130*Math.sin(g)).toFixed(1)]},[sx,sy]=pt(f),[x0,y0]=pt(0),[x1,y1]=pt(1);
  return `<svg class="arc" viewBox="0 0 300 86" aria-hidden="true"><path d="M${x0} ${y0} A130 130 0 0 1 ${x1} ${y1}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-dasharray="3 5"/><circle cx="${sx}" cy="${sy}" r="11" fill="#ffd36b" opacity=".35"/><circle cx="${sx}" cy="${sy}" r="7" fill="#ffd36b"/></svg><div class="arcl"><span>${esc(x.it[0].t)}</span><span>${esc(x.it[x.it.length-1].t)}</span></div>`;
}
function rHoy(t){
  $('view').className='wrap';
  const n=nowIn(t.tz),A=abs(n.date,n.min),ds=dates(t),all=[];ds.forEach(d=>(days[d]?.it||[]).forEach(s=>all.push({d,s,A:abs(d,toMin(s.t))})));
  const inTrip=n.date>=t.start&&n.date<=t.end,d=inTrip?n.date:t.start,x=dayOf(t,d);
  let h;const next=all.find(e=>e.A>A),na=all.find(e=>e.A>A&&e.s.a);
  if(n.date>t.end||(!next&&all.length&&inTrip&&n.date===t.end))h=`<div class="lbl">Fin del viaje</div><div class="big">Buen regreso</div><div class="sub">${media.filter(m=>m.kind==='foto').length} fotos guardadas</div>`;
  else if(!inTrip){const first=all[0]?.A??abs(t.start,540);h=`<div class="lbl">Empieza en</div><div class="big">${fmtDur(Math.max(0,first-A))}</div><div class="what">${esc(t.title)}</div><div class="sub">${esc(spanLabel(t.start,t.end))}</div>`}
  else if(!next)h=`<div class="lbl">Hoy</div><div class="big">${esc(dayLabel(d))}</div><div class="what">${esc(x.n)}</div>`;
  else{const now=na&&na.A-A<=na.s.a,e=now?na:next;
    h=`<div class="lbl">${now?'Toca ponerse en marcha':e.d===n.date?'Siguiente':'Próximo: '+esc(dayLabel(e.d))}</div><div class="big">${esc(e.s.t)} <span style="font-size:22px;font-weight:700">en ${fmtDur(e.A-A)}</span></div><div class="what">${esc(say2(e.s.h))}</div>${e.s.x?`<div class="sub">${esc(say2(e.s.x))}</div>`:''}${x.it.length?arc(x,n):''}<div class="pills">${e.s.go?`<a class="pill" href="${esc(maps(t,e.d,e.s.go))}" target="_blank" rel="noopener">${ic('map')}Cómo llegar</a>`:''}<button class="pill" data-d="${e.d}" data-item="${esc(e.s.id)}">Detalles</button>${inTrip&&assets?`<label class="pill" style="position:relative">${ic('foto')}<span>Añadir fotos</span><input type="file" accept="image/*" multiple data-up="foto" data-d="${n.date}" data-item="" style="position:absolute;opacity:0;width:1px"></label>`:''}</div>`}
  $('view').innerHTML=`${head(t,'Hoy','Allí '+n.hm)}<section class="hero ${t.cover?'ph':'scene'}">${cover(t)}${h}</section>${genHtml(t)}
  <div class="sec">${inTrip?'Plan de hoy':'Primer día'} · ${esc(dayLabel(d))}, ${esc(x.n)}</div>${rows(t,x)}
  ${t.summary&&!inTrip?`<div class="sec">La idea del viaje</div><div class="info">${esc(t.summary)}</div>`:''}
  ${t.warn?.length?`<div class="sec">Por resolver antes de salir</div><div class="info"><ul style="margin:0;padding-left:18px">${t.warn.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`:''}`;
}
function rViaje(t){
  $('view').className='wrap';
  const ds=dates(t),n=nowIn(t.tz);sel=Math.min(sel,ds.length-1);const d=ds[sel],x=dayOf(t,d),g=gens[t.id]?.on,ph=mOf('foto',d);
  const lost=x._none?[]:(t.form?.fixed||[]).filter(b=>b.what&&b.d===d&&b.t&&!x.it.some(s=>s.t===b.t));
  const pos=document.querySelector('.days')?.scrollLeft;
  $('view').innerHTML=`${head(t,'Itinerario',esc(spanLabel(t.start,t.end)))}
  <div class="days" role="tablist" aria-label="Días">${ds.map((y,i)=>`<button role="tab" id="d-${i}" aria-selected="${i===sel}" class="${y===n.date?'today':''}" data-day="${i}"><small>${wk(y)}</small><b>${+y.slice(8)}</b></button>`).join('')}</div>
  ${genHtml(t)}<h2 class="dtitle">${esc(x.n)}</h2>${x.goal?`<p class="goal">${esc(say2(x.goal))}</p>`:''}
  ${x.fix?.length?`<div class="chips">${x.fix.map(f=>`<span>${esc(say2(f))}</span>`).join('')}</div>`:''}
  ${ph.length?`<div class="dcover"><img src="${esc(blob(ph[0].asset))}" alt="Foto del día"></div>`:''}
  ${lost.map(b=>`<p class="err">Revisa tu reserva «${esc(b.what)}» de las ${esc(b.t)}: no hay ningún paso a esa hora.</p>`).join('')}
  ${rows(t,x)}
  ${(x.more||[]).map(m=>`<details><summary>${esc(m.t)}</summary><ul>${m.l.map(s=>`<li>${esc(say2(s))}</li>`).join('')}</ul></details>`).join('')}
  ${x._none&&t.mode!=='mano'?'':`<div class="sh"><div class="btns"><button class="btn" data-edit="" data-d="${d}">Añadir paso</button>${upBtn('foto',d,'','Añadir fotos del día',1)}<button class="btn" id="dname">Cambiar título</button><button class="btn" id="copy">Copiar el plan</button></div></div>
  ${sample&&!x._none?`<div class="sec">Cambiar este día con Claude</div><form class="cf" id="redo"><label for="ask">¿Qué cambiarías?<textarea id="ask" required maxlength="800" placeholder="Va a llover, busca algo a cubierto por la tarde"></textarea></label><button class="btn p" ${g?'disabled':''}>Rehacer el día</button></form>`:''}`}
  ${Object.keys(days).length?`<div class="sec">Avisos en el móvil</div><div class="info"><p>Añade el viaje a tu calendario, con avisos antes de cada salida. Suenan aunque la app esté cerrada.</p><button class="btn p" id="ics" ${dl?'':'disabled'}>Descargar calendario</button>${dl?'':'<p class="hint" style="margin-top:6px">La descarga solo funciona desde Claude.</p>'}</div>`:''}
  <p class="note">Hora local del destino. El plan lo escribe Claude y puede equivocarse: confirma horarios y precios antes de ir.</p>`;
  const nav=document.querySelector('.days');if(pos)nav.scrollLeft=pos;
  const b=$('d-'+sel),l=b.offsetLeft-nav.offsetLeft;if(l<nav.scrollLeft||l+b.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=l-nav.clientWidth/2+30;
}
const upBtn=(kind,d,id,l,btn)=>assets?`<label class="add"><span>${l}</span><input type="file" accept="${kind==='foto'?'image/*':'image/*,application/pdf'}" multiple data-up="${kind}" data-d="${esc(d)}" data-item="${esc(id)}"></label>`:'';
const photoGrid=l=>l.length?`<div class="grid">${l.map(m=>`<button data-m="${esc(m._id)}" aria-label="Ver foto"><img src="${esc(blob(m.asset))}" alt="" loading="lazy"></button>`).join('')}</div>`:'';
function rFotos(t){
  $('view').className='wrap wide';
  const l=mOf('foto');
  $('view').innerHTML=`${head(t,'Fotos',l.length+(l.length===1?' foto':' fotos'))}${!assets&&capsReady?'<p class="note">Para subir fotos necesitas ser editor de esta app en Claude.</p>':''}
  ${dates(t).map((d,i)=>{const p=mOf('foto',d);return `<div class="sec">${esc(dayLabel(d))} · ${esc(dayOf(t,d).n)}</div>${photoGrid(p)}<div style="margin-top:8px">${upBtn('foto',d,'',p.length?'Añadir más':'Añadir fotos')}</div>`}).join('')}`;
}
const tixHtml=l=>l.map(m=>`<button class="th" data-m="${esc(m._id)}" aria-label="Ver ${esc(m.name)}">${/^image\//.test(m.type)?`<img src="${esc(blob(m.asset))}" alt="">`:'PDF'}</button>`).join('');
function rTix(t){
  $('view').className='wrap';
  let need=0,ok=0;
  const h=dates(t).map(d=>{const x=dayOf(t,d),its=x.it.filter(s=>s.tk||s.b||mOf('billete',d,s.id).length),orph=mOf('billete',d).filter(m=>!x.it.some(s=>s.id===m.item));need+=its.length;its.forEach(s=>{if(mOf('billete',d,s.id).length)ok++});
    if(!its.length&&!orph.length)return '';
    return `<div class="sec">${esc(dayLabel(d))} · ${esc(x.n)}</div><ul class="list">${its.map(s=>`<li class="trow"><div class="h"><span class="ico k-${esc(s.k)}">${ic(s.k)}</span><span class="rt"><b>${esc(say2(s.h))}</b><span>${esc(s.t)}${s.c?' · '+esc(s.c):''}</span></span><button class="mini" data-d="${d}" data-item="${esc(s.id)}">${s.b?'Comprar':'Ver'}</button></div><div class="tix">${tixHtml(mOf('billete',d,s.id))}${upBtn('billete',d,s.id,'Añadir')}</div></li>`).join('')}${orph.length?`<li class="trow"><div class="h"><span class="rt"><b>Otros billetes del día</b></span></div><div class="tix">${tixHtml(orph)}</div></li>`:''}</ul>`}).join('');
  $('view').innerHTML=`${head(t,'Billetes',`${ok} de ${need} guardados`)}<p class="goal">Sube la foto o el PDF de cada billete y tócalo para enseñarlo a pantalla completa. Lleva también una copia en el móvil por si no hay cobertura.</p>${h||'<div class="info">Aquí saldrán los pasos que necesitan billete, entrada o reserva.</div>'}`;
}
function rMas(t){
  $('view').className='wrap';
  const m=extra.main||{},S=[['info','Consejos'],...(m.phrases?.length?[['fr','Frases']]:[]),['tel','Teléfonos'],['pack','Maleta'],['aj','Ajustes']];
  if(!S.some(s=>s[0]===extraTab))extraTab=S[0][0];
  const list=a=>`<div class="info"><ul style="margin:0;padding-left:18px">${a.map(v=>`<li style="margin:4px 0">${esc(say2(v))}</li>`).join('')}</ul></div>`;
  const B={
  info:()=>`${t.tips?.length?list(t.tips):''}${m.docs?.length?`<div class="sec">Documentos y prácticos</div>${list(m.docs)}`:''}${t.budget?.length?`<div class="sec">Presupuesto aproximado del grupo</div><ul class="list">${t.budget.map(b=>`<li class="trow"><div class="h" style="margin:0"><span class="rt"><b>${esc(b.n)}</b>${b.x?`<span>${esc(b.x)}</span>`:''}</span><b style="text-align:end;max-width:45%">${esc(b.v)}</b></div></li>`).join('')}</ul>`:''}${!t.tips?.length&&!m.docs?.length?'<div class="info">Este viaje aún no tiene consejos.</div>':''}`,
  fr:()=>`<p class="goal">Toca el altavoz para oírla en ${esc(t.langName||'el idioma local')}.</p>${m.phrases.map((g,i)=>`<div class="sec">${esc(g.g)}</div><ul class="list">${g.l.map((p,j)=>`<li><div class="row"><button class="say" data-say="${i}_${j}" aria-label="Escuchar: ${esc(p.lo)}">${ic('spk')}</button><span class="rt"><b>${esc(p.lo)}</b><span>${esc(p.es)}</span><i>${esc(p.pr)}</i></span></div></li>`).join('')}</ul>`).join('')}`,
  tel:()=>{const l=[...(m.contacts||[]),...contacts];return `${l.length?`<ul class="list">${l.map(c=>`<li class="trow"><div class="h"><span class="ico" style="background:#248a3d">${ic('phone')}</span><span class="rt"><b>${esc(c.n)}</b>${c.x?`<span>${esc(c.x)}</span>`:''}</span></div><div class="tix"><a class="call" style="background:#248a3d" href="${esc(telHref(c.t))}">${esc(c.t)}</a><button class="mini" data-copy="${esc(c.t)}">Copiar</button>${c._id?`<button class="mini" data-cdel="${esc(c._id)}">Borrar</button>`:''}</div></li>`).join('')}</ul><p class="note">Comprueba los números antes de salir.</p>`:''}
    <div class="sec">Añadir teléfono</div><form class="cf" id="cform"><label for="cname">Nombre<input id="cname" type="text" required maxlength="60" placeholder="Seguro de viaje"></label><label for="cphone">Teléfono<input id="cphone" type="tel" required maxlength="30" placeholder="+34 900 000 000"></label><label for="cnote">Nota<input id="cnote" type="text" maxlength="120" placeholder="Horario, a quién preguntar…"></label><button class="btn p">Guardar teléfono</button></form>`},
  pack:()=>{const own=extra.pack?.own||[],on=extra.pack?.on||{},gs=[...(m.pack||[]),...(own.length?[{g:'Añadido por vosotros',l:own}]:[])];return `${gs.map(g=>`<div class="sec">${esc(g.g)}</div><div class="list">${g.l.map(v=>`<label class="ck"><input type="checkbox" data-pack="${esc(v)}" ${on[key(v)]?'checked':''}><span>${esc(v)}</span></label>`).join('')}</div>`).join('')}<div class="sec">Añadir a la maleta</div><form class="cf" id="pform"><label for="pnew">Qué falta<input id="pnew" type="text" required maxlength="80" placeholder="Cargador del reloj"></label><button class="btn p">Añadir</button></form>`},
  aj:()=>`<div class="sh"><div class="btns"><button class="btn" id="tedit">Editar los datos del viaje</button><button class="btn" id="tdup">Crear otro viaje con estos datos</button>${assets?`<label class="add">Foto de portada<input type="file" id="tcover" accept="image/*"></label>`:''}${t.cover?'<button class="btn" id="tnocover">Quitar la foto de portada</button>':''}</div></div>
    <div class="sec">Borrar</div><div class="info"><p>Se borran el itinerario, las fotos y los billetes de este viaje. No se puede deshacer.</p><button class="btn" id="tdel" style="background:var(--card2);color:var(--acc)">Borrar el viaje</button></div>`};
  $('view').innerHTML=`${head(t,'Más',esc(t.title))}<div class="seg" role="tablist">${S.map(([k,l])=>`<button role="tab" data-ex="${k}" aria-selected="${extraTab===k}">${l}</button>`).join('')}</div>${B[extraTab]()}`;
  const seg=document.querySelector('.seg'),on=seg.querySelector('[aria-selected=true]');seg.scrollLeft=on.offsetLeft-seg.offsetLeft-seg.clientWidth/2+on.offsetWidth/2;
}
const key=v=>{let h=5381;for(const c of v)h=(h*33^c.codePointAt(0))>>>0;return 'k'+h.toString(36)};

// ---------- Hoja de detalle ----------
function showSheet(html,st){const same=sheet&&sheet.id===st.id&&sheet.mode===st.mode,top=same?$('pane').scrollTop:0,open=$('sheet').classList.contains('on');sheet=st;$('pane').innerHTML=`<div class="grab"></div><button class="close" data-close="1" aria-label="Cerrar">×</button>${html}`;$('sheet').classList.add('on');$('pane').scrollTop=top;if(!open)$('pane').querySelector('.close').focus()}
function closeSheet(){$('sheet').classList.remove('on');$('pane').textContent='';sheet=null}
function openStep(d,id){
  const t=trip(),s=find(d,id);if(!s)return closeSheet();
  const dn=isDone(id),tk=mOf('billete',d,id),ph=mOf('foto',d,id),p=s.p;
  const com=n=>`https://commons.wikimedia.org/w/index.php?ns6=1&search=${encodeURIComponent(n)}`;
  showSheet(`<div class="sh"><h2>${esc(say2(s.h))}</h2><div class="meta">${esc(dayLabel(d))} · ${esc(s.t)} · ${K[s.k]||''}${s.tag?' · '+esc(s.tag):''}</div>
  ${s.x||s.nx||s.a||s.c?`<div class="info">${s.x?`<p>${esc(say2(s.x))}</p>`:''}${s.c?`<p>Coste aproximado: ${esc(s.c)}</p>`:''}${s.a?`<p class="tip">Aviso ${+s.a} min antes en el calendario</p>`:''}${s.nx?`<p class="tip">Hasta el siguiente paso: ${esc(say2(s.nx))}</p>`:''}</div>`:''}
  <div class="btns">${s.go?`<a class="btn p" href="${esc(maps(t,d,s.go))}" target="_blank" rel="noopener">${ic('map')}Cómo llegar</a>`:''}<button class="btn" data-done="${esc(id)}" aria-pressed="${dn}">${dn?'Hecho':'Marcar hecho'}</button><button class="btn" data-edit="${esc(id)}" data-d="${d}">Editar</button></div>
  <div class="sec">Vuestras fotos</div>${photoGrid(ph)}<div style="margin-top:8px">${upBtn('foto',d,id,ph.length?'Añadir más':'Añadir fotos')||'<p class="hint">Para subir fotos necesitas ser editor de esta app en Claude.</p>'}</div>
  ${s.tk||tk.length?`<div class="sec">Billetes y reservas</div><div class="info"><div class="tix">${tixHtml(tk)}${upBtn('billete',d,id,tk.length?'Añadir otro':'Añadir billete')}</div></div>`:''}
  ${s.b?`<div class="sec">Comprar o reservar</div><div class="card"><div class="in"><h3>${esc(s.b.l)}</h3>${s.b.why?`<p>${esc(s.b.why)}</p>`:''}${/^https:\/\//.test(s.b.u||'')?`<a class="btn p" href="${esc(s.b.u)}" target="_blank" rel="noopener">Abrir la web</a><p class="hint" style="margin-top:6px;overflow-wrap:anywhere">${esc(s.b.u)}</p>`:''}</div></div>`:''}
  ${s.f?.length?`<div class="sec">Dónde comer</div><div class="info">${s.f.map(f=>`<div class="food"><div class="fh"><b>${esc(f.n)}</b><span class="fp">${esc(f.p)}</span></div><div class="ft">${esc(f.t)}</div><p>${esc(f.x)}</p><a class="mini" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.n+', '+(f.d||t.dest))}" target="_blank" rel="noopener">${ic('map')}Ver en el mapa</a></div>`).join('')}<p class="tip" style="margin:8px 0 0">Mira en el mapa si siguen abiertos ese día.</p></div>`:''}
  ${p?`<div class="sec">Sobre este sitio</div><div class="card"><div class="in"><h3>${esc(p.n)}</h3><p>${esc(p.i)}</p>${p.kid?`<div class="kid"><b>Para los niños:</b> ${esc(p.kid)}</div>`:''}${p.tip?`<p class="tip" style="margin-top:8px">${esc(p.tip)}</p>`:''}<a class="mini" style="display:inline-flex;align-items:center;text-decoration:none;color:inherit" href="${esc(com(p.n))}" target="_blank" rel="noopener">Buscar fotos libres</a></div></div>`:''}</div>`,{mode:'step',d,id});
}
function openEdit(d,id){
  const s=id?find(d,id):{t:'10:00',k:'visita',h:''};if(!s)return;
  const f=(n,l,v,ty='text',x='')=>`<label for="e-${n}">${l}<input id="e-${n}" type="${ty}" value="${esc(v)}" ${x}></label>`;
  showSheet(`<div class="sh"><h2>${id?'Editar paso':'Añadir paso'}</h2><div class="meta">${esc(dayLabel(d))}</div><form class="cf" id="eform">
  ${f('h','Título',s.h,'text','required maxlength="140"')}${f('t','Hora',s.t,'time','required')}
  <label for="e-k">Tipo<select id="e-k">${IA.KINDS.map(k=>`<option value="${k}" ${s.k===k?'selected':''}>${K[k]}</option>`).join('')}</select></label>
  <label for="e-x">Nota<textarea id="e-x" maxlength="600">${esc(s.x||'')}</textarea></label>
  ${f('go','Lugar para el mapa',s.go?.[0]||'','text','maxlength="200" placeholder="Nombre y ciudad"')}
  <label for="e-m">Cómo se va<select id="e-m">${[['transit','Transporte público'],['walking','A pie'],['driving','En coche'],['bicycling','En bici']].map(([k,l])=>`<option value="${k}" ${(s.go?.[1]||'transit')===k?'selected':''}>${l}</option>`).join('')}</select></label>
  ${f('a','Avisar antes (minutos)',s.a||'','number','min="0" max="240"')}
  <label class="ck" style="display:flex;padding:0"><input id="e-tk" type="checkbox" ${s.tk?'checked':''}><span>Necesita billete, entrada o reserva</span></label>
  <button class="btn p">Guardar</button>${id?'<button type="button" class="btn" id="edel" style="background:var(--card2);color:var(--acc)">Quitar este paso</button>':''}</form></div>`,{mode:'edit',d,id:id||''});
}
function openName(d){const x=dayOf(trip(),d);showSheet(`<div class="sh"><h2>Título del día</h2><form class="cf" id="nform"><label for="n-n">Título<input id="n-n" type="text" required maxlength="80" value="${esc(x.n)}"></label><label for="n-g">Objetivo<textarea id="n-g" maxlength="500">${esc(x.goal)}</textarea></label><button class="btn p">Guardar</button></form></div>`,{mode:'name',d,id:d})}
async function putDay(d,x,undo){
  const id=cur,old=days[d]&&clone(days[d]);const c=clone(x);delete c._none;
  c.it.sort((a,b)=>a.t<b.t?-1:a.t>b.t?1:0);
  try{await setDoc(`trips/${id}/days/${d}`,c);if(undo)toast(undo,old?'Deshacer':'',()=>setDoc(`trips/${id}/days/${d}`,old).catch(saveFail));return true}catch(e){saveFail(e);return false}
}

// ---------- Fotos y billetes ----------
// Las fotos se reducen antes de subirlas: ocupan menos y cargan antes con datos móviles.
async function shrink(f,max){
  if(!/^image\//.test(f.type)&&f.type)return f;
  const u=URL.createObjectURL(f);
  try{const im=new Image();await new Promise((r,j)=>{im.onload=r;im.onerror=()=>j({code:'format'});im.src=u});
    const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
    const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
    return await new Promise((r,j)=>c.toBlob(b=>b?r(b):j({code:'format'}),'image/jpeg',.86));
  }finally{URL.revokeObjectURL(u)}
}
const upErr=e=>e?.code==='format'?'Esa foto no se puede leer. Guárdala como JPG y prueba otra vez.':e?.code==='quota_or_state'||e?.code==='quota_exceeded'?'No queda espacio. Borra fotos que no uses.':e?.code==='too_large'?'El archivo pesa demasiado (máximo 32 MB).':e?.code==='unsupported_type'?e.message:'No se ha podido subir. Comprueba la conexión.';
async function upload(input){
  const {up,d,item}=input.dataset,id=cur,files=[...input.files],lab=input.parentElement.querySelector('span');let ok=0,err='';
  for(const [i,f] of files.entries()){
    if(lab?.isConnected)lab.textContent=`Subiendo ${i+1} de ${files.length}…`;
    try{const pdf=f.type==='application/pdf',b=pdf?f:await shrink(f,up==='foto'?1800:2400),r=await assets.upload(b);
      await db.collection(`trips/${id}/media`).add({kind:up,d,item:item||'',asset:r.id,name:f.name.slice(0,120),type:r.contentType||b.type,at:Date.now()+i});ok++}
    catch(e){err=upErr(e);if(/espacio/.test(err))break}
  }
  if(err)toast(ok?`${ok} de ${files.length} subidas. ${err}`:err);else toast(ok===1?(up==='foto'?'Foto guardada':'Billete guardado'):ok+(up==='foto'?' fotos guardadas':' billetes guardados'));
  soft();
}
async function coverUp(f){const r=await assets.upload(await shrink(f,1800));return r.id}
function view(mid){
  const m=media.find(x=>x._id===mid);if(!m)return;viewing=m;const im=/^image\//.test(m.type),url=blob(m.asset);
  $('vname').textContent=m.kind==='billete'?m.name:dayLabel(m.d);$('vopen').href=url;$('vcover').hidden=m.kind!=='foto';
  const p=$('vpic');p.textContent='';
  if(im){const i=document.createElement('img');i.src=url;i.alt=m.name||'Foto';p.append(i)}else{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Abrir el PDF';a.style.cssText='font-size:20px;font-weight:600;color:#6cb6ff';p.append(a)}
  $('vdel').textContent='Borrar';delete $('vdel').dataset.armed;$('viewer').classList.add('on');$('vclose').focus();
}
const closeViewer=()=>{$('viewer').classList.remove('on');viewing=null};
function flip(k){if(!viewing)return;const l=viewing.kind==='foto'?mOf('foto'):mOf('billete',viewing.d,viewing.item),i=l.findIndex(m=>m._id===viewing._id)+k;if(l[i])view(l[i]._id)}
$('vclose').onclick=closeViewer;
$('vcover').onclick=async()=>{try{await merge('trips/'+cur,{cover:viewing.asset,form:{cover:viewing.asset}});closeViewer();toast('Portada cambiada')}catch(e){saveFail(e)}};
// Una foto usada de portada conserva su archivo aunque se quite del álbum.
$('vdel').onclick=async e=>{if(!armed(e.currentTarget))return;const m=viewing,used=trip()?.cover===m.asset;try{await db.doc(`trips/${cur}/media/${m._id}`).delete();if(!used)assets?.delete(m.asset).catch(()=>{});closeViewer()}catch(x){saveFail(x)}};
let tx=null;$('vpic').addEventListener('touchstart',e=>tx=e.touches.length===1?e.touches[0].clientX:null,{passive:true});$('vpic').addEventListener('touchend',e=>{if(tx==null)return;const k=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(k)>60)flip(k<0?1:-1)});

async function deleteTrip(){
  const id=cur,t=trip();gens[id]?.ctl?.abort();
  try{
    const ids=[t.cover,t.form?.cover];
    for(const c of ['media','days','extra','contacts']){const s=await db.collection(`trips/${id}/${c}`).get();for(const d of s.docs){if(c==='media')ids.push(d.data().asset);await db.doc(`trips/${id}/${c}/${d.id}`).delete()}}
    await db.doc('trips/'+id).delete();
    const keep=new Set((trips||[]).filter(x=>x.id!==id).flatMap(x=>[x.cover,x.form?.cover]));
    for(const a of new Set(ids.filter(a=>a&&!keep.has(a)&&a!==store.get('viajes-borrador',{}).cover)))await assets?.delete(a).catch(()=>{});
    trips=trips.filter(x=>x.id!==id);closeTrip();page='lib';render();toast('Viaje borrado');
  }catch(e){saveFail(e)}
}

// ---------- Calendario, copia y voz ----------
function utc(d,t,tz,add=0){const w=Date.parse(d+'T'+t+':00Z');let u=w;for(let i=0;i<2;i++){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date(u)).map(x=>[x.type,x.value]));u+=w-Date.UTC(+p.year,p.month-1,+p.day,+p.hour%24,+p.minute)}return new Date(u+add*6e4).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'}
const it=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
const fold=l=>{const o=[];let c='',n=0;for(const ch of l){const b=new TextEncoder().encode(ch).length;if(n+b>73){o.push(c);c=' ';n=1}c+=ch;n+=b}o.push(c);return o.join('\r\n')};
function buildICS(t){
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Creador de viajes//ES','CALSCALE:GREGORIAN','X-WR-CALNAME:'+it(t.title)],st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  dates(t).forEach(d=>(days[d]?.it||[]).forEach((s,j,a)=>{const nx=a[j+1],dur=nx?Math.max(10,toMin(nx.t)-toMin(s.t)):30;
    L.push('BEGIN:VEVENT',`UID:${t.id}-${d}-${s.id}@viajes`,'DTSTAMP:'+st,'DTSTART:'+utc(d,s.t,t.tz),'DTEND:'+utc(d,s.t,t.tz,dur),'SUMMARY:'+it(say2(s.h)));
    const de=[s.x,s.nx&&'Hasta el siguiente: '+s.nx].filter(Boolean).map(say2).join('\n');if(de)L.push('DESCRIPTION:'+it(de));if(s.go)L.push('LOCATION:'+it(place(t,d,s.go)));
    if(s.a)L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+it(`${VERB[s.k]||'Toca'}: ${say2(s.h)} a las ${s.t}`),`TRIGGER:-PT${+s.a}M`,'END:VALARM');L.push('END:VEVENT')}));
  L.push('END:VCALENDAR');return L.map(fold).join('\r\n')+'\r\n';
}
async function say(text,b){const lang=trip()?.lang||'es';b.classList.add('on');
  try{if(tts)await tts.speak(text,{language:lang.split('-')[0],rate:.9});else if('speechSynthesis' in window)await new Promise(r=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.9;u.onend=u.onerror=r;speechSynthesis.speak(u)})}catch(e){toast('No se puede reproducir la voz aquí.')}
  b.classList.remove('on')}

// ---------- Eventos ----------
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tab=b.dataset.v;render();scrollTo(0,0)}});
document.addEventListener('click',async e=>{
  const c=s=>e.target.closest(s);let b;
  if(c('[data-close]'))return closeSheet();
  if(c('[data-new]'))return openForm();
  if(b=c('[data-trip]')){openTrip(b.dataset.trip);render();return scrollTo(0,0)}
  if(c('#tolib')){closeTrip();page='lib';store.set('viajes-abierto',null);render();return scrollTo(0,0)}
  if(page==='form'){
    if(c('#fquit')){page=editing?'trip':'lib';editing=null;render();return}
    if(c('#fprev')){step--;ferr='';saveDraft();renderForm();return scrollTo(0,0)}
    if(b=c('[data-chip]')){const {chip:p,val:v}=b.dataset;if(b.dataset.multi)F[p]=F[p].includes(v)?F[p].filter(x=>x!==v):[...F[p],v];else F[p]=F[p]===v&&!['pace','budget'].includes(p)?'':v;saveDraft();document.querySelectorAll(`[data-chip="${p}"]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.multi?F[p].includes(x.dataset.val):F[p]===x.dataset.val));return}
    if(b=c('[data-n]')){F.adults=Math.min(20,Math.max(1,F.adults+ +b.dataset.n));saveDraft();return renderForm()}
    if(b=c('[data-kid]')){if(+b.dataset.kid>0){if(F.kids.length<10)F.kids.push('')}else F.kids.pop();saveDraft();return renderForm()}
    if(b=c('[data-add]')){F[b.dataset.add].push(b.dataset.add==='stays'?{addr:'',zone:'',from:'',to:'',times:''}:{what:'',d:F.start,t:'',where:''});saveDraft();return renderForm()}
    if(b=c('[data-rm]')){const [p,i]=b.dataset.rm.split('.');F[p].splice(+i,1);saveDraft();return renderForm()}
    if(b=c('[data-theme]')){F.theme=b.dataset.theme;saveDraft();return renderForm()}
    if(b=c('#fgo,#fempty')){for(let i=0;i<5;i++){ferr=checkStep(i);if(ferr){step=i;return renderForm()}}b.disabled=true;await createTrip(b.id==='fempty');if(b.isConnected)b.disabled=false;return}
    if(b=c('#fsave,#fredo')){for(let i=0;i<5;i++){ferr=checkStep(i);if(ferr){step=i;return renderForm()}}
      const re=b.id==='fredo';if(re&&!armed(b))return;const t=trip(),f=clone(F),m={...metaOf(f),title:f.title||t.title,theme:f.theme||t.theme};
      // set, no merge: así se borra también lo que se ha quitado del formulario
      const {id,...rest}=t;try{await setDoc('trips/'+id,{...rest,...m})}catch(x){return saveFail(x)}
      trips=trips.map(x=>x.id===id?{...x,...m}:x);editing=null;page='trip';tab='viaje';render();scrollTo(0,0);
      if(re)generate(id,f,{...rest,...m,mode:'ia',outline:null},[],true,true);return}
    return;
  }
  const t=trip();if(!t)return;
  if(b=c('[data-done]')){const id=b.dataset.done,v=!isDone(id);extra.done={...extra.done,[id]:v};render();if(sheet?.mode==='step')openStep(sheet.d,sheet.id);merge(`trips/${cur}/extra/done`,{[id]:v}).catch(saveFail);return}
  if((b=c('button[data-edit]'))){if(!db)return;return openEdit(b.dataset.d,b.dataset.edit)}
  if(b=c('button[data-item]'))return openStep(b.dataset.d,b.dataset.item);
  if(b=c('[data-day]')){sel=+b.dataset.day;return render()}
  if(b=c('[data-m]'))return view(b.dataset.m);
  if(b=c('[data-ex]')){extraTab=b.dataset.ex;return render()}
  if(b=c('[data-say]')){const [g,i]=b.dataset.say.split('_');return say(extra.main.phrases[g].l[i].lo,b)}
  if(b=c('[data-copy]')){try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copiado'}catch(x){b.textContent='No se pudo'}return}
  if(b=c('[data-cdel]')){if(armed(b))db.doc(`trips/${cur}/contacts/${b.dataset.cdel}`).delete().catch(saveFail);return}
  if(c('#gstop'))return gens[cur]?.ctl.abort();
  if(c('#gcont'))return generate(cur,t.form,t,missingDays(t),!extra.main);
  if(c('#dname'))return openName(dates(t)[sel]);
  if(c('#copy')){const x=dayOf(t,dates(t)[sel]);try{await navigator.clipboard.writeText(`${dayLabel(x.d)} · ${x.n}\n`+x.it.map(s=>say2(`${s.t} ${s.h}${s.x?'. '+s.x:''}`)).join('\n'));toast('Plan del día copiado')}catch(x){toast('No se ha podido copiar')}return}
  if(c('#ics')){try{await dl.save({filename:(t.title.normalize('NFD').replace(/[^\w ]/g,'').trim().replace(/ +/g,'-').toLowerCase()||'viaje')+'.ics',data:new Blob([buildICS(t)],{type:'text/calendar'})});toast('Abre el archivo y añade los eventos')}catch(x){toast('No se ha guardado el calendario')}return}
  if(b=c('#edel')){if(armed(b)){const {d,id}=sheet;const x=clone(days[d]);x.it=x.it.filter(s=>s.id!==id);closeSheet();putDay(d,x,'Paso quitado')}return}
  if(c('#tedit')){if(gens[cur]?.on)return toast('Espera a que termine de prepararse.');return openForm(true)}
  if(c('#tdup')){F={...newDraft(),...clone(t.form||{}),title:'',cover:''};step=0;saveDraft();closeTrip();return openForm()}
  if(c('#tnocover'))return merge('trips/'+cur,{cover:'',form:{cover:''}}).catch(saveFail);
  if(b=c('#tdel')){if(armed(b)){b.disabled=true;deleteTrip()}}
});
document.addEventListener('input',e=>{const p=e.target.dataset?.f;if(!p)return;const k=p.split('.'),l=k.pop();const o=k.reduce((a,x)=>a[x],F);o[l]=e.target.value;if(p==='start'){const n=$('f-end');if(n)n.min=F.start}saveDraft()});
document.addEventListener('change',async e=>{
  const x=e.target;
  if(x.dataset.check){F[x.dataset.check]=x.checked;return saveDraft()}
  if(x.dataset.pack)return merge(`trips/${cur}/extra/pack`,{on:{[key(x.dataset.pack)]:x.checked}}).catch(saveFail);
  if(x.type!=='file'||!x.files[0]||!assets||!db)return;
  if(x.dataset.up)return upload(x);
  toast('Subiendo la portada…');
  try{const id=await coverUp(x.files[0]);if(x.id==='f-cover'){F.cover=id;saveDraft();if(page==='form')renderForm()}else await merge('trips/'+cur,{cover:id,form:{cover:id}});toast('Portada lista')}catch(err){toast(upErr(err))}
});
document.addEventListener('submit',async e=>{
  e.preventDefault();const id=e.target.id,b=e.target.querySelector('button.p'),v=i=>$(i).value.trim();
  if(id==='wiz'){ferr=checkStep(step);if(!ferr)step++;saveDraft();renderForm();if(!ferr)scrollTo(0,0);return}
  if(!db)return toast('Para guardar cambios abre la app desde Claude con tu cuenta.');
  if(id==='eform'){const {d,id:sid}=sheet,x=clone(dayOf(trip(),d)),o=sid?x.it.find(s=>s.id===sid):{id:uid()};if(!o)return closeSheet();
    Object.assign(o,{t:v('e-t'),k:$('e-k').value,h:v('e-h')});const put=(k,val)=>{if(val)o[k]=val;else delete o[k]};put('x',v('e-x'));put('go',v('e-go')&&[v('e-go'),$('e-m').value]);put('a',Math.min(240,Math.max(0,Math.round(+v('e-a')||0))));put('tk',$('e-tk').checked?1:0);
    if(!sid)x.it.push(o);b.disabled=true;if(await putDay(d,x,sid?'Paso cambiado':'Paso añadido'))closeSheet();else b.disabled=false;return}
  if(id==='nform'){const x=clone(dayOf(trip(),sheet.d));x.n=v('n-n');x.goal=v('n-g');if(await putDay(sheet.d,x))closeSheet();return}
  if(id==='cform'){b.disabled=true;try{const c={n:v('cname'),t:v('cphone'),x:v('cnote'),at:Date.now()};document.activeElement.blur();await db.collection(`trips/${cur}/contacts`).add(c);render()}catch(x){saveFail(x);b.disabled=false}return}
  if(id==='pform'){const own=[...new Set([...(extra.pack?.own||[]),v('pnew')])];document.activeElement.blur();try{await merge(`trips/${cur}/extra/pack`,{own});render()}catch(x){saveFail(x)}return}
  if(id==='redo'){const t=trip(),d=dates(t)[sel],tid=cur,ask=v('ask');if(!days[d]||gens[tid]?.on)return;b.disabled=true;b.textContent='Rehaciendo el día…';$('ask').blur();
    const g=gens[tid]={on:true,msg:'Rehaciendo '+dayLabel(d),ctl:new AbortController(),err:''};render();
    let nd=null;try{nd=await IA.redo({sample,form:t.form,trip:t,day:clone(days[d]),ask,web:!!(t.form.web&&canWeb),signal:g.ctl.signal})}catch(x){toast(aiMsg(x))}
    g.on=false;
    if(nd){const old=clone(days[d]||{});try{await setDoc(`trips/${tid}/days/${d}`,nd);toast('Día rehecho',old.it?'Deshacer':'',()=>setDoc(`trips/${tid}/days/${d}`,old).catch(saveFail))}catch(x){saveFail(x)}}
    else if(!$('toast').classList.contains('on'))toast('La respuesta no traía un día válido. Prueba otra vez.');
    if(cur===tid&&page==='trip')render()}
});
document.addEventListener('keydown',e=>{
  if(viewing){if(e.key==='Escape')closeViewer();if(e.key==='ArrowRight')flip(1);if(e.key==='ArrowLeft')flip(-1);return}
  if(e.key==='Escape'&&sheet)return closeSheet();
  if(e.target.closest?.('.days')&&/^Arrow(Left|Right)$/.test(e.key)){const n=sel+(e.key==='ArrowRight'?1:-1);if(n>=0&&n<dates(trip()).length){sel=n;render();$('d-'+sel).focus()}}
});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.classList.contains('bgp')){const t=e.target.closest('[data-trip]');e.target.outerHTML=scene((trips||[]).find(x=>x.id===(t?.dataset.trip||cur))?.theme)}},true);
setInterval(()=>{if(page==='trip'&&tab==='hoy'&&!document.hidden)render()},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&page==='trip'&&tab==='hoy')render()});

// ---------- Arranque ----------
window.claude?.hot?.snapshot?.(()=>({page:page==='form'&&!editing?'form':'',tab,sel}));
const back=window.claude?.hot?.data;
if(back?.page==='form')page='form';
render();
(async()=>{
  const c=window.claude;if(!c?.use){capsReady=true;return render()}
  const use=n=>c.use(n).catch(()=>null);
  use('downloads').then(v=>{dl=v;soft()});use('tts').then(v=>tts=v);
  use('assets').then(v=>{assets=v;soft()});
  use('sample').then(async v=>{sample=v;const l=v&&await v.limits().catch(()=>null);canWeb=!!l?.webSearch;capsReady=true;if(page==='form'){if(step===5)renderForm()}else soft()});
  db=await use('db');if(!db){capsReady=true;trips=trips||[];if(page==='form'){if(step===5)renderForm()}else render();return}
  let first=true;
  const slow=setTimeout(()=>{dbErr='No se puede conectar con tus viajes guardados. Seguimos intentándolo.';soft()},10000);
  db.collection('trips').onSnapshot(s=>{
    if(!s.metadata?.fromCache){clearTimeout(slow);dbErr=''}
    trips=s.docs.map(d=>({...T0,...d.data(),id:d.id})).filter(t=>t.start&&t.end);
    if(first&&!(s.metadata?.fromCache&&!trips.length)){first=false;const o=store.get('viajes-abierto',null);if(page==='lib'&&o&&trips.some(t=>t.id===o)){openTrip(o,back?.tab);if(back?.tab)sel=back.sel||0}}
    if(page==='form'){if(step===5)renderForm()}else soft();
  },()=>{clearTimeout(slow);dbErr='No se pueden leer tus viajes. Recarga la página.';trips=trips||[];soft()});
})();
}
