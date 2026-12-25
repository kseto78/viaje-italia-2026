# Creador de viajes

App para crear cualquier viaje desde un formulario, con el mismo formato que la app de Italia.
Abierta en Claude: https://claude.ai/artifact/4FhKeSePxixHZBpK52tVjq

- `index.html`, `estilos.css`: página y estilos (parten de los de `app/`).
- `ia.js`: el «touroperador». Prompts, limpieza de las respuestas y orden de generación (esqueleto, días de dos en dos, material de apoyo).
- `app.js`: formulario, pantallas del viaje, fotos, billetes y calendario.

Usa funciones de Claude: `db` (viajes), `assets` (fotos y billetes), `sample` con búsqueda web (generar), `tts` (frases) y `downloads` (calendario). Abierta en local solo se ve el formulario.

Datos: `trips/{id}` (formulario, esqueleto, consejos) y debajo `days/{fecha}`, `media/{id}`, `extra/{main|done|pack}` y `contacts/{id}`. Los pasos tienen `id` propio, así que las fotos siguen en su sitio al cambiar horas. La dirección exacta del alojamiento no se manda a Claude: los pasos dicen `ALOJAMIENTO` y la app la pone al abrir el mapa.

Regla de acceso: leer y escribir pide nivel Colaborador. Quien abra un enlace público no ve los viajes.
