# Podcasteca 2.1

Biblioteca de podcasts gratuita y de código abierto: busca en **iTunes + Podcast Index + Fyyd a la vez**, sigue podcasts (también canales de YouTube y feeds de iVoox), recibe avisos de episodios nuevos y escucha con capítulos, transcripciones, cola, marcadores y **modo coche**.

## Qué hay en la carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La aplicación completa (un solo archivo). |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | Instalación como app y apertura sin conexión. |
| `worker.js` | Proxy gratuito en Cloudflare que guarda tu clave de Podcast Index. **Opcional pero recomendado.** |

## 1. Publicar la app (5 minutos, gratis)

La app necesita estar en una dirección `https://` propia: en un enlace de vista previa no puede leer podcasts de otros sitios.

**Netlify (lo más rápido):** entra en <https://app.netlify.com/drop>, arrastra **la carpeta entera** y te da una dirección `https://….netlify.app`.

**GitHub Pages:** crea un repositorio, sube todos los archivos menos `worker.js`, y en *Settings → Pages* elige la rama `main`.

**En el iPhone:** abre la dirección en Safari → botón Compartir → *Añadir a pantalla de inicio*. Se abre como una app, sin barra del navegador.

## 2. Activar Podcast Index (opcional, +4 millones de podcasts)

1. Pide tu clave gratis en <https://api.podcastindex.org/signup> (te llegan por correo una *API Key* y un *API Secret*).
2. En <https://dash.cloudflare.com> (cuenta gratuita): *Workers & Pages → Create → Create Worker*. Ponle un nombre, pulsa *Deploy* y luego *Edit code*; borra el ejemplo, pega el contenido de `worker.js` y *Deploy*.
3. En el Worker: *Settings → Variables and Secrets → Add*. Añade dos variables de tipo **Secret**: `PI_KEY` (tu API Key) y `PI_SECRET` (tu API Secret).
4. Opcional: añade una variable de texto `ALLOWED_ORIGIN` con la dirección de tu app (por ejemplo `https://tuapp.netlify.app`, sin barra final) para que nadie más use tu Worker.
5. Copia la dirección del Worker (`https://nombre.tuusuario.workers.dev`) y pégala en la app: *Ajustes → URL del Worker → Probar conexión*. Debe decir «Worker conectado con clave».

La clave nunca viaja al navegador. Sin Worker, la app funciona con iTunes y Fyyd; también puedes pegar la clave en Ajustes (modo directo), pero Podcast Index no garantiza CORS desde navegadores y puede fallar.

El plan gratuito de Cloudflare admite 100.000 peticiones al día, de sobra para uso personal.

## 3. Cómo usarla

- **Inicio personalizable:** botón de ajustes de la cabecera → activa, desactiva y arrastra los bloques (continuar, novedades, tus podcasts, recomendados, similares, populares, últimos, rankings, temas…).
- **Buscar:** una sola caja consulta las tres fuentes; los podcasts que aparecen en varias suben en el ranking. Filtros por país, idioma y tema. Pega también enlaces de Apple Podcasts, iVoox, YouTube (canal) o un RSS.
- **Temas:** los 19 géneros oficiales de Apple con su top 100 por país.
- **Importar/exportar OPML** (Pocket Casts, Podcast Addict, AntennaPod…) en *Biblioteca → Podcasts → Añadir, importar o exportar*.
- **Novedades por canal:** en el Inicio y en *Biblioteca → Novedades* los episodios nuevos salen agrupados por podcast, con el canal que tiene algo sin escuchar primero. Cada canal muestra cuántos episodios nuevos tiene, enseña los dos o tres últimos y se despliega con «Ver más». El menú ⋯ de cada canal permite marcarlo como visto o escuchado (con *Deshacer*). Se puede alternar entre **Por canal** y **Cronológico**, y entre **Últimos 30 días** y **Solo nuevos**; «Actualizar» vuelve a consultar los podcasts.
- **Biblioteca:** buscador y orden (Recientes, A–Z, Con novedades). **Favoritos:** vista **Por podcast** y *Exportar lista* (CSV para Excel, Markdown o copiar como texto).
- **Velocidad, saltar intro y saltar final** se guardan por podcast.
- **Avisos de episodios nuevos:** campana en la ficha de cada podcast. Comprueba cada 15 minutos **mientras la app está abierta o instalada y en segundo plano**; una web no puede avisarte con el teléfono bloqueado y la app cerrada.
- **Modo coche:** botón *Coche* del reproductor; pantalla activa y botones grandes, también en horizontal.

## 4. Copias de seguridad (importante)

Los favoritos, suscripciones, cola, marcadores y progreso se guardan **solo en el navegador de ese dispositivo**. Si borras los datos del sitio o del navegador, desaparecen: ninguna web puede impedirlo. La única garantía es un archivo de copia.

- **Guardar:** *Ajustes → Copia de seguridad → Guardar copia*. En el iPhone se abre la hoja de compartir: elige **Guardar en Archivos** (o envíatela por correo). En ordenador se descarga un `.json`. «Copiar como texto» sirve para pegarlo en Notas.
- **Recuperar:** *Ajustes → Restaurar…* (o el botón *Restaurar copia* que aparece en Inicio, Biblioteca y Favoritos cuando está vacío). Elige el archivo o pega el texto. Antes de aplicar nada se muestra un resumen; puedes **Fusionar** (añade lo que falta) o **Reemplazar todo**, y siempre hay **Deshacer**.
- **Avisos:** la app te recuerda guardar una copia si nunca lo hiciste o si hay cambios y la última copia tiene más de 7 días. «Más tarde» lo aplaza 3 días.
- **Qué no se guarda:** las claves de Podcast Index (por seguridad) ni las cachés. Al restaurar en otro dispositivo tendrás que volver a escribir la clave si no usas Worker.
- **Borrar todo** ofrece guardar una copia antes y permite deshacer al momento.
- La copia se valida antes de usarla: se rechaza lo que no sea de Podcasteca, se descarta lo dañado y solo se aceptan direcciones http(s). Los archivos de versiones anteriores (2.0) también se pueden restaurar.
- En Ajustes se ve cuánto ocupa la app y si el navegador ha concedido protección frente al borrado automático. Según la documentación de WebKit, Safari puede borrar los datos de una web no instalada que no se abre durante 7 días; añadirla a la pantalla de inicio evita esa regla, pero no protege de borrarlos a mano.

## Limitaciones conocidas

- Los endpoints de Fyyd y de los tops por género de Apple no pude verificarlos en directo; la app tiene alternativas si fallan, pero conviene probarlos una vez.
- Las subcategorías de cada tema funcionan como búsquedas, no como listas oficiales de Apple.
- «Episodios populares» son los últimos de los podcasts más escuchados: ninguna fuente abierta publica un ranking de episodios.
- Los vídeos de YouTube se ven en el visor integrado: sin audio en segundo plano ni progreso guardado.
- iVoox se añade pegando el enlace del podcast; no hay buscador público de iVoox.
- Los datos (biblioteca, favoritos, progreso) viven en el navegador de ese dispositivo; usa *Ajustes → Copia de seguridad* para guardarlos y moverlos.
- No se ha probado en un iPhone real ni en Safari (WebKit): las pruebas se hicieron en Chromium. En iOS, «Guardar copia» usa la hoja de compartir; si algo falla, «Copiar como texto» y pegarlo en Notas funciona siempre.
