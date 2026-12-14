/* Módulos 6, 7 y 8 (solo Android): Play Store, Gmail y Chrome.
   Usan las pantallas de gapps.js y comprueban los eventos que emiten (stOpen, gmStar, crTab…).
   Todo lo que aparece en pantalla es inventado. Se añaden a buildLessons (lessons.js) en Android. */
(function () {
  'use strict';
  var AM = window.AM;

  var ev = function (type, test) { return function (e) { return e.type === type && (!test || test(e)); }; };
  var focus = function (id) { return function (e) { return e.type === 'focus' && e.id === id; }; };
  var tap = function (id) { return '[data-tap="' + id + '"]'; };
  /* ejercicio de escribir: igual que en los módulos 1 y 2 (primero «Mira», luego «Ahora tú») */
  var typed = function (scene, cfg, field, target, say) {
    var t = { field: field, target: target, demo: true, assist: true }, o = { say: say, type: t, hint: '[data-fid="' + field + '"]' };
    if (scene) { o.scene = scene; o.cfg = cfg || {}; }
    return o;
  };
  var has = function (re) { return function (e) { return re.test(e.body || ''); }; };

  function googleLessons() {
    var M = [];

    /* ============ MÓDULO 6: PLAY STORE ============ */
    M.push({
      id: 6, img: 'google-play', title: 'Play Store (tienda de apps)',
      desc: 'Buscar una app, instalarla o quitarla, actualizarla y comprobar la seguridad del móvil.',
      steps: [
        { title: 'Ir a la pestaña Buscar', ok: 'Muy bien. En la pestaña <b>Buscar</b> escribes lo que quieres encontrar.',
          tasks: [{ scene: 'store', cfg: { view: 'apps' }, say: 'Esta es la <b>tienda de apps</b>. Abajo hay unas pestañas. Toca <mark>Buscar</mark> (la lupa).',
            hint: tap('g.st.nav.search'), goal: ev('stNav', function (e) { return e.view === 'search'; }) }] },
        { title: 'Buscar una app por su nombre', ok: 'Así se busca cualquier app: escribes una palabra y tocas la que quieres.',
          tasks: [
            typed('store', { view: 'search' }, 'gq', 'pasos', 'Toca el cuadro <mark>Buscar aplicaciones y juegos</mark> y escribe <mark>pasos</mark>.'),
            { say: 'Ahora toca <mark>Mis Pasos</mark>, la app que aparece.', hint: tap('g.st.open.pasos'), goal: ev('stOpen', function (e) { return e.key === 'pasos'; }) }
          ] },
        { title: 'Instalar una app', ok: 'Ya está instalada. Para instalar una app, solo hay que tocar <b>Instalar</b>.',
          tasks: [{ scene: 'store', cfg: { view: 'app', key: 'pasos' }, say: 'Esta es la ficha de <b>Mis Pasos</b>. Toca el botón <mark>Instalar</mark>.',
            hint: tap('g.st.inst.pasos'), goal: ev('stInstall', function (e) { return e.key === 'pasos'; }) }] },
        { title: 'Quitar una app que no usas', ok: 'La app ya no está en el móvil. Si te arrepientes, puedes <b>instalarla otra vez</b> desde la tienda.',
          tasks: [
            { scene: 'store', cfg: { view: 'you' }, say: 'Vamos a quitar una app que ya no usas. Toca <mark>Tú</mark>, abajo a la derecha.',
              hint: tap('g.st.nav.you'), goal: ev('stNav', function (e) { return e.view === 'you'; }) },
            { say: 'Toca <mark>Gestionar apps y dispositivo</mark>.', hint: tap('g.st.open.manage'), goal: ev('stOpen', function (e) { return e.to === 'manage'; }) },
            { say: 'Toca la pestaña <mark>Gestionar</mark> para ver todas tus apps.', hint: tap('g.st.mtab.ges'), goal: ev('stTab', function (e) { return e.tab === 'ges'; }) },
            { say: 'Toca <mark>Agenda Familiar</mark>.', hint: tap('g.st.open.agenda'), goal: ev('stOpen', function (e) { return e.key === 'agenda'; }) },
            { say: 'Toca el botón <mark>Desinstalar</mark>.', hint: tap('g.st.inst.agenda'), goal: ev('stUninstall', function (e) { return e.key === 'agenda'; }) }
          ] },
        { title: 'Actualizar una app', ok: 'Ya está actualizada. Cuando la tienda avise de <b>actualizaciones</b>, ya sabes dónde mirar.',
          tasks: [
            { scene: 'store', cfg: { view: 'manage', tab: 'res' }, say: 'Estás en <b>Gestionar apps y dispositivo</b>. Toca <mark>Actualizaciones disponibles</mark>.',
              hint: tap('g.st.open.updates'), goal: ev('stOpen', function (e) { return e.to === 'updates'; }) },
            { say: 'Toca <mark>Actualizar</mark> al lado de <b>Recetas Caseras</b>.', hint: tap('g.st.upd.recetas'), goal: ev('stUpdate', function (e) { return e.key === 'recetas'; }) }
          ] },
        { title: 'Actualizar todas de una vez', ok: 'Si tienes muchas actualizaciones, puedes hacerlas todas juntas. Así no tienes que ir una a una.',
          tasks: [{ scene: 'store', cfg: { view: 'updates' }, say: 'Si hay muchas, se pueden hacer todas a la vez. Toca <mark>Actualizar todo</mark>.',
            hint: tap('g.st.updall'), goal: ev('stUpdateAll') }] },
        { title: 'Revisar la seguridad del móvil', ok: 'Ya lo sabes: de vez en cuando, <b>Analizar</b> comprueba que el móvil está seguro.',
          tasks: [
            { scene: 'store', cfg: { view: 'you' }, say: 'Google tiene un protector del móvil llamado <b>Play Protect</b>. Toca <mark>Tú</mark>.',
              hint: tap('g.st.nav.you'), goal: ev('stNav', function (e) { return e.view === 'you'; }) },
            { say: 'Toca <mark>Google Play Protect</mark>.', hint: tap('g.st.open.protect'), goal: ev('stOpen', function (e) { return e.to === 'protect'; }) },
            { say: 'Toca el botón <mark>Analizar</mark>.', hint: tap('g.st.scan'), goal: ev('stScan') }
          ] }
      ]
    });

    /* ============ MÓDULO 7: GMAIL ============ */
    M.push({
      id: 7, img: 'gmail', title: 'Gmail (correo)',
      desc: 'Buscar un correo, abrirlo, marcarlo con una estrella, responder, escribir uno nuevo y vaciar la papelera.',
      steps: [
        { title: 'Buscar un correo', ok: 'Con muchos correos, buscar ahorra mucho tiempo: escribes una palabra y solo aparecen esos.',
          tasks: [
            { scene: 'gmail', cfg: { view: 'list', folder: 'inbox' }, say: 'Esta es la bandeja de <b>Gmail</b>. Para buscar, toca el cuadro <mark>Buscar en el correo</mark>.',
              hint: '[data-fid="gq"]', goal: focus('gq') },
            typed(null, null, 'gq', 'fotos', 'Escribe la palabra <mark>fotos</mark>. Fíjate: solo se quedan los correos que hablan de fotos.')
          ] },
        { title: 'Abrir un correo', ok: 'Al abrirlo lo lees entero. Para volver a la lista, toca la flecha <b>←</b> de arriba.',
          tasks: [{ scene: 'gmail', cfg: { view: 'list', folder: 'inbox' }, say: 'Toca el correo de <mark>Lucía</mark>, el que dice «Fotos de la excursión».',
            hint: tap('g.gm.open.m2'), goal: ev('gmOpen', function (e) { return e.id === 'm2'; }) }] },
        { title: 'Marcar con una estrella', ok: 'La estrella sirve para encontrar después los correos que más te importan. Aparecen en <b>Destacados</b>.',
          tasks: [{ scene: 'gmail', cfg: { view: 'msg', id: 'm2' }, say: 'Este correo es importante para ti. Toca la <mark>estrella ☆</mark> de arriba para marcarlo.',
            hint: tap('g.gm.star.m2'), goal: ev('gmStar', function (e) { return e.id === 'm2' && e.on; }) }] },
        { title: 'Responder y enviar', ok: 'Ya sabes responder. Al enviar, el correo llega a la otra persona en unos segundos.',
          tasks: [
            { scene: 'gmail', cfg: { view: 'msg', id: 'm2' }, say: 'Toca <mark>Responder</mark> para contestarle a Lucía.', hint: tap('g.gm.reply.m2'), goal: ev('gmReply') },
            typed(null, null, 'body', 'Gracias', 'En el cuadro grande, escribe la palabra <mark>Gracias</mark>.'),
            { say: 'Ahora toca la flecha <mark>➤</mark> de arriba para enviarlo.', hint: tap('g.mail.send'), goal: ev('mailSend', has(/Gracias/)) }
          ] },
        { title: 'Escribir un correo nuevo', ok: 'Ya sabes escribir un correo nuevo. La <b>@</b> está en el teclado de números (<kbd>?123</kbd>).',
          tasks: [
            { scene: 'gmail', cfg: { view: 'list', folder: 'inbox' }, say: 'Para escribir un correo nuevo, toca el botón <mark>Redactar</mark> de abajo.',
              hint: tap('g.gm.compose'), goal: ev('gmCompose') },
            typed(null, null, 'to', 'lucia@ejemplo.es', 'En <mark>Para</mark> escribe la dirección <b>lucia@ejemplo.es</b>.')
          ] },
        { title: 'Vaciar la papelera', ok: 'Los correos de la papelera se borran de verdad al vaciarla. Por eso el móvil siempre pregunta antes.',
          tasks: [
            { scene: 'gmail', cfg: { view: 'list', folder: 'inbox' }, say: 'Para ver lo que has borrado, toca el botón <mark>≡</mark> de arriba a la izquierda.',
              hint: tap('g.gm.menu'), goal: ev('gmMenu') },
            { say: 'Toca <mark>Papelera</mark>.', hint: tap('g.gm.fold.trash'), goal: ev('gmFolder', function (e) { return e.folder === 'trash'; }) },
            { say: 'Toca <mark>Vaciar papelera ahora</mark>.', hint: tap('g.gm.ask'), goal: ev('gmAsk') },
            { say: 'Te pregunta si estás seguro. Toca <mark>Vaciar</mark>.', hint: tap('g.gm.dlgyes'), goal: ev('gmTrashEmpty') }
          ] }
      ]
    });

    /* ============ MÓDULO 8: CHROME ============ */
    M.push({
      id: 8, img: 'cromo', title: 'Chrome (navegador)',
      desc: 'Buscar en internet, abrir y cerrar pestañas, guardar una página favorita, ver descargas y borrar el historial.',
      steps: [
        { title: 'Buscar en internet', ok: 'Para buscar basta con escribir en ese cuadro. Chrome te enseña las páginas que hablan de eso.',
          tasks: [typed('browser', {}, 'q', 'receta tortilla', 'Toca el cuadro <mark>Buscar en Google</mark> y escribe <mark>receta tortilla</mark>.')] },
        { title: 'Abrir una pestaña nueva', ok: 'Una pestaña nueva es como una hoja más dentro de Chrome. Puedes tener todas las que necesites.',
          tasks: [
            { scene: 'chrome', cfg: { view: 'news' }, say: 'Toca los tres puntos <mark>⋮</mark> de arriba a la derecha.', hint: tap('g.cr.menu'), goal: ev('crMenu') },
            { say: 'Toca <mark>Nueva pestaña</mark>.', hint: tap('g.cr.newtab'), goal: ev('crNewTab') }
          ] },
        { title: 'Cambiar de pestaña', ok: 'Para cambiar de pestaña, tocas el cuadradito con el número y eliges la que quieres.',
          tasks: [
            { scene: 'chrome', cfg: { view: 'news' }, say: 'Toca el cuadradito con el número <mark>3</mark>: son las pestañas que tienes abiertas.', hint: tap('g.cr.tabs'), goal: ev('crTabs') },
            { say: 'Toca <mark>Horarios del mercado</mark>.', hint: tap('g.cr.tab.1'), goal: ev('crTab', function (e) { return e.i === 1; }) }
          ] },
        { title: 'Cerrar una pestaña', ok: 'Cerrar las pestañas que ya no usas deja Chrome más ordenado.',
          tasks: [{ scene: 'chrome', cfg: { view: 'tabs' }, say: 'Para cerrar una pestaña, toca la <mark>✕</mark> de su esquina. Cierra la de <b>Horarios del mercado</b>.',
            hint: tap('g.cr.close.1'), goal: ev('crClose', function (e) { return e.i === 1; }) }] },
        { title: 'Guardar una página favorita', ok: 'Ya está guardada en <b>Marcadores</b>. Así vuelves a ella cuando quieras.',
          tasks: [
            { scene: 'chrome', cfg: { view: 'news' }, say: 'Esta noticia te gusta. Toca los tres puntos <mark>⋮</mark>.', hint: tap('g.cr.menu'), goal: ev('crMenu') },
            { say: 'Toca la <mark>estrella ☆</mark> de la fila de arriba.', hint: tap('g.cr.star'), goal: ev('crStar', function (e) { return e.on; }) }
          ] },
        { title: 'Borrar lo de la última hora', ok: 'Así puedes borrar solo lo más reciente. Si quieres borrar todo, eliges <b>Desde siempre</b>.',
          tasks: [
            { scene: 'chrome', cfg: { view: 'hist' }, say: 'Chrome guarda en el <b>historial</b> las páginas que visitas. Vamos a borrar solo lo de la última hora. Toca <mark>⋮</mark>.',
              hint: tap('g.cr.menu'), goal: ev('crMenu') },
            { say: 'Toca <mark>Borrar datos de navegación</mark>.', hint: '.cr-menu ' + tap('g.cr.clear'), goal: ev('crClearOpen') },
            { say: 'Toca <mark>Última hora</mark>.', hint: tap('g.cr.range.hour'), goal: ev('crRange', function (e) { return e.range === 'hour'; }) },
            { say: 'Ahora toca <mark>Eliminar datos</mark>.', hint: tap('g.cr.dlgyes'), goal: ev('crClear', function (e) { return e.range === 'hour'; }) }
          ] },
        { title: 'Ver las descargas', ok: 'Ahí encuentras los archivos que has descargado, para abrirlos cuando los necesites.',
          tasks: [
            { scene: 'chrome', cfg: { view: 'news' }, say: 'Lo que descargas (fotos, archivos…) se guarda en <b>Descargas</b>. Toca <mark>⋮</mark>.', hint: tap('g.cr.menu'), goal: ev('crMenu') },
            { say: 'Toca <mark>Descargas</mark>.', hint: '.cr-menu ' + tap('g.cr.down'), goal: ev('crDown') }
          ] }
      ]
    });

    return M;
  }

  AM.googleLessons = googleLessons;
})();
