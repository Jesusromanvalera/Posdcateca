# Podcasteca 2.3

Biblioteca de podcasts gratuita y de código abierto: busca en **iTunes + Podcast Index + Fyyd + gpodder.net a la vez**, sigue podcasts (también canales de YouTube, feeds de iVoox y enlaces de Spotify, Spreaker, Acast…), recibe avisos de episodios nuevos y escucha con capítulos, transcripciones, cola, marcadores y **modo coche**.

## Novedades de la 2.3

- **Inicio rediseñado.** Saludo con un **resumen vivo** («8 episodios nuevos · 4 podcasts» o «Estás al día con tus podcasts»), **Continuar escuchando** con portada, barra de progreso, tiempo transcurrido y restante y lo que viene después en la cola (tocar el texto abre el reproductor), y **Accesos rápidos** a Novedades, Cola, Favoritos e Historial con su cuenta en directo. Se pueden ocultar o mover desde el botón de ajustes de la cabecera, como el resto de bloques.
- **Aviso de copia de seguridad en una sola franja** (antes ocupaba media pantalla): *Guardar* y ✕ para aplazarlo.
- **Episodios nuevos, más compactos y más legibles.** Cada fila ocupa la mitad: botón de reproducir, fecha y duración, acciones (favorito, cola, ⋯) en la misma línea y el título debajo; un punto rojo marca lo nuevo. En la vista **Cronológico** cada fila lleva la portada (que hace de botón de reproducir) y el nombre del podcast. Al tocar el título se despliega la descripción.
- **Reproducir novedades.** Un botón pone a sonar **todas las novedades de la más antigua a la más reciente** y deja el resto en la cola (en *Inicio* y en *Biblioteca → Novedades*). El menú ⋯ de cada canal añade **Reproducir los N nuevos** y **Añadir N nuevos a la cola** (con *Deshacer*; lo que ya está sonando no se duplica).
- **Elegir la vista desde el propio Inicio** (Por canal / Cronológico) y botón de **actualizar** junto al título de Novedades, con indicador mientras trabaja.
- **Tus podcasts** pone primero los que tienen episodios nuevos.
- **Menú de episodio:** ahora incluye *Guardar en favoritos* e *Ir al podcast*.
- **Ficha del podcast:** los botones caben en dos filas ordenadas en el móvil.
- **Arreglo importante:** un comentario CSS sin cerrar **desactivaba todas las animaciones** (transiciones de pantalla, esqueletos de carga, ecualizador). Ya funcionan, y respetan «Reducir movimiento» del sistema.
- **Detalles:** el color de la barra del navegador sigue al tema claro/oscuro del sistema; navegación con `aria-current`; la app avisa «Podcasteca se ha actualizado · Recargar» cuando se instala una versión nueva; sin conexión o con red muy lenta (más de 4 s) abre la copia guardada.

## Novedades de la 2.2

- **Portada por canal con punto rojo.** Cada canal con episodios por escuchar muestra su portada con un **punto rojo y el número de episodios nuevos** (a partir de 6 aparece «6+»; en la barra inferior, sobre *Biblioteca*, se ve el total, y «99+» si hay más). El botón ✓ de cada canal y *Marcar todo como visto* **hacen desaparecer de verdad** lo marcado, y salen con *Deshacer*. La portada ya no mezcla episodios antiguos: solo enseña lo nuevo; lo reciente de los últimos 30 días sigue en *Biblioteca → Novedades*.
- **Más fuentes de podcasts.** Se suma **gpodder.net** (directorio abierto, sin clave) a iTunes, Podcast Index y Fyyd. Los resultados de las cuatro fuentes se fusionan: si un podcast sale en varias, aparece una sola vez y sube en el ranking.
- **Más tipos de enlace** (cabecera de *Buscar*, o el botón *Pegar enlace*): Apple Podcasts, Spotify (programa o episodio), iVoox, YouTube (canal o lista), Spreaker, Acast, Podbean, Libsyn, Buzzsprout, Audioboom, Spotify for Podcasters (Anchor), un RSS directo o la página web de un podcast (se busca su RSS dentro de la página).
- **Si algo no aparece**, debajo de los resultados salen atajos para buscarlo en iVoox, Spotify, YouTube o Apple Podcasts y volver a pegar su enlace.
- **Ajustes → Catálogo → Comprobar fuentes**: prueba cada fuente y te dice cuál responde y cuál no, para saber si un fallo es tuyo o del servicio.
- **Sin cuelgues.** Cada petición de red tiene límite de tiempo (también la lectura de la respuesta); una fuente lenta no retrasa la búsqueda (se muestran los resultados en cuanto llegan y la lenta se añade después, o se descarta); si un podcast no responde, no bloquea al resto; si una pantalla falla, aparece un aviso con *Reintentar* en vez de quedarse en blanco; y si el almacenamiento del navegador tiene datos corruptos, la app los repara al arrancar en lugar de bloquearse.
- **Más ligera con listas enormes** (Favoritos con miles de episodios) y las novedades se van pintando según llegan, sin esperar al podcast más lento.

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

**Si ya tenías la 2.1 o la 2.2 instalada:** sube la carpeta nueva en el mismo sitio. La app se actualiza sola al abrirla (la caché pasa a `podcasteca-v5` y verás «Podcasteca se ha actualizado · Recargar»); si ves la versión antigua, ciérrala del todo y ábrela otra vez. Tus datos no se tocan, pero haz antes una copia (apartado 4).

## 2. Activar Podcast Index (opcional, +4 millones de podcasts)

1. Pide tu clave gratis en <https://api.podcastindex.org/signup> (te llegan por correo una *API Key* y un *API Secret*).
2. En <https://dash.cloudflare.com> (cuenta gratuita): *Workers & Pages → Create → Create Worker*. Ponle un nombre, pulsa *Deploy* y luego *Edit code*; borra el ejemplo, pega el contenido de `worker.js` y *Deploy*.
3. En el Worker: *Settings → Variables and Secrets → Add*. Añade dos variables de tipo **Secret**: `PI_KEY` (tu API Key) y `PI_SECRET` (tu API Secret).
4. Opcional: añade una variable de texto `ALLOWED_ORIGIN` con la dirección de tu app (por ejemplo `https://tuapp.netlify.app`, sin barra final) para que nadie más use tu Worker.
5. Copia la dirección del Worker (`https://nombre.tuusuario.workers.dev`) y pégala en la app: *Ajustes → URL del Worker → Probar conexión*. Debe decir «Worker conectado con clave».

La clave nunca viaja al navegador. Sin Worker, la app funciona con iTunes, Fyyd y gpodder.net; también puedes pegar la clave en Ajustes (modo directo), pero Podcast Index no garantiza CORS desde navegadores y puede fallar.

El plan gratuito de Cloudflare admite 100.000 peticiones al día, de sobra para uso personal.

## 3. Cómo usarla

- **Inicio personalizable:** botón de ajustes de la cabecera → activa, desactiva y arrastra los bloques (continuar, accesos rápidos, novedades, tus podcasts, recomendados, similares, populares, últimos, rankings, temas…).
- **Buscar:** una sola caja consulta las cuatro fuentes; los podcasts que aparecen en varias suben en el ranking. Filtros por país, idioma y tema. Pega también enlaces (ver «Novedades de la 2.2»).
- **Temas:** los 19 géneros oficiales de Apple con su top 100 por país.
- **Importar/exportar OPML** (Pocket Casts, Podcast Addict, AntennaPod…) en *Biblioteca → Podcasts → Añadir, importar o exportar*.
- **Novedades por canal:** en el Inicio salen **solo los canales con episodios nuevos** (desde la última vez que abriste ese podcast, y sin contar los ya escuchados), con el punto rojo y el número. Al abrir un podcast, o al pulsar ✓, esos episodios dejan de contar como nuevos. En *Biblioteca → Novedades* se alterna entre **Por canal** y **Cronológico**, y entre **Últimos 30 días** y **Solo nuevos**; «Actualizar» vuelve a consultar los podcasts. El menú ⋯ de cada canal permite marcarlo como visto o como escuchado (con *Deshacer*).
- **Biblioteca:** buscador y orden (Recientes, A–Z, Con novedades). **Favoritos:** vista **Por podcast** y *Exportar lista* (CSV para Excel, Markdown o copiar como texto).
- **Velocidad, saltar intro y saltar final** se guardan por podcast.
- **Avisos de episodios nuevos:** campana en la ficha de cada podcast. Comprueba cada 15 minutos **mientras la app está abierta o instalada y en segundo plano**; una web no puede avisarte con el teléfono bloqueado y la app cerrada.
- **Número en el icono de la app:** si la app está instalada y el sistema lo permite, el total de episodios nuevos se muestra también en el icono. Depende del sistema operativo y del navegador: donde no exista, solo verás el número dentro de la app.
- **Modo coche:** botón *Coche* del reproductor; pantalla activa y botones grandes, también en horizontal.

## 4. Copias de seguridad (importante)

Los favoritos, suscripciones, cola, marcadores y progreso se guardan **solo en el navegador de ese dispositivo**. Si borras los datos del sitio o del navegador, desaparecen: ninguna web puede impedirlo. La única garantía es un archivo de copia.

- **Guardar:** *Ajustes → Copia de seguridad → Guardar copia*. En el iPhone se abre la hoja de compartir: elige **Guardar en Archivos** (o envíatela por correo). En ordenador se descarga un `.json`. «Copiar como texto» sirve para pegarlo en Notas.
- **Recuperar:** *Ajustes → Restaurar…* (o el botón *Restaurar copia* que aparece en Inicio, Biblioteca y Favoritos cuando está vacío). Elige el archivo o pega el texto. Antes de aplicar nada se muestra un resumen; puedes **Fusionar** (añade lo que falta) o **Reemplazar todo**, y siempre hay **Deshacer**.
- **Avisos:** la app te recuerda guardar una copia si nunca lo hiciste o si hay cambios y la última copia tiene más de 7 días. «Más tarde» lo aplaza 3 días.
- **Qué no se guarda:** las claves de Podcast Index (por seguridad) ni las cachés. Al restaurar en otro dispositivo tendrás que volver a escribir la clave si no usas Worker.
- **Borrar todo** ofrece guardar una copia antes y permite deshacer al momento.
- La copia se valida antes de usarla: se rechaza lo que no sea de Podcasteca, se descarta lo dañado y solo se aceptan direcciones http(s). Los archivos de versiones anteriores (2.0 y 2.1) también se pueden restaurar.
- En Ajustes se ve cuánto ocupa la app y si el navegador ha concedido protección frente al borrado automático. Según la documentación de WebKit, Safari puede borrar los datos de una web no instalada que no se abre durante 7 días; añadirla a la pantalla de inicio evita esa regla, pero no protege de borrarlos a mano.

## Limitaciones conocidas

- El rediseño de la 2.3 se probó en Chromium (móvil de 390 y 360 px, claro y oscuro, y escritorio de 1280 px) con un catálogo simulado; **no en un iPhone real ni en Safari**. Las portadas de las capturas eran de prueba: con portadas reales el aspecto cambia (los colores del fondo de la ficha salen de ellas).
- Las pruebas se hicieron en Chromium con un catálogo simulado. **No se ha probado en un iPhone real ni en Safari (WebKit)**, ni contra los servicios reales de Fyyd, gpodder.net, Spotify o iVoox en directo. Por eso existe *Ajustes → Comprobar fuentes*: úsalo una vez al instalar la app. Si una fuente no responde, las demás siguen funcionando.
- En iOS, «Guardar copia» usa la hoja de compartir; si algo falla, «Copiar como texto» y pegarlo en Notas funciona siempre.
- Las novedades se consultan para tus **primeros 60 podcasts** y se guardan los **6 últimos episodios de cada uno**: por eso el punto rojo de un canal llega como máximo a «6+». Si sigues más de 60, los demás no entran en las novedades (sí en su ficha).
- Los avisos del sistema y el número en el icono de la app dependen del navegador y del sistema operativo; no se han podido verificar en un dispositivo real.
- Los endpoints de Fyyd, gpodder.net y los tops por género de Apple pueden cambiar; la app tiene alternativas si fallan.
- Las subcategorías de cada tema funcionan como búsquedas, no como listas oficiales de Apple.
- «Episodios populares» son los últimos de los podcasts más escuchados: ninguna fuente abierta publica un ranking de episodios.
- Spotify no publica sus podcasts como RSS: al pegar un enlace de Spotify la app busca el mismo programa en los demás catálogos por su nombre; los podcasts exclusivos de Spotify no se pueden añadir.
- Los vídeos de YouTube se ven en el visor integrado: sin audio en segundo plano ni progreso guardado.
- iVoox se añade pegando el enlace del podcast; no hay buscador público de iVoox.
- Los datos (biblioteca, favoritos, progreso) viven en el navegador de ese dispositivo; usa *Ajustes → Copia de seguridad* para guardarlos y moverlos.
