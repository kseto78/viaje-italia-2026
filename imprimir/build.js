const fs=require('fs');global.window={};const dir=process.argv[2];
for(const f of ['data.js'])eval(fs.readFileSync(dir+'/'+f,'utf8'));
const {TRIP:D,BUY,PHRASES,PLACES,STATIONS}=window,FOOD=window.FOOD||{};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const K={tren:'Tren',metro:'Metro',bus:'Bus',coche:'Coche',barco:'Ferry',pie:'A pie',visita:'Visita',comida:'Comida',casa:'Casa',fijo:'Hora fija'};
let h=`<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Viaje a Italia</title><style>
@page{size:A4;margin:14mm 13mm}
body{font:10.5pt/1.4 -apple-system,"Helvetica Neue",Arial,sans-serif;color:#111;margin:0}
h1{font-size:26pt;margin:0 0 2mm;letter-spacing:-.02em}h2{font-size:16pt;margin:0 0 1mm;color:#b2401f}
.cover{background:linear-gradient(165deg,#2a1b4a,#7a2e6b 40%,#d6336c 62%,#ff6a4d 82%,#ffb347);color:#fff;border-radius:6mm;padding:10mm;margin-bottom:6mm;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cover p{margin:1mm 0;font-size:11.5pt}
.day{break-before:page}
.goal{color:#555;margin:0 0 2mm}.chips span{display:inline-block;border:1px solid #e3b6a8;color:#b2401f;border-radius:3mm;padding:.5mm 2.5mm;margin:0 1.5mm 1.5mm 0;font-size:9pt;font-weight:600}
table{width:100%;border-collapse:collapse}td{vertical-align:top;padding:1.6mm 1.5mm;border-top:.3mm solid #ddd}
td.t{width:13mm;font-weight:700}td.k{width:16mm;color:#777;font-size:9pt}td.c{width:6mm}.box{width:4mm;height:4mm;border:.4mm solid #999;border-radius:1mm}
.n{color:#555;font-size:9.5pt}.nx{color:#888;font-size:9pt;padding:0 1.5mm 1mm 31mm;border:0}
.buy{font-size:9pt;color:#333;margin-top:.8mm}.buy b{color:#b2401f}
.more{margin-top:3mm;font-size:9.5pt}h3{font-size:11pt;margin:4mm 0 1mm}
.f{font-size:9.5pt}.f td{padding:1mm 1.5mm}.f th{text-align:left;width:38%;color:#555;font-weight:600;padding:1mm 1.5mm;border-top:.3mm solid #eee}
.cols{columns:2;column-gap:8mm}.ph{break-inside:avoid;margin:0 0 2mm}.ph b{display:block}.ph span{color:#555}.ph i{color:#888;font-size:9pt}
.small{font-size:8.5pt;color:#777}
.blank{border-bottom:.3mm solid #999;height:7mm}
</style>
<div class="cover"><h1>Italia en familia</h1><p><b>23–28 de diciembre de 2026</b> · Santa Marinella, Roma y Civitavecchia</p><p>Ferry ida: Barcelona 22/12 23:00 → Civitavecchia 23/12 20:00 · Vuelta: Civitavecchia 28/12 22:00 (check-in hasta 20:00) → Barcelona 29/12 19:00</p><p>Alojamiento: Via Aurelia 507, 00058 Santa Marinella · Entrada 23/12 15:00–23:30 · Salida 28/12 antes de 10:00</p></div>
<h3>Resumen</h3><table>${D.map(x=>`<tr><td class="t">${x.w} ${+x.d.slice(8)}</td><td><b>${esc(x.n)}</b> — ${esc(x.goal)}</td><td style="width:55mm" class="n">${x.fix.map(esc).join(' · ')}</td></tr>`).join('')}</table>
<h3>Reservas y compras</h3><table class="f">${Object.values(BUY).filter(b=>b.u).map(b=>`<tr><th>${esc(b.l)}</th><td>${esc(b.u)}</td></tr>`).join('')}</table>
<p class="small">Horas de Italia. Trenes según un agregador no oficial: confirmadlos en Trenitalia la víspera. Plan del 20/12/2026.</p>`;
D.forEach(x=>{
 h+=`<section class="day"><h2>${x.w} ${+x.d.slice(8)} de diciembre · ${esc(x.n)}</h2><p class="goal">${esc(x.goal)}</p><div class="chips">${x.fix.map(f=>`<span>${esc(f)}</span>`).join('')}</div><table>`;
 x.it.forEach((it,j)=>{
  const bs=[].concat(it.b||[]).map(k=>BUY[k]).filter(Boolean);
  const pl=(it.p||[]).map(k=>PLACES[k]).filter(Boolean),fd=FOOD[x.d+'_'+j]||[];
  h+=`<tr><td class="c"><div class="box"></div></td><td class="t">${it.t}</td><td class="k">${K[it.k]}</td><td><b>${esc(it.h)}</b>${it.tag?` <span class="small">[${esc(it.tag)}]</span>`:''}${it.x?`<div class="n">${esc(it.x)}</div>`:''}${bs.map(b=>`<div class="buy"><b>${esc(b.l)}</b>${b.u?' · '+esc(b.u):''}${b.why?' — '+esc(b.why):''}</div>`).join('')}${fd.length?`<div class="n" style="margin-top:.8mm"><b>Para comer barato:</b> ${fd.map(f=>`<i>${esc(f.n)}</i> (${esc(f.p)}, ${esc(f.t.toLowerCase())}${/,/.test(f.d)?', '+esc(f.d.split(',')[0]):''})`).join(' · ')}</div>`:''}${pl.length?`<div class="n" style="margin-top:.8mm">${pl.map(p=>`<i>${esc(p.n)}:</i> ${esc(p.kid||p.i)}`).join(' ')}</div>`:''}</td></tr>`;
  if(it.nx&&j<x.it.length-1)h+=`<tr><td colspan="4" class="nx">↓ ${esc(it.nx)}</td></tr>`;
 });
 h+=`</table>${x.opts?`<h3>Elegid excursión</h3>${x.opts.map(o=>`<div class="more"><b>${esc(o.n)}</b> (${esc(o.tm)}). ${esc(o.why)} ${o.plan.map(esc).join(' ')} <b>Comer:</b> ${esc(o.food.n)}, tel. ${esc(o.food.tt)}. ${esc(o.food.p)}.</div>`).join('')}`:''}${x.dinner?`<h3>Cena para llevar</h3>${x.dinner.map(o=>`<div class="more"><b>${esc(o.n)}</b>, ${esc(o.d)}, tel. ${esc(o.tt)}. ${esc(o.x)}.</div>`).join('')}`:''}${(x.more||[]).map(([t,l])=>`<div class="more"><b>${esc(t)}:</b> ${l.map(esc).join(' ')}</div>`).join('')}</section>`;
});
h+=`<section class="day"><h2>Qué rellenar al comprar</h2>${Object.values(BUY).filter(b=>b.f).map(b=>`<h3>${esc(b.l)}</h3>${b.u?`<div class="small">${esc(b.u)}</div>`:''}<table class="f">${b.f.map(([a,v])=>`<tr><th>${esc(a)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`).join('')}
<h3>Trenitalia (regionales)</h3><table class="f"><tr><th>Origen y destino</th><td>Santa Marinella ↔ Roma Termini</td></tr><tr><th>Fechas</th><td>24/12 (9:46 y 17:12), 25/12 (10:51 y 18:42), 27/12 (9:39 y 18:12)</td></tr><tr><th>Pasajeros</th><td>2 adultos + 2 niños (11 y 8 años)</td></tr><tr><th>Tarifa</th><td>Regionale, sin plaza asignada</td></tr></table></section>
<section class="day"><h2>Teléfonos</h2><table class="f"><tr><th>Emergencias (UE)</th><td>112</td></tr>${['Seguro médico','Alojamiento','Grimaldi Lines','Sistina 52 (25/12)','Consulado de España en Roma','Otros'].map(n=>`<tr><th>${n}</th><td><div class="blank"></div></td></tr>`).join('')}</table>
<h2 style="margin-top:6mm">Frases en italiano</h2><div class="cols">${PHRASES.map(([g,l])=>`<h3>${esc(g)}</h3>${l.map(([es,it,pr])=>`<div class="ph"><b>${esc(it)}</b><span>${esc(es)}</span> <i>(${esc(pr)})</i></div>`).join('')}`).join('')}</div></section>`;
fs.writeFileSync('/tmp/pdf/print.html',h);
