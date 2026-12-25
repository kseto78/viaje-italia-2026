# Viaje a Italia · 23–28 de diciembre de 2026

App web para el móvil con la agenda del viaje familiar día a día.

## Qué hay

- `app/index.html`, `app/app.js`: la app, sin dependencias.
- `app/data.js`: el plan día a día, las fichas de cada parada y las de estaciones. Para cambiar el plan se edita este archivo.
- `app/photos.js` e `app/img/`: fotos de Wikimedia Commons con su autor y licencia.
- `imprimir/viaje-italia.pdf`: el plan para imprimir. Se regenera con `node imprimir/build.js app` y Chrome en modo headless.
- `app/viaje-italia.ics`: calendario con todos los pasos del viaje y avisos antes de cada salida.

## Cómo usarla

- **En el iPhone**: abre el enlace de la app en Claude (https://claude.ai/artifact/Vh87vBojLESNw5xRebdNhN) y en Safari pulsa Compartir → «Añadir a pantalla de inicio».
- **En local**: abre `app/index.html` en el navegador. Funciona todo salvo el botón de descargar avisos y la carga de billetes, que dependen de Claude.
- **Avisos**: abre `viaje-italia.ics` en el iPhone y pulsa «Añadir todo».

Todas las horas son de Italia. Los horarios de tren vienen de un agregador no oficial: confirmadlos en Trenitalia la víspera.

## Creador de viajes

En `creador/` está la app que genera viajes como este desde un formulario. Ver `creador/README.md`.
