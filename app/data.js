// Datos del viaje. Horas de Italia.
// Cada paso: t hora · k tipo · h título · x nota · tag etiqueta · a aviso (min antes)
// go [destino, modo] para Google Maps · p fichas de lugar · s fichas de estación
// nx tiempo hasta el siguiente paso · tk lleva billete o reserva
window.TRIP = [
{d:'2026-12-23',w:'Mié',n:'Llegada',goal:'Llegar al alojamiento sin prisas y dormir.',fix:['Ferry llega 20:00','Entrada hasta 23:30'],it:[
{t:'18:30',k:'comida',h:'Cena a bordo, antes de atracar',x:'Evita buscar restaurante de noche',nx:'1 h 30 min hasta atracar'},
{t:'20:00',k:'barco',h:'Llegada a Civitavecchia',x:'Grimaldi Lines. Desembarque con el coche hacia 20:30–21:00',tag:'Fijo',a:30,s:['port'],tk:1,nx:'Desembarque, unos 30–60 min'},
{t:'21:00',k:'coche',h:'Coche a Santa Marinella, Via Aurelia 507',x:'Por la Via Aurelia hacia el sur',go:['Via Aurelia 507, 00058 Santa Marinella','driving'],p:['smarinella'],nx:'25 min en coche, unos 20 km'},
{t:'21:30',k:'casa',h:'Entrada al alojamiento',x:'Permitida de 15:00 a 23:30. Avisad de que llegáis entre 21:30 y 22:00',tag:'Fijo',tk:1}],
more:[['Recordatorios',['Desayuno del 24 traído de Barcelona o del barco.','Si el ferry se retrasa, hay margen hasta las 23:30. Si no, llamad al alojamiento desde el barco.']]]},

{d:'2026-12-24',w:'Jue',n:'Coliseo, Foro y Trevi',goal:'Coliseo, Foro Romano y Palatino con vuestras entradas, comida rápida en Monti y Fontana di Trevi. Vuelta a las 17:12 para la cena de Nochebuena.',fix:['Tren 9:46','Coliseo 12:00','Vuelta 17:12'],it:[
{t:'08:30',k:'casa',h:'Compra para el 24, el 25 y los desayunos',x:'Por la mañana: por la tarde cerrarán muchos supermercados',tag:'Pendiente',go:['supermercato Santa Marinella','walking'],nx:'Guardar la compra en casa e ir a la estación (distancia por confirmar)'},
{t:'09:46',k:'tren',h:'Tren Santa Marinella → Roma Termini',x:'Llega 10:48. Tren 12781',a:30,go:['Stazione Santa Marinella','walking'],s:['smstation'],tk:1,nx:'1 h en tren'},
{t:'11:00',k:'metro',h:'Metro B Termini → Colosseo',x:'Dirección Laurentina, 2 paradas',go:['Colosseo metro Roma','transit'],s:['termini','colosseom'],tk:1,nx:'5 min en metro. Al salir, el Coliseo está enfrente'},
{t:'11:15',k:'pie',h:'Arco de Constantino y vuelta al Coliseo por fuera',x:'Tiempo de margen antes de la entrada. Haced la foto ahora: dentro hay mucha gente',go:['Arco di Costantino, Roma','walking'],p:['constantino'],nx:'Estad en la cola de vuestra entrada a las 11:45'},
{t:'12:00',k:'fijo',h:'Coliseo',x:'Entrada a las 12:00 con vuestros billetes (Coliseo, Foro y Palatino). Llegad 15 min antes por el control de seguridad. Unos 75 min',tag:'Reservado',a:30,go:['Colosseo, Roma','walking'],p:['colosseum'],tk:1,nx:'10 min a pie hasta Monti'},
{t:'13:20',k:'comida',h:'Comida rápida en Monti',x:'Pizza al corte o bocadillos, unos 40 min. Abajo tenéis sitios baratos',go:['Rione Monti, Roma','walking'],p:['monti'],nx:'10 min a pie hasta la entrada del Foro (Via dei Fori Imperiali o Largo della Salara Vecchia)'},
{t:'14:15',k:'visita',h:'Foro Romano y Palatino',x:'Con la misma entrada. Unos 90 min. Última entrada 15:30. Salid por el lado del Campidoglio o de Via dei Fori Imperiali',a:10,go:['Foro Romano, Roma','walking'],p:['forum','palatine'],tk:1,nx:'15–20 min a pie hasta Trevi, 1,2 km por Piazza Venezia'},
{t:'16:05',k:'visita',h:'Fontana di Trevi y helado',x:'Moneda de espaldas con la mano derecha por encima del hombro izquierdo',go:['Fontana di Trevi, Roma','walking'],p:['trevi'],nx:'5 min a pie hasta el metro Barberini'},
{t:'16:45',k:'metro',h:'Metro A Barberini → Termini',x:'Dirección Anagnina, 2 paradas',a:15,go:['Barberini metro Roma','walking'],s:['barberini'],tk:1,nx:'5 min en metro y 10 min hasta el andén'},
{t:'17:12',k:'tren',h:'Tren Termini → Santa Marinella',x:'Llega 18:12. Tren 4502. Reserva: 17:42 → 18:50',tag:'Fijo',a:20,s:['termini'],tk:1,nx:'1 h en tren'},
{t:'18:15',k:'casa',h:'Cena de Nochebuena en casa'}],
more:[['Si vais justos',['Recortad el Palatino y salid del Foro a las 15:30: Trevi queda a 15 min.']],['Si llueve',['Mantened el Coliseo con chubasquero, recortad el Foro y alargad la comida.']]]},

{d:'2026-12-25',w:'Vie',n:'Navidad: excursión y comida',goal:'Elegid una de las 4 excursiones de abajo: paseo por la mañana, comida y vuelta a casa por la tarde. Cena para llevar en Santa Marinella. Anochece sobre las 16:45. Hoy es Navidad: llamad antes, porque salvo La Collina no está confirmado qué abre.',fix:['Salida 10:30','Comida 13:30','Cena para llevar'],it:[
{t:'09:45',k:'casa',h:'Llamar al restaurante y encargar la cena',x:'Elegid la excursión (abajo) y llamad ya para reservar la comida y encargar la cena para llevar. Frase: «Buongiorno, siete aperti oggi? Avete un tavolo per quattro, due adulti e due bambini?»',tag:'Ahora',a:5},
{t:'10:30',k:'coche',h:'Salida en coche hacia el pueblo elegido',x:'Tiempos aproximados: Tarquinia y Tolfa unos 35 min, Bracciano unos 50 min, Civitavecchia unos 20 min',a:15,nx:'20–50 min en coche'},
{t:'11:15',k:'pie',h:'Paseo por el pueblo',x:'Mejor pasear antes de comer: por la tarde anochece pronto. Plan de cada pueblo abajo'},
{t:'13:30',k:'fijo',h:'Comida de Navidad',x:'En el restaurante de la opción elegida. Cambiad la hora si al reservar os dan otra',tag:'Reservar',a:30},
{t:'15:30',k:'pie',h:'Último paseo con luz',x:'Anochece sobre las 16:45'},
{t:'16:15',k:'coche',h:'Vuelta a Santa Marinella',a:15,go:['Via Aurelia 507, 00058 Santa Marinella','driving'],nx:'20–50 min en coche'},
{t:'19:30',k:'comida',h:'Recoger la cena para llevar',x:'La Stella (Via Aurelia 353) o Il Sole (Via Aurelia 593). Detalles abajo',a:15,go:['Pizzeria La Stella, Via Aurelia 353, Santa Marinella','driving']},
{t:'20:00',k:'casa',h:'Cena en casa',x:'Mañana Roma: salida de casa a las 9:00 para el tren de las 9:39'}],
opts:[
 {n:'1. Tarquinia',tm:'Unos 35 min en coche',why:'La recomendada. Pueblo medieval con torres, murallas y una ruta de 14 belenes por iglesias y museos (sin horarios publicados).',plan:['Aparcad junto a las murallas y entrad por la Barriera San Giusto.','Paseo por el centro: Piazza Matteotti, torres y belenes.','Mirador de Santa Maria in Castello, sobre el campo.'],go:'Tarquinia',food:{n:'L\'Alberata',tel:'+393282346293',tt:'328 234 6293',p:'Unos 116 € los cuatro (precio medio de TheFork)'}},
 {n:'2. Bracciano',tm:'Unos 50 min en coche',why:'Lago y castillo Orsini (por fuera: no sé si abre hoy). El único restaurante con menú de Navidad confirmado.',plan:['Aparcad en el centro y subid al castillo.','Bajad al lago a pasear por la orilla.'],go:'Castello Orsini-Odescalchi, Bracciano',food:{n:'La Collina',tel:'+393497563259',tt:'349 756 3259',p:'Menú de Navidad: 55 € adulto y 35 € niño, 180 € en total con agua y vino. Hay que reservar'}},
 {n:'3. Tolfa',tm:'Unos 35 min en coche, con curvas',why:'Pueblo de montaña con las ruinas de la Rocca y vistas hasta el mar.',plan:['Aparcad abajo y subid andando a la Rocca de Tolfa.','Paseo por el centro histórico.'],go:'Rocca di Tolfa',food:{n:'La Loggia',tel:'+39076693443',tt:'0766 93443',p:'Precio sin confirmar'}},
 {n:'4. Civitavecchia',tm:'Unos 20 min en coche',why:'Lo más cerca y fácil con niños: puerto, Forte Michelangelo y paseo marítimo.',plan:['Paseo por el puerto y el Forte Michelangelo (exterior).','Piazza Leandra y paseo marítimo.'],go:'Forte Michelangelo, Civitavecchia',food:{n:'Il Marchigiano',tel:'+390766560103',tt:'0766 560103',p:'Unos 120 € los cuatro. Restaurante y pizzería'}}],
dinner:[
 {n:'La Stella',d:'Via Aurelia 353, Santa Marinella',tel:'+390766535868',tt:'0766 535868',x:'Pizzería y asador. Horario habitual 10:00–23:00 todos los días; hoy sin confirmar. La más práctica'},
 {n:'Il Sole',d:'Via Aurelia 593, Santa Marinella',tel:'+390766530011',tt:'0766 530011',x:'Pizzería, cerca de casa. Hoy sin confirmar'}],
more:[['Si nada abre',['Pedid algo para llevar en el restaurante donde comáis.','Supermercados: hoy casi todos cerrados.']],['Mañana',['Salida de casa a las 9:00 para el tren de las 9:39. Mañana toca San Pedro, Panteón y Boca de la Verdad: reservad hoy en Fortunata si podéis.']]]},

{d:'2026-12-26',w:'Sáb',n:'San Pedro, Panteón y Boca de la Verdad',goal:'San Pedro, Sant’Angelo, Navona, Panteón por fuera, Campidoglio y la Boca de la Verdad (unos 5 km a pie). Santo Stefano (festivo): Ángelus del Papa a las 12:00 en la plaza. Previsión: soleado, con aviso amarillo por viento.',fix:['Tren 9:39','Ángelus 12:00','Fortunata 14:30','Vuelta 18:12'],it:[
{t:'09:00',k:'casa',h:'Salir de casa hacia la estación',x:'Billetes en la app de Trenitalia o en la máquina de la estación',a:15,go:['Stazione Santa Marinella','walking'],s:['smstation'],nx:'Llegad al andén unos 10 min antes'},
{t:'09:39',k:'tren',h:'Tren Santa Marinella → Roma Termini',x:'Llega 10:50. Tren 12525, solo festivos. Hoy es festivo: confirmadlo en la app de Trenitalia; si no pasa, el siguiente es el de las 10:51',tag:'Confirmar',a:30,go:['Stazione Santa Marinella','walking'],s:['smstation'],tk:1,nx:'1 h 10 min en tren'},
{t:'11:00',k:'metro',h:'Metro A Termini → Ottaviano',x:'Dirección Battistini, 6 paradas',go:['Ottaviano metro Roma','transit'],s:['termini','ottaviano'],tk:1,nx:'15 min en metro y 10 min a pie hasta la plaza'},
{t:'11:30',k:'visita',h:'Plaza de San Pedro, belén y árbol',x:'A las 12:00 el Papa reza el Ángelus de San Esteban desde la ventana (si está en Roma). Horario de la Basílica el 26 sin confirmar. Los Museos Vaticanos están cerrados hoy. Plaza muy llena: vigilad a los niños y las mochilas. Basílica después, si la cola es corta',go:['Piazza San Pietro, Roma','walking'],p:['stpeter'],nx:'10 min a pie, 900 m'},
{t:'12:30',k:'pie',h:'Via della Conciliazione y Castel Sant’Angelo (exterior)',go:['Castel Sant\'Angelo, Roma','walking'],p:['conciliazione','castel'],nx:'12 min a pie, 800 m'},
{t:'13:00',k:'pie',h:'Puente de Sant’Angelo y Piazza Navona',x:'Mercadillo de Navidad. Tenéis hasta las 14:10 con calma',go:['Piazza Navona, Roma','walking'],p:['pontesa','navona'],nx:'8 min a pie, 500 m'},
{t:'14:20',k:'visita',h:'Panteón por fuera',x:'Hoy solo la fachada y la plaza: la visita por dentro pasa a mañana a las 16:30',go:['Pantheon, Roma','walking'],p:['pantheon'],nx:'En la misma plaza'},
{t:'14:30',k:'comida',h:'Comida: Osteria da Fortunata (Panteón)',x:'Piazza della Rotonda 6. Tel. +39 06 6066 7391. Mesa reservada a las 14:30',tag:'Reservado',go:['Osteria da Fortunata, Piazza della Rotonda 6, Roma','walking'],tk:1,nx:'10 min a pie hasta Piazza Venezia, 700 m'},
{t:'15:50',k:'visita',h:'Piazza Venezia y Vittoriano',x:'Exterior, de paso: hoy va rápido',go:['Altare della Patria, Roma','walking'],p:['vittoriano'],nx:'5 min a pie, escalinata'},
{t:'16:05',k:'visita',h:'Campidoglio y mirador sobre el Foro',x:'Vistazo rápido al mirador y bajad',go:['Piazza del Campidoglio, Roma','walking'],p:['campidoglio'],nx:'10 min a pie, 800 m'},
{t:'16:30',k:'visita',h:'Boca de la Verdad',x:'En el pórtico de Santa Maria in Cosmedin. Suele haber cola corta; cierra hacia las 17:00 en invierno; el 26, horario sin confirmar. Donativo voluntario',a:10,go:['Bocca della Verità, Roma','walking'],p:['bocca'],nx:'5 min a pie hasta el Circo Massimo'},
{t:'17:00',k:'pie',h:'Circo Massimo',x:'Vistas al Palatino. Metro al final de la explanada',go:['Circo Massimo metro Roma','walking'],p:['circomassimo'],nx:'10 min a pie hasta el metro'},
{t:'17:20',k:'metro',h:'Metro B Circo Massimo → Termini',x:'Dirección Rebibbia o Jonio, 4 paradas',a:10,go:['Circo Massimo metro Roma','walking'],s:['circomassimom','termini'],tk:1,nx:'10 min en metro y 15 min hasta el andén'},
{t:'18:12',k:'tren',h:'Tren Termini → Santa Marinella',x:'Llega 19:10. RV 4138. Reserva: 20:12 → 21:08. Festivo: confirmadlo',tag:'Confirmar',a:20,s:['termini'],tk:1}],
more:[['Si vais justos',['Saltad el Campidoglio y bajad directos desde Piazza Venezia a la Boca de la Verdad (15 min).']],['Si llueve',['Más tiempo dentro de San Pedro y del Panteón; la Boca de la Verdad está bajo techo.']]]},

{d:'2026-12-27',w:'Dom',n:'Roma: Popolo, Plaza de España y Campidoglio',goal:'Piazza del Popolo, Pincio, Trinità dei Monti y Plaza de España; comida rápida de pasta; Corso, Panteón (opcional, si hay entrada) y el Campidoglio al atardecer, con luces al final.',fix:['Tren 9:39','Pasta 13:00','Campidoglio al atardecer','Vuelta 18:42'],it:[
{t:'09:00',k:'casa',h:'Salir de casa hacia la estación',x:'Billetes en la app de Trenitalia o en la máquina de la estación',a:15,go:['Stazione Santa Marinella','walking'],s:['smstation'],nx:'Llegad al andén unos 10 min antes'},
{t:'09:39',k:'tren',h:'Tren Santa Marinella → Roma Termini',x:'Llega 10:50. Tren 12525, solo festivos. Salid de casa a las 9:00',a:30,go:['Stazione Santa Marinella','walking'],s:['smstation'],tk:1,nx:'1 h en tren'},
{t:'11:00',k:'metro',h:'Metro A Termini → Flaminio',x:'Dirección Battistini, 4 paradas. Salida Piazza del Popolo',go:['Flaminio metro Roma','transit'],s:['termini'],tk:1,nx:'10 min en metro y 2 min a pie: la Porta del Popolo está enfrente'},
{t:'11:20',k:'visita',h:'Piazza del Popolo',x:'Las iglesias gemelas, el obelisco y Santa Maria del Popolo (Caravaggio dentro, si está abierta)',go:['Piazza del Popolo, Roma','walking'],p:['popolo'],nx:'10 min de escaleras hasta el Pincio'},
{t:'11:45',k:'visita',h:'Mirador del Pincio',go:['Terrazza del Pincio, Roma','walking'],p:['pincio'],nx:'15 min a pie, 1 km por Viale della Trinità dei Monti (pasando Villa Medici)'},
{t:'12:20',k:'pie',h:'Villa Medici y Trinità dei Monti',x:'Vistas sobre Roma desde lo alto de la escalinata',go:['Trinità dei Monti, Roma','walking'],p:['steps'],nx:'Bajad la escalinata'},
{t:'12:35',k:'visita',h:'Plaza de España y Fontana della Barcaccia',go:['Piazza di Spagna, Roma','walking'],p:['steps'],nx:'3 min a pie hasta Via della Croce'},
{t:'13:00',k:'comida',h:'Comida rápida: Pastificio Guerra',x:'Via della Croce 8. Pasta fresca, unos 5 € el plato, dos pastas al día, de pie o para llevar. Abre a las 13:00 el domingo; suele haber cola. Alternativas abajo',go:['Pastificio Guerra, Via della Croce 8, Roma','walking'],nx:'5 min a pie hasta Via Condotti'},
{t:'13:45',k:'pie',h:'Via Condotti y Via del Corso',x:'Hasta Piazza Colonna y de ahí al Panteón, 1 km',go:['Piazza Colonna, Roma','walking'],p:['condotti','corso','colonna'],nx:'10 min a pie hasta el Panteón'},
{t:'14:15',k:'visita',h:'Panteón (opcional)',x:'Domingo 9:00–19:00, taquilla hasta las 18:00. 7 € adulto, gratis menores de 18. Se venden entradas en taquilla y máquinas allí mismo. Sin entrada, vedlo por fuera y pasad antes al Campidoglio',tag:'Sin entrada',go:['Pantheon, Roma','walking'],p:['pantheon'],tk:1,nx:'10 min a pie hasta Piazza Venezia, 700 m'},
{t:'15:30',k:'visita',h:'Piazza Venezia y Campidoglio',x:'Subid la Cordonata de Miguel Ángel y asomaos a la terraza de detrás del Palazzo Senatorio: el Foro al atardecer (anochece sobre las 16:45). Sin Panteón, llegad antes y con más calma',go:['Piazza del Campidoglio, Roma','walking'],p:['vittoriano','campidoglio'],nx:'5 min a pie hasta Via del Corso'},
{t:'16:45',k:'pie',h:'Via del Corso con luces',x:'Desde Piazza Venezia hasta Piazza Colonna y Via del Tritone',go:['Via del Corso, Roma','walking'],p:['corso','colonna'],nx:'15 min a pie hasta el metro Barberini'},
{t:'17:45',k:'metro',h:'Metro A Barberini → Termini',x:'Dirección Anagnina, 2 paradas',a:15,go:['Barberini metro Roma','walking'],s:['barberini'],tk:1,nx:'5 min en metro y 10 min hasta el andén'},
{t:'18:42',k:'tren',h:'Tren Termini → Santa Marinella',x:'Llega 19:51. Tren 12542. Reserva: 20:12 → 21:08. Horario de festivo: confirmadlo',tag:'Confirmar',a:20,s:['termini'],tk:1}],
more:[['Si tenéis entrada al Panteón a las 16:30',['Campidoglio a las 14:30 y Panteón después; luces del Corso a la salida.']],['Si llueve',['Pincio y Trinità rápidos; más tiempo en el Panteón (cubierto) y en la Galleria Alberto Sordi (Piazza Colonna). El Campidoglio, solo si escampa.']]]},
{d:'2026-12-28',w:'Lun',n:'Costa y ferry',goal:'Día tranquilo con el coche cargado. En el puerto a las 19:15; límite de check-in 20:00.',fix:['Salida casa 10:00','Check-in 20:00','Ferry 22:00'],it:[
{t:'09:30',k:'casa',h:'Maletas al coche y salida del alojamiento',x:'Límite 10:00',tag:'Fijo',a:30,nx:'5 min hasta el paseo marítimo'},
{t:'09:45',k:'pie',h:'Paseo marítimo y Castello Odescalchi (exterior)',x:'Último capuchino',go:['Castello Odescalchi, Santa Marinella','walking'],p:['smarinella','odescalchi']},
{t:'11:15',k:'coche',h:'Coche a Santa Severa',a:10,go:['Castello di Santa Severa','driving'],nx:'10 min en coche'},
{t:'11:30',k:'visita',h:'Castello di Santa Severa y pueblo navideño',x:'Abre 11:30–19:00. Atracciones 5 € adultos, gratis menores de 14 (confirmad)',p:['severa'],tk:1},
{t:'13:30',k:'comida',h:'Comida en el castillo o junto a la playa',x:'Informal'},
{t:'15:00',k:'coche',h:'Coche a Civitavecchia',a:10,go:['Forte Michelangelo, Civitavecchia','driving'],nx:'25 min en coche'},
{t:'15:30',k:'pie',h:'Forte Michelangelo, Vanvitelli, Piazza Leandra y paseo marítimo',x:'Unos 2 km a pie',go:['Piazza Leandra, Civitavecchia','walking'],p:['forte','vanvitelli','civitavecchia']},
{t:'17:30',k:'comida',h:'Merienda y descanso'},
{t:'18:15',k:'comida',h:'Cena temprana o comprar cena para el barco',x:'Muchos restaurantes abren a las 19:00',nx:'10 min en coche hasta el puerto'},
{t:'19:15',k:'fijo',h:'Llegada al puerto: check-in Grimaldi',x:'Límite 20:00',tag:'Fijo',a:30,go:['Porto di Civitavecchia Grimaldi Lines','driving'],s:['port'],tk:1},
{t:'22:00',k:'barco',h:'Salida del ferry',x:'Llegada a Barcelona el 29 a las 19:00',tag:'Fijo',tk:1}],
more:[['Recordatorios',['Nada a la vista en el coche; aparcad en sitios concurridos.','Mochila para el barco: pijamas, cargadores, medicinas y abrigo.']]]}
];

// Fichas de lugares: n nombre · i historia · kid curiosidad para los niños · tip consejo práctico
window.PLACES = {
smarinella:{n:'Santa Marinella',i:'Pueblo de veraneo de los romanos desde hace siglos. Aquí estaba Punicum, un pequeño puerto etrusco, y en época romana la costa se llenó de villas junto al mar.',kid:'Buscad en el paseo marítimo los restos de piedra antigua junto al agua: los romanos ya venían aquí a la playa.'},
odescalchi:{n:'Castello Odescalchi',i:'Castillo medieval junto al mar que domina el puerto de Santa Marinella. Pertenece a la familia Odescalchi y es privado.',tip:'Se ve por fuera desde el puerto deportivo; no contéis con entrar.'},
stpeter:{n:'Plaza de San Pedro',i:'La diseñó Bernini entre 1656 y 1667. La columnata, con 284 columnas en cuatro filas y 140 estatuas de santos encima, representa los brazos de la Iglesia que abrazan a quien llega. El obelisco egipcio del centro lo trajo a Roma el emperador Calígula.',kid:'Buscad el disco de piedra en el suelo entre el obelisco y una de las fuentes: si os ponéis encima, las cuatro filas de columnas se ven como una sola.',tip:'En Navidad hay un gran belén y un árbol en la plaza.'},
conciliazione:{n:'Via della Conciliazione',i:'Avenida abierta entre 1936 y 1950 para unir el Vaticano con el río. Para hacerla se derribó un barrio medieval entero. Su nombre recuerda la «conciliación» entre Italia y el Papa de 1929.'},
castel:{n:'Castel Sant’Angelo',i:'Empezó siendo el mausoleo del emperador Adriano, hacia el año 135. Después fue fortaleza y refugio de los papas, unido al Vaticano por un pasadizo elevado, el Passetto. El ángel de la cima recuerda la leyenda del fin de una peste en el año 590.',kid:'Buscad el pasadizo amurallado que sale del castillo hacia el Vaticano: por ahí escapaban los papas en peligro.'},
pontesa:{n:'Puente de Sant’Angelo',i:'Puente construido por Adriano para llegar a su mausoleo. Los diez ángeles de mármol que lo adornan se hicieron en el taller de Bernini en el siglo XVII; cada uno lleva un objeto de la Pasión.',kid:'Contad los ángeles y adivinad qué lleva cada uno: una corona de espinas, unos clavos, una esponja…'},
navona:{n:'Piazza Navona',i:'Tiene forma alargada porque está construida sobre el estadio del emperador Domiciano, del siglo I, donde se hacían carreras y competiciones. En el centro está la Fuente de los Cuatro Ríos de Bernini (1651): Nilo, Danubio, Ganges y Río de la Plata.',kid:'El Nilo tiene la cabeza tapada con un paño porque cuando se hizo la fuente nadie sabía dónde nacía ese río.',tip:'En diciembre hay mercadillo de Navidad con puestos y tiovivo.'},
pantheon:{n:'Panteón',i:'Templo romano reconstruido por Adriano hacia el año 125. Su cúpula de hormigón, de 43 metros, sigue siendo la más grande del mundo sin armadura de hierro. La altura hasta el óculo es igual a su diámetro: dentro cabría una esfera perfecta. Aquí está enterrado el pintor Rafael.',kid:'El agujero del techo, el óculo, mide 9 metros y no tiene cristal: cuando llueve, entra el agua. Buscad los agujeritos del suelo por donde se va.'},
trevi:{n:'Fontana di Trevi',i:'La fuente barroca más famosa de Roma, de Nicola Salvi, terminada en 1762. En el centro está Océano en un carro tirado por caballos marinos. El agua llega por el Aqua Virgo, un acueducto romano del año 19 a. C. que aún funciona.',kid:'La tradición dice que, si lanzáis una moneda de espaldas con la mano derecha por encima del hombro izquierdo, volveréis a Roma. Las monedas se recogen y se donan a Cáritas.'},
steps:{n:'Plaza de España y escalinata',i:'La escalinata, de 1725, sube hasta la iglesia de Trinità dei Monti. Se llama «de España» porque aquí estaba la embajada española ante el Papa. Abajo está la Fontana della Barcaccia, con forma de barca medio hundida.',kid:'La barca recuerda una inundación del río Tíber que dejó una barca varada en la plaza.',tip:'Está prohibido sentarse en la escalinata; hay multa.'},
babuino:{n:'Via del Babuino',i:'Su nombre viene de una estatua antigua de Sileno tan fea que los romanos la llamaron «el babuino». Es una de las «estatuas parlantes» donde la gente colgaba críticas anónimas.',kid:'Buscad la estatua del babuino en una fuente junto a la iglesia de Sant’Atanasio.'},
popolo:{n:'Piazza del Popolo',i:'Era la puerta norte de Roma para quien llegaba por la Via Flaminia. En el centro hay un obelisco egipcio del faraón Ramsés II que trajo el emperador Augusto. Las dos iglesias «gemelas» enmarcan la entrada a tres calles en forma de tridente.',kid:'Las iglesias gemelas no son iguales: una tiene la cúpula redonda y la otra ovalada. ¿Sabéis cuál es cuál?'},
pincio:{n:'Mirador del Pincio',i:'Terraza diseñada por Giuseppe Valadier a principios del siglo XIX, con una de las mejores vistas de Roma: la plaza a vuestros pies y la cúpula de San Pedro al fondo. El paseo tiene bustos de italianos famosos.',kid:'En el parque hay un reloj de agua de 1867 que funciona con la fuerza del agua.'},
colarienzo:{n:'Via Cola di Rienzo',i:'Calle comercial del barrio de Prati, construido después de 1870. Lleva el nombre de Cola di Rienzo, un tribuno que en el siglo XIV intentó devolver a Roma la gloria de la república antigua.'},
condotti:{n:'Via dei Condotti',i:'Su nombre viene de los conductos del acueducto Aqua Virgo que pasaban por debajo. Hoy es la calle de las tiendas de lujo. Aquí está el Antico Caffè Greco, abierto en 1760.'},
corso:{n:'Via del Corso',i:'Sigue el trazado de la antigua Via Lata. Se llama «del Corso» por las carreras de caballos sin jinete del carnaval romano. En Navidad se llena de luces.'},
colonna:{n:'Piazza Colonna',i:'Su columna de casi 30 metros, del siglo II, cuenta en relieve las guerras del emperador Marco Aurelio. Junto a ella está el Palazzo Chigi, sede del Gobierno italiano.',kid:'Los relieves suben en espiral como un cómic de piedra: intentad seguir a los soldados con la vista.'},
colosseum:{n:'Coliseo',i:'Anfiteatro Flavio, inaugurado por el emperador Tito en el año 80 con cien días de juegos. Cabían unos 50.000 espectadores, que entraban por 80 arcos numerados. Debajo de la arena, el hipogeo escondía jaulas y montacargas para sacar animales y gladiadores por sorpresa.',kid:'Para dar sombra, marineros de la flota romana desplegaban un toldo gigante, el velarium, sobre las gradas.',tip:'Entrada nominativa: llevad el DNI de todos.'},
monti:{n:'Barrio de Monti',i:'El barrio más antiguo de Roma. En época romana era la Suburra, una zona popular y bulliciosa junto a los foros. Hoy tiene calles estrechas, plazas pequeñas y muchas trattorias.'},
forum:{n:'Foro Romano',i:'Durante siglos fue el centro de la vida de Roma: templos, tribunales, el Senado y mercados. Por la Via Sacra desfilaban los generales victoriosos. En el templo de Julio César se quemó su cuerpo en el año 44 a. C.',kid:'Buscad el Arco de Tito: en sus relieves se ve a soldados romanos llevándose un gran candelabro de siete brazos.'},
palatine:{n:'Palatino',i:'Según la leyenda, aquí fundó Rómulo la ciudad en el 753 a. C. Después los emperadores construyeron sus palacios en esta colina; de «Palatino» viene la palabra «palacio».',kid:'Desde arriba se ve el Circo Máximo, donde corrían las cuadrigas.'},
constantino:{n:'Arco de Constantino',i:'Arco triunfal del año 315 que celebra la victoria de Constantino en el Puente Milvio. Muchos de sus relieves se reaprovecharon de monumentos más antiguos de Trajano, Adriano y Marco Aurelio.',kid:'Buscad las cabezas de los emperadores: algunas se cambiaron para que todas se parecieran a Constantino.'},
bocca:{n:'Boca de la Verdad',i:'Gran disco de mármol con cara de dios del río, seguramente una tapa de alcantarilla romana del siglo I. Está en el pórtico de Santa Maria in Cosmedin desde el siglo XVII. La leyenda dice que muerde la mano de quien miente.',kid:'Por turnos, meted la mano y decid algo verdadero... o algo falso, a ver qué pasa. Salió en la película Vacaciones en Roma.'},
circomassimo:{n:'Circo Massimo',i:'Aquí se celebraban las carreras de cuadrigas. Cabían unas 150.000 personas, más que en cualquier estadio de fútbol actual. Hoy es una gran explanada de hierba.',kid:'Medía unos 600 metros: echad una carrera corta como si fuerais carros romanos.'},
campidoglio:{n:'Piazza del Campidoglio',i:'Miguel Ángel diseñó esta plaza en el siglo XVI sobre la colina más sagrada de la Roma antigua. En el centro hay una copia de la estatua ecuestre de Marco Aurelio. Hoy es el ayuntamiento de Roma.',kid:'Buscad la loba que amamanta a Rómulo y Remo, el símbolo de Roma.',tip:'Detrás del palacio del ayuntamiento hay un mirador gratuito sobre todo el Foro.'},
vittoriano:{n:'Vittoriano',i:'Monumento a Víctor Manuel II, primer rey de la Italia unida, terminado en 1935. Guarda la tumba del Soldado Desconocido, vigilada siempre por dos soldados. Los romanos lo llaman «la máquina de escribir» o «la tarta de boda».',tip:'Hay una terraza panorámica en lo alto con ascensor de pago.'},
miracoli:{n:'Piazza dei Miracoli',i:'Prado verde donde se reúnen la Catedral, el Baptisterio, el Campanario (la Torre) y el Camposanto. Es Patrimonio de la Humanidad desde 1987. El nombre de «plaza de los milagros» se lo dio el escritor Gabriele D’Annunzio.'},
duomopisa:{n:'Catedral de Pisa',i:'Empezada en 1064 con el dinero de las victorias navales de Pisa, es la obra maestra del románico pisano. Dentro destaca el púlpito de Giovanni Pisano.',kid:'Cuenta la leyenda que Galileo descubrió cómo funciona el péndulo mirando oscilar una lámpara de esta catedral.'},
tower:{n:'Torre inclinada',i:'Es el campanario de la catedral. Se empezó en 1173 y empezó a inclinarse durante la obra porque el suelo es blando. Mide unos 56 metros y tiene siete campanas. Entre 1990 y 2001 se enderezó un poco para que no se cayera.',kid:'Dice la leyenda que Galileo dejó caer dos bolas de distinto peso desde arriba para demostrar que caen a la misma velocidad.',tip:'251 escalones. No se pueden subir bolsos: se dejan en consigna.'},
baptistery:{n:'Baptisterio',i:'El baptisterio más grande de Italia, empezado en 1152. Su forma redonda crea un eco extraordinario.',kid:'A menudo un vigilante canta unas notas y el eco las mezcla como si fuera un coro.'},
camposanto:{n:'Camposanto',i:'Cementerio monumental con claustro. Según la tradición, se rellenó con tierra del Gólgota traída de las Cruzadas. Sus frescos sufrieron mucho en un bombardeo de 1944 y se han ido restaurando.'},
borgostretto:{n:'Borgo Stretto',i:'Calle medieval con soportales, la más elegante del centro de Pisa, llena de tiendas y cafés.',tip:'Probad la cecina, una torta fina de garbanzo típica de la costa toscana.'},
cavalieri:{n:'Piazza dei Cavalieri',i:'Centro político de la Pisa medieval. El Palazzo della Carovana, con la fachada decorada por Vasari, es hoy la Scuola Normale, una de las universidades más prestigiosas de Italia. Aquí estaba la torre donde Dante sitúa al conde Ugolino.'},
pontemezzo:{n:'Ponte di Mezzo',i:'El puente central de Pisa sobre el río Arno. Cada último sábado de junio se celebra aquí el Gioco del Ponte, en el que los dos lados de la ciudad empujan un carro para ganar el puente.'},
severa:{n:'Castello di Santa Severa',i:'Castillo junto al mar, levantado sobre Pyrgi, el antiguo puerto etrusco de Caere. Cerca se encontraron las láminas de oro de Pyrgi, de hacia el 500 a. C., con textos en etrusco y fenicio.',kid:'En Navidad hay pueblo navideño con pista de hielo y laberinto.'},
forte:{n:'Forte Michelangelo',i:'Fortaleza del siglo XVI que defendía el puerto de Civitavecchia de los piratas. La empezó Bramante y se dice que Miguel Ángel diseñó su torre principal.',tip:'Los lunes el patio no tiene acceso ordinario: se ve por fuera.'},
vanvitelli:{n:'Fontana del Vanvitelli',i:'Fuente del siglo XVIII del arquitecto Luigi Vanvitelli, el mismo que hizo el gran palacio real de Caserta.'},
civitavecchia:{n:'Civitavecchia',i:'Puerto de Roma desde que el emperador Trajano construyó aquí un gran puerto a principios del siglo II. Su nombre significa «ciudad vieja».'}
};

// Fichas de estaciones: n nombre · st pasos para orientarse
window.STATIONS = {
smstation:{n:'Estación de Santa Marinella',st:['Comprad el billete regional a «Roma Termini» en la app de Trenitalia o en la máquina de la estación.','Si es de papel, validadlo en la máquina verde o blanca del andén antes de subir. Si es digital y no lleva tren ni hora, haced el check-in en la app antes de subir.','Los trenes a Roma van hacia el sur. Mirad en la pantalla de salidas el número de tren y el andén.','Niños: los menores de 4 años viajan gratis y de 4 a 11 suelen pagar la mitad (confirmadlo al comprar).']},
termini:{n:'Roma Termini',st:['Es la estación grande de Roma. Al bajar del tren, caminad hacia la cabecera de los andenes y el vestíbulo principal.','Para el metro, seguid las señales rojas con la «M»: está debajo de la estación.','Línea A: dirección Battistini para Spagna y Ottaviano (San Pedro).','Línea B: dirección Laurentina para Colosseo.','Billete BIT de 1,50 € para 100 minutos, en las máquinas o pagando con tarjeta contactless en el torno (una tarjeta por persona). Según ATAC, los menores de 10 años viajan gratis: confirmadlo.','Para volver: en el panel «Partenze» buscad el número de tren; el andén se anuncia unos 10–15 minutos antes. Llegad con margen.','Cuidado con los carteristas en el metro y en los andenes.']},
ottaviano:{n:'Metro Ottaviano',st:['Salid a la calle y bajad por Via Ottaviano hacia el sur.','En unos 10 minutos llegáis a la columnata de San Pedro.']},
spagnam:{n:'Metro Spagna',st:['La salida a Piazza di Spagna es por un pasillo largo: seguid «Piazza di Spagna».','La estación también tiene salida con escaleras mecánicas hacia Villa Borghese y el Pincio.']},
barberini:{n:'Metro Barberini',st:['Entrada en Piazza Barberini, junto a la Fuente del Tritón.','Dirección Anagnina: Repubblica y luego Termini.','Si estuviera cerrada, id a pie hasta Repubblica (10 min) o hasta Termini (20 min).']},
cipro:{n:'Metro Cipro',st:['Está a unos 300 m del restaurante Disotto.','Dirección Anagnina: Ottaviano, Lepanto, Flaminio y Spagna.','El día 25 el metro vuelve a funcionar desde las 16:30.']},
colosseom:{n:'Metro Colosseo',st:['Al salir a la calle tenéis el Coliseo enfrente.','Para volver a Termini: dirección Rebibbia o Jonio, 2 paradas.']},
circomassimom:{n:'Metro Circo Massimo',st:['La entrada está en el extremo del Circo Massimo más cercano a la FAO (Viale Aventino).','Línea B, dirección Rebibbia o Jonio: 4 paradas hasta Termini.','En Termini seguid los carteles de Treni: el andén del regional suele estar al fondo.']},
venezia:{n:'Bus en Piazza Venezia',st:['Los buses 64 y 40 van a Termini desde las paradas de Piazza Venezia y Via del Plebiscito.','Validad el billete al subir o pagad con tarjeta contactless en la máquina del bus, una por persona.','El 64 es famoso por los carteristas: mochilas delante.']},
pisapark:{n:'Aparcamiento en Pisa',st:['Poned el navegador directo al aparcamiento, no al centro: el centro es ZTL con cámaras y multa automática.','Guardad una foto del sitio donde dejáis el coche y del ticket.','Seguid las indicaciones a «Piazza dei Miracoli» o «Torre», unos 10 minutos a pie.']},
port:{n:'Puerto de Civitavecchia',st:['El puerto es grande: seguid las indicaciones de «Grimaldi Lines» y de embarque.','Con coche, id directos a la zona de embarque de Grimaldi y tened a mano la reserva y los DNI.','Check-in como tarde a las 20:00 el día 28; la salida es a las 22:00.','En el barco no se puede volver al garaje: subid con la mochila de noche.']}
};

// Frases en italiano: [español, italiano, pronunciación aproximada]
window.PHRASES = [
['Saludos',[
['Hola / Adiós (informal)','Ciao','chao'],
['Buenos días','Buongiorno','buon-yór-no'],
['Buenas tardes / noches','Buonasera','buona-sé-ra'],
['Por favor','Per favore','per fa-vó-re'],
['Gracias','Grazie','grá-tsie'],
['Perdone','Mi scusi','mi scú-si'],
['¿Habla español o inglés?','Parla spagnolo o inglese?','par-la spa-ñó-lo o in-glé-se']]],
['En el restaurante',[
['Una mesa para cuatro, por favor','Un tavolo per quattro, per favore','un tá-vo-lo per cuá-tro'],
['Tenemos una reserva a nombre de…','Abbiamo una prenotazione a nome di…','a-biá-mo una pre-no-ta-tsió-ne'],
['¿Tienen menú infantil?','Avete un menù per bambini?','a-vé-te un me-nú per bam-bí-ni'],
['Agua sin gas / con gas','Acqua naturale / frizzante','á-cua na-tu-rá-le / fri-tsán-te'],
['La cuenta, por favor','Il conto, per favore','il cón-to'],
['¿Se puede pagar con tarjeta?','Posso pagare con la carta?','pó-so pa-gá-re con la cár-ta'],
['Un helado de chocolate y uno de fresa','Un gelato al cioccolato e uno alla fragola','un ye-lá-to al cho-co-lá-to']]],
['Transporte',[
['Un billete para Roma Termini','Un biglietto per Roma Termini','un bi-lié-to per Ro-ma Tér-mi-ni'],
['¿De qué andén sale el tren a Santa Marinella?','Da quale binario parte il treno per Santa Marinella?','da cuá-le bi-ná-rio pár-te il tré-no'],
['¿Este tren para en Santa Marinella?','Questo treno ferma a Santa Marinella?','cués-to tré-no fér-ma'],
['¿Dónde está la parada del autobús?','Dov’è la fermata dell’autobus?','do-vé la fer-má-ta'],
['¿Dónde está el baño?','Dov’è il bagno?','do-vé il bá-ño']]],
['Niños',[
['Mi hijo tiene ocho años','Mio figlio ha otto anni','mío fí-lio a ó-to á-ni'],
['¿Hay descuento para niños?','C’è uno sconto per bambini?','che ú-no scón-to per bam-bí-ni'],
['Hemos perdido a un niño','Abbiamo perso un bambino','a-biá-mo pér-so un bam-bí-no']]],
['Emergencias',[
['¡Ayuda!','Aiuto!','a-iú-to'],
['Necesito un médico','Ho bisogno di un medico','o bi-só-ño di un mé-di-co'],
['¿Dónde está la farmacia?','Dov’è la farmacia?','do-vé la far-ma-chí-a'],
['Llame a una ambulancia','Chiami un’ambulanza','quiá-mi u-nam-bu-lán-tsa'],
['Me han robado la cartera','Mi hanno rubato il portafoglio','mi á-no ru-bá-to il por-ta-fó-lio']]]
];

// Contactos fijos. El resto los añade el usuario en la app.
window.CONTACTS = [
['Emergencias (toda la UE)','112','Policía, bomberos y ambulancia. Gratis desde cualquier móvil.']
];

// Dónde comprar o reservar y qué rellenar. Se asigna a cada paso por su clave b.
window.BUY = {
trenitalia:{l:'Trenitalia',u:'https://www.trenitalia.com/',why:'Billete regional, sin plaza asignada. También en la app de Trenitalia o en la máquina de la estación.'},
metro:{l:'ATAC (metro y bus de Roma)',u:'https://www.atac.roma.it/',why:'No hace falta comprar antes: pasad la tarjeta contactless por el torno, una por persona. También hay billetes BIT en máquinas y estancos.',f:[['Qué hacer','Acercar la tarjeta o el móvil al lector del torno'],['Cuántas','Una tarjeta distinta por cada adulto'],['Niños','El de 8 años va gratis (menores de 10 con un adulto que paga). El de 11 paga: billete BIT de 1,50 € o su propia tarjeta']]},
birg:{l:'BIRG (billete de día de Lazio)',u:'https://www.trenitalia.com/it/regionale/lazio/integrazioni-tariffarielazio.html',why:'Para los 2 adultos, sí: Santa Marinella está en la zona C y el BIRG a Roma es de 4 zonas, 11,50 € (confirmado en ATAC). Sueltos saldrían a unos 13–14,50 € por adulto y día. Para los niños NO: en tren pagan la mitad y el de 8 no paga metro.',f:[['Dónde','Máquina verde de Trenitalia en la estación de Santa Marinella, o estanco'],['Producto','Biglietti integrati › BIRG'],['Zonas','Origen Santa Marinella, destino Roma. Mirad cuántas zonas marca y el precio'],['Cuántos','2, uno por adulto. Los niños, billete de tren reducido'],['Validar','Antes de subir al primer tren, en la máquina del andén. Vale hasta las 24:00 de ese día'],['Incluye','Tren regional, metro, bus y tranvía de Roma. No vale para Fiumicino']]},
colosseo:{l:'Parco archeologico del Colosseo (oficial)',u:'https://colosseo.it/biglietti/colosseo-foro-romano-palatino/',why:'Ya tenéis las entradas para el jueves 24 a las 12:00. Son nominativas: llevad el DNI de los 4. Guardad aquí el PDF o el QR.',f:[['Billete','Colosseo – Foro Romano – Palatino'],['Fecha','Jueves 24/12/2026'],['Hora de entrada','12:00 (comprado)'],['Entradas','2 adultos (intero) + 2 menores (gratuito, se reserva igual)'],['Nombres','Nombre y apellidos de los 4, como en el DNI'],['Email','El vuestro: allí llega el PDF con el código QR']]},
pantheon:{l:'Panteón (Ministerio de Cultura)',u:'https://cultura.gov.it/luogo/pantheon',why:'Se puede comprar en la taquilla o reservar online desde la página oficial.',f:[['Fecha','Jueves 24/12/2026'],['Hora','14:45'],['Entradas','2 adultos de pago + 2 menores de 18 gratis'],['Pago','Tarjeta']]},
fortunata:{l:'Osteria da Fortunata',why:'Reserva por teléfono: +39 06 6066 7391. Reservado: sábado 26 a las 14:30.',f:[['Qué decir','Un tavolo per quattro, sabato 26 alle 14:30'],['Nombre','El vuestro'],['Niños','Due bambini di 11 e 8 anni']]},
severa:{l:'Castello di Santa Severa',u:'https://www.castellodisantasevera.it/',why:'Entrada en taquilla; las atracciones de Navidad pueden tener entrada aparte.'},
grimaldi:{l:'Grimaldi Lines (gestionar reserva)',u:'https://www.grimaldi-lines.com/es/',why:'Para consultar la reserva, imprimir la tarjeta de embarque o cambiar datos.',f:[['Código de reserva','El del email de confirmación'],['Apellido','El del titular de la reserva'],['Vehículo','Matrícula del coche, si embarca']]},
alojamiento:{l:'Alojamiento',why:'Tened a mano el email de la reserva con la dirección: Via Aurelia 507, Santa Marinella.'}
};
(function(){
  const map={'2026-12-23_1':'grimaldi','2026-12-23_3':'alojamiento','2026-12-24_4':'colosseo','2026-12-24_6':'colosseo','2026-12-26_7':'fortunata','2026-12-27_9':'pantheon','2026-12-28_3':'severa','2026-12-28_9':'grimaldi','2026-12-28_10':'grimaldi'};
  window.TRIP.forEach(x=>x.it.forEach((it,j)=>{
    const id=x.d+'_'+j;
    if(map[id])it.b=map[id];
    else if(it.k==='tren')it.b=['2026-12-24_1','2026-12-27_1','2026-12-26_1'].includes(id)?['trenitalia','birg']:'trenitalia';
    else if(it.k==='metro'||it.k==='bus')it.b='metro';
  }));
})();

// Sitios económicos para comer con niños, por paso del plan (id = fecha_índice).
// € ≈ 8–15 € por persona · €€ ≈ 15–25 €. Horarios de Navidad sin confirmar: llamad o mirad Google Maps antes.
window.FOOD_NOTE='Para 4 (2 adultos y 2 niños). € ≈ 8–15 € por persona, €€ ≈ 15–25 €. En Italia el agua del grifo es buena y en la mesa suelen cobrar "coperto" (1–3 € por persona). Horarios de Navidad sin confirmar.';
window.FOOD={
'2026-12-26_7':[
 {n:'Pizzeria Da Baffetto',d:'Via del Governo Vecchio 114, Roma',p:'€',t:'Pizza romana fina',x:'Clásica y barata, mesas compartidas. No reservan: id pronto (cola a mediodía).'},
 {n:'Supplizio',d:'Via dei Banchi Vecchi 143, Roma',p:'€',t:'Supplì para llevar',x:'Croquetas de arroz con mozzarella: a los niños les encantan. Para comer de pie o en una plaza.'},
 {n:'Forno Campo de\' Fiori',d:'Campo de\' Fiori 22, Roma',p:'€',t:'Pizza al corte',x:'Pizza blanca y roja al peso. 10 min a pie del Panteón.'},
 {n:'Antico Forno Roscioli',d:'Via dei Chiavari 34, Roma',p:'€',t:'Panadería, pizza al corte',x:'Muy bueno y rápido. El 24 puede cerrar antes de lo normal.'}],
'2026-12-24_7':[
 {n:'Giolitti',d:'Via degli Uffici del Vicario 40, Roma',p:'€',t:'Heladería histórica',x:'A 10 min de Trevi, cerca del Panteón. Precio sin confirmar (cucurucho pequeño, unos pocos euros).'},
 {n:'Consejo para el helado',d:'gelateria artigianale Fontana di Trevi',p:'€',t:'Heladería',x:'En la misma plaza de Trevi es más caro. Buscad "gelato artigianale" con el helado tapado en cubetas metálicas, no en montañas de colores.'}],
'2026-12-27_7':[
 {n:'Pastificio Guerra',d:'Via della Croce 8, Roma',p:'€',t:'Pasta fresca rápida · tel. 06 679 3102',x:'La elegida: unos 5 € el plato, de pie o para llevar. Abre el domingo a las 13:00; cola frecuente.'},
 {n:'Pastasciutta',d:'Piazzale Flaminio 10, Roma',p:'€',t:'Pasta fresca para llevar · tel. 06 6933 6353',x:'Junto a Piazza del Popolo. Horario del domingo sin confirmar.'},
 {n:'PizzaRè',d:'Via di Ripetta 14, Roma',p:'€',t:'Pizza napolitana',x:'Unos 10 € la pizza según una guía. Domingo sin confirmar.'}],
'2026-12-24_5':[
 {n:'Alle Carrette',d:'Via della Madonna dei Monti 95, Roma',p:'€',t:'Pizzería',x:'Pizza romana barata a 5 min del Foro. Buena para familias.'},
 {n:'Zia Rosetta',d:'Via Urbana 54, Roma',p:'€',t:'Bocadillos pequeños',x:'Mini panini variados: los niños pueden elegir varios distintos.'},
 {n:'La Taverna dei Fori Imperiali',d:'Via della Madonna dei Monti 9, Roma',p:'€€',t:'Trattoria',x:'Solo si os sobra tiempo: con la entrada al Foro a las 14:15, mejor algo rápido.'},
 {n:'Fatamorgana',d:'Piazza degli Zingari 5, Roma',p:'€',t:'Heladería',x:'Helado artesano en el corazón de Monti.'}],
'2026-12-28_4':[
 {n:'Pizza al corte en Santa Severa',d:'Santa Severa, Santa Marinella',p:'€',t:'Pizza / bocadillos',x:'Pueblo pequeño: en invierno abren pocos sitios. Mirad en el mapa qué hay abierto ese día o comprad en un supermercado de Santa Marinella para un pícnic en la playa.'},
 {n:'Cafetería del castillo',d:'Castello di Santa Severa',p:'€',t:'Bar / cafetería',x:'Mirad al llegar si el bar del recinto está abierto. Horario de invierno sin confirmar.'}],
'2026-12-28_8':[
 {n:'Pizzeria del Ghetto',d:'Civitavecchia',p:'€',t:'Pizzería',x:'Recomendada por Gambero Rosso. Comprobad que abre a las 19:00.'},
 {n:'Supermercado para cenar en el barco',d:'Supermercato Civitavecchia',p:'€',t:'Compra',x:'La opción más barata: bocadillos, fruta y agua para la noche del ferry.'}]
};
