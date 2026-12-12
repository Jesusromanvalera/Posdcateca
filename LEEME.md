# Podcasteca 2.6.0

## Novedades de la 2.6.0

- **Icono nuevo, más moderno y visual:** una pila de tarjetas de episodio con la tarjeta de delante en primer plano (disco de reproducción ámbar y onda de voz) sobre un degradado aguamarina → azul → índigo, con sombras y brillo. Incluye la versión «maskable» de Android. **En el iPhone el icono se copia al añadir la app a la pantalla de inicio y no se actualiza solo:** haz antes *Ajustes → Copia de seguridad → Guardar una copia*, **borra el acceso directo antiguo**, vuelve a abrir la dirección en Safari y añádela otra vez (*Compartir → Añadir a pantalla de inicio*); después restaura la copia si hace falta (en el iPhone la app instalada guarda sus datos aparte de Safari).
- **Buscar episodios en todo lo que sigues.** Pestaña **Episodios** en Biblioteca (también «Mis episodios» dentro de Buscar, y un botón «Buscar «…» en los episodios» al filtrar tus podcasts). Busca por **título, nombre del podcast y descripción**, sin distinguir mayúsculas ni tildes; varias palabras = deben salir todas; una frase **entre comillas** se busca exacta. Los resultados salen ordenados por relevancia (el título pesa más que la descripción), con lo encontrado **resaltado** y un fragmento de la descripción; cada uno tiene su ▶ y su menú ⋯ de siempre. Filtro **Todos / Sin escuchar**.
  - Busca en lo que **ya está cargado en la app**: los episodios de tus podcasts vistos en esta sesión, las novedades guardadas, favoritos, historial, cola, listas y marcadores. El botón **«Cargar todos los episodios»** descarga la lista completa de cada podcast que sigues (3 a la vez, con plazo) para buscar en todo; no se guarda nada: al cerrar la app hay que volver a pulsarlo.
- **Listas de reproducción con nombre** («Coche», «Paseo», «Dormir»…). Pestaña **Listas** en Biblioteca y bloque **«Tus listas»** en el Inicio (solo aparece si tienes listas; un toque en el nombre reproduce la lista entera).
  - **Guardar la cola como lista**: botón en la cola (Biblioteca y reproductor) y en Listas. Se guarda una copia (la cola no cambia) y, si algo está sonando, puedes incluirlo. Si el nombre ya existe, se añaden los episodios que falten.
  - **Añadir desde el ⋯** de cualquier episodio («Añadir a una lista…»): marca o desmarca en cada lista, o crea una nueva al momento.
  - **Reproducir** la lista entera (la cola pasa a ser el resto de la lista; «Recuperar la cola» la devuelve), «Añadir a la cola», o **desde un episodio concreto**. Reordenar arrastrando, quitar episodios (con «Deshacer»), renombrar, quitar los ya escuchados, vaciar y eliminar. Hasta 30 listas de 300 episodios.
  - Las listas entran en la **copia de seguridad** (se guardan, se restauran y se fusionan por id o por nombre sin duplicar episodios) y en «Borrar todos los datos».

## Novedades de la 2.5.2

- **«Continuar escuchando» ya no desaparece del inicio.** Si no te queda ningún episodio a medias (por ejemplo, porque acabas de terminar el último), el bloque no se oculta: avisa de que «No tienes episodios a medias», enseña **el último episodio que escuchaste** con un botón para volver a oírlo y un enlace al **historial**, donde queda lo terminado. En cuanto dejes algo a medias vuelve a salir como siempre (hasta 3, con su menú ⋯). Antes de la 2.5 el último episodio se quedaba ahí aunque estuviera terminado; ahora se ve claro que está terminado y que pasó al historial.

## Novedades de la 2.5.1

- **Menú ⋯ en cada episodio de «Continuar escuchando»** (la tarjeta grande y las filas de debajo):
  - **Marcar como escuchado:** sale de la lista y pasa a la cabeza del historial.
  - **Quitar de la lista** (*sin marcarlo*): el episodio deja de estar «empezado» pero **no** se marca como escuchado. Ojo: se olvida el punto en el que ibas, así que si lo vuelves a reproducir empieza desde el principio.
  - **Añadir a la cola** (o «Quitar de la cola» si ya estaba).
  - Las dos primeras acciones sacan el episodio del reproductor si estaba cargado, y todas avisan con **Deshacer**. El mismo «Quitar de «Continuar escuchando»» aparece en el menú ⋯ de cualquier episodio empezado (también en la ficha del podcast).
- **Pestaña «Empezados» en Biblioteca** (entre Novedades y Cola): todos los episodios empezados y sin terminar, con su barra de progreso, no solo los 3 del inicio. Si hay más de 3, el inicio añade el enlace «Ver todos los empezados (N)».
- **Series y podcasts históricos, por podcast.** En la ficha de un podcast, el icono de reguladores (Ajustes del podcast), junto a Velocidad, Saltar intro y Saltar final, hay dos opciones nuevas, apagadas por defecto:
  - **Empezar por el más antiguo:** la lista de ese podcast sale en orden cronológico (del más antiguo al más reciente), se carga el feed completo si hace falta (un podcast con cientos de episodios ya no se queda en los 200 últimos) y el botón principal pasa a ser **«Seguir la serie»**: retoma el episodio que estabas escuchando; si ya lo terminaste, el primero sin escuchar que viene después; y si no has empezado, el primero de todos. Se puede cambiar el orden a mano con el botón de orden.
  - **Reproducción automática:** al terminar un episodio de ese podcast **con la cola vacía**, pasa solo al siguiente **sin escuchar**: el inmediatamente más antiguo en el orden normal, o el inmediatamente más nuevo con «Empezar por el más antiguo». Si hay algo en la cola, manda la cola (como siempre); con el temporizador «Al terminar el episodio» no encadena. Si ya no quedan episodios sin escuchar, avisa. El siguiente se busca nada más empezar un episodio, para poder encadenarlo al instante aunque el móvil esté bloqueado.

## Novedades de la 2.5.0

- **Botón de parar en el reproductor** (como en Stupidfy). Está en el reproductor pequeño (junto a ▶ y ↻) y en el grande (junto a Coche). Funciona en dos pasos:
  - **■ Parar** (mientras suena): detiene la reproducción y **libera el audio**. El episodio sigue cargado, en pausa y en el mismo punto, y el botón pasa a ✕.
  - **✕ Quitar del reproductor** (cuando ya no suena): saca el episodio del reproductor y deja el sitio libre para elegir otro. Sale un aviso con **Deshacer**.
  - En los dos casos se guarda el punto en que ibas: el episodio **sigue en «Continuar escuchando»** y, al darle a ▶ ahí (o en el reproductor si solo lo paraste), **se retoma por donde se quedó**. Si vuelves horas después se aplica el ajuste *Retroceder al reanudar*. Al parar o quitar se cancela el temporizador de sueño.
- **Continuar escuchando con hasta 3 episodios.** El más reciente sigue siendo la tarjeta grande; los otros dos salen debajo en filas compactas con su barra y lo que les queda. Cuenta como «empezado» lo que llevas más de 10 s; al **terminarlo** (llegar al final, quedar a menos de 20 s o marcarlo como escuchado) sale de esa lista y **pasa a la cabeza del historial**. El episodio que está sonando también aparece ahí.
- **Reproductor pequeño en pantallas estrechas:** para hacer sitio al botón nuevo y que el título se lea mejor, la velocidad (1,25×…) ya no se muestra en el mini en móvil (sigue en el reproductor grande; en pantallas anchas se ve como antes).

## Novedades de la 2.4.1

- **Créditos.** Línea discreta «Creado por Jesús Román» al pie de *Ajustes*, bajo la versión. No cambia nada más; la caché pasa a `podcasteca-v8` y la app instalada se actualiza sola.

## Novedades de la 2.4

- **Tu escucha (estadísticas).** Nueva pantalla *Ajustes → Tu escucha* (y bloque «Tu semana de escucha» en el Inicio): horas de esta semana con gráfico de 7 días, comparación con la semana anterior, **racha de días seguidos**, últimos 30 días, total, episodios terminados, **tus 5 podcasts más escuchados** y el tiempo que has ganado por escuchar a más de 1×. Cuenta tiempo de reproducción real (adelantar o arrastrar la barra no suma). Todo queda en tu dispositivo, viaja en la copia de seguridad y se puede borrar con *Deshacer*.
- **Tengo un rato.** Bloque nuevo del Inicio con 10, 20, 30, 45 min y 1 h: arma una escucha a medida con los episodios que tienes sin escuchar (primero los nuevos, repartidos entre tus podcasts, contando solo lo que te queda de los empezados) y que cabe en ese tiempo. *Reproducir* pone el primero y deja el resto delante de tu cola; *Añadir a la cola* los pone al final, con *Deshacer*.
- **Retroceder al reanudar.** Tras una pausa la reproducción vuelve unos segundos atrás para retomar el hilo: 2 s si la pausa fue de 8 s o más, 5 s si fue de 1 min, 10 s desde 10 min y 15 s desde 1 h. No retrocede si antes moviste la barra o saltaste, ni al empezar un episodio. Se desactiva en *Ajustes → Reproducción*.
- **AirPlay.** Botón en el reproductor grande (junto a Compartir) para elegir altavoz, HomePod o Apple TV; solo aparece donde el navegador lo ofrece (Safari en iPhone, iPad y Mac).

Biblioteca de podcasts gratuita y de código abierto: busca en **iTunes + Podcast Index + Fyyd + gpodder.net a la vez**, sigue podcasts (también canales de YouTube, feeds de iVoox y enlaces de Spotify, Spreaker, Acast…), recibe avisos de episodios nuevos y escucha con capítulos, transcripciones, cola, marcadores y **modo coche**.

## Novedades de la 2.3.1 (icono)

- **Icono propio.** Una estantería de lomos de libro cuya silueta dibuja una onda de voz, con el libro «en reproducción» en ámbar y su símbolo de play. Sustituye a los auriculares genéricos que la app dibujaba en tiempo de ejecución.
- **El icono va incrustado en la propia página** (cabecera del HTML), así que lo recoge el iPhone incluso si solo subes `index.html` o usas el archivo `Podcasteca.html` suelto. Los PNG de la carpeta (`apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`) siguen ahí para el manifiesto y para el sistema.
- La caché pasó a `podcasteca-v6` (ahora `podcasteca-v12`): la app avisa «Podcasteca se ha actualizado · Recargar» y borra la caché anterior.

> **iPhone: el icono se guarda al añadir la app.** iOS copia el icono en el momento de *Añadir a pantalla de inicio* y no lo actualiza después. Para ver el nuevo: **borra el acceso directo antiguo** y vuelve a añadirlo. **Ojo, en iPhone la app instalada guarda sus datos aparte de Safari y se borran con ella:** antes de eliminarla haz *Ajustes → Copia de seguridad → Guardar copia* (a Archivos), y después de añadir la nueva abre la app y usa *Restaurar…*. Para eliminar: mantén pulsado el icono → *Eliminar app* → *Eliminar de la pantalla de inicio*. Para añadir: abre la dirección en **Safari** → *Compartir → Añadir a pantalla de inicio*. Si sigue saliendo el icono viejo, cierra Safari del todo y repite.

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
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | Instalación como app, icono y apertura sin conexión. |
| `worker.js` | Proxy gratuito en Cloudflare que guarda tu clave de Podcast Index. **Opcional pero recomendado.** |

## 1. Publicar la app (5 minutos, gratis)

La app necesita estar en una dirección `https://` propia: en un enlace de vista previa no puede leer podcasts de otros sitios.

**Netlify (lo más rápido):** entra en <https://app.netlify.com/drop>, arrastra **la carpeta entera** y te da una dirección `https://….netlify.app`.

**GitHub Pages:** crea un repositorio, sube todos los archivos menos `worker.js`, y en *Settings → Pages* elige la rama `main`.

**En el iPhone:** abre la dirección en Safari → botón Compartir → *Añadir a pantalla de inicio*. Se abre como una app, sin barra del navegador.

**Si ya tenías la 2.1 o la 2.2 instalada:** sube la carpeta nueva en el mismo sitio. La app se actualiza sola al abrirla (la caché pasa a `podcasteca-v8` y verás «Podcasteca se ha actualizado · Recargar»); si ves la versión antigua, ciérrala del todo y ábrela otra vez. Tus datos no se tocan, pero haz antes una copia (apartado 4).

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
- **Tengo un rato / Tu escucha / Retroceder al reanudar / AirPlay:** ver «Novedades de la 2.4».

## 4. Copias de seguridad (importante)

Los favoritos, suscripciones, cola, marcadores y progreso se guardan **solo en el navegador de ese dispositivo**. Si borras los datos del sitio o del navegador, desaparecen: ninguna web puede impedirlo. La única garantía es un archivo de copia.

- **Guardar:** *Ajustes → Copia de seguridad → Guardar copia*. En el iPhone se abre la hoja de compartir: elige **Guardar en Archivos** (o envíatela por correo). En ordenador se descarga un `.json`. «Copiar como texto» sirve para pegarlo en Notas.
- **Recuperar:** *Ajustes → Restaurar…* (o el botón *Restaurar copia* que aparece en Inicio, Biblioteca y Favoritos cuando está vacío). Elige el archivo o pega el texto. Antes de aplicar nada se muestra un resumen; puedes **Fusionar** (añade lo que falta) o **Reemplazar todo**, y siempre hay **Deshacer**.
- **Estadísticas de escucha:** van dentro de la copia. Al restaurar una copia antigua que no las tenga, las que ya tienes se conservan; al fusionar, de cada día se queda el registro con más escucha.
- **Avisos:** la app te recuerda guardar una copia si nunca lo hiciste o si hay cambios y la última copia tiene más de 7 días. «Más tarde» lo aplaza 3 días.
- **Qué no se guarda:** las claves de Podcast Index (por seguridad) ni las cachés. Al restaurar en otro dispositivo tendrás que volver a escribir la clave si no usas Worker.
- **Borrar todo** ofrece guardar una copia antes y permite deshacer al momento.
- La copia se valida antes de usarla: se rechaza lo que no sea de Podcasteca, se descarta lo dañado y solo se aceptan direcciones http(s). Los archivos de versiones anteriores (2.0 y 2.1) también se pueden restaurar.
- En Ajustes se ve cuánto ocupa la app y si el navegador ha concedido protección frente al borrado automático. Según la documentación de WebKit, Safari puede borrar los datos de una web no instalada que no se abre durante 7 días; añadirla a la pantalla de inicio evita esa regla, pero no protege de borrarlos a mano.

## Limitaciones conocidas

- **2.6.0:** el buscador de episodios y las listas se probaron en Chromium con un catálogo y feeds simulados y audio de prueba; **no en un iPhone real ni en Safari**. El buscador solo conoce lo cargado en la sesión (más, si pulsas «Cargar todos los episodios»); las descripciones guardadas de favoritos, historial, cola y novedades están recortadas a 300 caracteres. Una lista guarda una copia de los datos del episodio: si el podcast cambia la dirección del audio, hay que volver a añadirlo.
- **2.5.1:** el menú de «Continuar escuchando», la pestaña «Empezados», el orden cronológico y la reproducción automática se probaron en Chromium con un audio de prueba de 45 s y un catálogo y un feed RSS simulados; **no en un iPhone real ni en Safari ni con feeds reales**. Con la pantalla bloqueada, el paso automático al siguiente episodio depende de que iOS deje seguir a la página cuando acaba el audio; la app lo deja preparado de antemano para que sea instantáneo, pero solo se puede confirmar en el teléfono. Un podcast con feed completo muy grande tarda unos segundos en cargarse la primera vez en orden cronológico.
- «Quitar de la lista» borra el punto de reproducción de ese episodio (es la única forma de que deje de estar «empezado» sin marcarlo como escuchado).
- **2.5:** el botón de parar y «Continuar escuchando» se probaron en Chromium con un audio de prueba de 45 s y un catálogo simulado; **no en un iPhone real ni en Safari**. En iOS, liberar el audio al parar es lo que hace desaparecer el reproductor de la pantalla de bloqueo, pero eso solo se puede confirmar en el teléfono.
- «Continuar escuchando» se rellena con los episodios que ya has empezado a escuchar (más de 10 s). Los que escuchaste con versiones anteriores aparecen si siguen en tu historial, favoritos o cola. Si «Borras el historial», lo empezado sigue en «Continuar» (la app guarda aparte los datos de los últimos 40 empezados). Esa lista propia no viaja en la copia de seguridad: al restaurar se reconstruye con el progreso y el historial, que sí viajan.
- El historial ya recogía todo lo que empiezas a reproducir (no solo lo terminado); un episodio terminado vuelve a la cabeza del historial al acabar.
- **2.4:** el botón de AirPlay, el retroceso al reanudar y las estadísticas se probaron en Chromium con un reproductor simulado (el selector de AirPlay se simuló); **no en un iPhone real**. Con la pantalla bloqueada iOS puede espaciar los avisos de reproducción, así que las estadísticas podrían quedarse algo cortas en escuchas muy largas con el teléfono bloqueado.
- «Tengo un rato» solo usa los **6 últimos episodios de cada podcast** que ya tengan duración conocida; los de duración desconocida no entran en la mezcla.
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
