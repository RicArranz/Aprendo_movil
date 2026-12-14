/* Módulos 6, 7 y 8 (solo iPhone): App Store, Correo (bandeja) y Safari (pestañas, favoritos e historial).
   Usan las pantallas de apple.js y comprueban los eventos que emiten (imStGet, imFlag, sfTab…).
   Todo lo que aparece en pantalla es inventado. Se añaden a buildLessons (lessons.js) en iPhone. */
(function () {
  'use strict';
  var AM = window.AM;

  var ev = function (type, test) { return function (e) { return e.type === type && (!test || test(e)); }; };
  var tap = function (id) { return '[data-tap="' + id + '"]'; };
  /* ejercicio de escribir: igual que en los módulos 1 y 2 (primero «Mira», luego «Ahora tú») */
  var typed = function (scene, cfg, field, target, say) {
    var t = { field: field, target: target, demo: true, assist: true }, o = { say: say, type: t, hint: '[data-fid="' + field + '"]' };
    if (scene) { o.scene = scene; o.cfg = cfg || {}; }
    return o;
  };
  var has = function (re) { return function (e) { return re.test(e.body || ''); }; };
  /* al empezar el paso, Safari se pone en la pestaña «cur» (y se le puede añadir alguna); se vuelve a dibujar */
  var safariTabs = function (cur, extra) {
    return function (p) {
      var s = AM.IA.state(p, 'isf');
      if (extra) extra(s);
      s.cur = cur;
      p.renderScene('isafari', {});
    };
  };

  function appleLessons() {
    var M = [];

    /* ============ MÓDULO 6: APP STORE ============ */
    M.push({
      id: 6, icon: 'grid', title: 'App Store (tienda de apps)',
      desc: 'Buscar una app, verla, instalarla y actualizar las que ya tienes.',
      steps: [
        { title: 'Ir a la pestaña Buscar', ok: 'Muy bien. En <b>Buscar</b> escribes lo que quieres encontrar.',
          tasks: [{ scene: 'iappstore', cfg: { view: 'hoy' }, say: 'Esta es la <b>tienda de apps</b>. Abajo hay unas pestañas. Toca <mark>Buscar</mark> (la lupa).',
            hint: tap('i.st.nav.buscar'), goal: ev('imStNav', function (e) { return e.view === 'buscar'; }) }] },
        { title: 'Buscar una app por su nombre', ok: 'Así se busca cualquier app: escribes una palabra y tocas la que quieres.',
          tasks: [typed('iappstore', { view: 'buscar' }, 'aq', 'pasos', 'Toca el cuadro de arriba y escribe <mark>pasos</mark>.')] },
        { title: 'Ver la ficha de la app', ok: 'En la ficha ves de qué trata la app, quién la hace y cuánto ocupa antes de instalarla.',
          tasks: [{ scene: 'iappstore', cfg: { view: 'buscar' }, say: 'Toca <mark>Mis Pasos</mark> para ver su ficha.', hint: tap('i.st.open.pasos'), goal: ev('imStOpen', function (e) { return e.key === 'pasos'; }) }] },
        { title: 'Obtener la app', ok: 'Ya está. Cuando se instala, el botón cambia y pone <b>Abrir</b>.',
          tasks: [{ scene: 'iappstore', cfg: { view: 'app', key: 'pasos', from: 'Buscar' }, say: 'Toca el botón <mark>Obtener</mark>.', hint: tap('i.st.get.pasos'), goal: ev('imStGet', function (e) { return e.key === 'pasos'; }) }] },
        { title: 'Ver las actualizaciones', ok: 'Las apps se actualizan para estar al día. Aquí ves cuáles tienen novedades.',
          tasks: [
            { scene: 'iappstore', cfg: { view: 'hoy' }, say: 'Toca la <mark>L</mark> de arriba a la derecha para abrir tu cuenta.', hint: tap('i.st.acc'), goal: ev('imStAcc') },
            { say: 'Toca <mark>Actualizaciones</mark>.', hint: tap('i.st.upd'), goal: ev('imStUpd') }
          ] },
        { title: 'Actualizar todas las apps', ok: 'Así todas las apps se actualizan a la vez. Hecho.',
          tasks: [{ scene: 'iappstore', cfg: { view: 'updates', from: 'Cuenta' }, say: 'Toca <mark>Actualizar todo</mark>.', hint: tap('i.st.updall'), goal: ev('imStUpdAll') }] }
      ]
    });

    /* ============ MÓDULO 7: CORREO (iPHONE) ============ */
    M.push({
      id: 7, icon: 'keyboard', title: 'Correo (bandeja de entrada)',
      desc: 'Buscar, leer, marcar con bandera, responder, escribir y vaciar la papelera.',
      steps: [
        { title: 'Buscar un correo', ok: 'Escribe una palabra del asunto o de quien lo envía, y solo se verán los correos que coinciden.',
          tasks: [typed('imail', { view: 'list', box: 'inbox' }, 'iq', 'fotos', 'Toca el cuadro <mark>Buscar</mark> de arriba y escribe <b>fotos</b>.')] },
        { title: 'Abrir un correo', ok: 'Al tocar un correo se abre para leerlo entero.',
          tasks: [{ scene: 'imail', cfg: { view: 'list', box: 'inbox' }, say: 'Toca <mark>Fotos de la excursión</mark>.', hint: tap('i.ml.open.m2'), goal: ev('imOpen', function (e) { return e.id === 'm2'; }) }] },
        { title: 'Marcar con bandera', ok: 'La bandera sirve para encontrar luego los correos importantes.',
          tasks: [{ scene: 'imail', cfg: { view: 'msg', id: 'm2' }, say: 'Toca la <mark>bandera</mark> de arriba para marcar el correo.', hint: tap('i.ml.flag.m2'), goal: ev('imFlag', function (e) { return e.on === true; }) }] },
        { title: 'Responder y enviar', ok: 'Ya sabes responder. Al enviar, el correo llega a la otra persona en unos segundos.',
          tasks: [
            { scene: 'imail', cfg: { view: 'msg', id: 'm2' }, say: 'Toca <mark>Responder</mark> (la flecha de abajo) para contestarle a Lucía.', hint: tap('i.ml.reply.m2'), goal: ev('imReply') },
            typed(null, null, 'body', 'Gracias', 'En el cuadro grande, escribe la palabra <mark>Gracias</mark>.'),
            { say: 'Ahora toca <mark>Enviar</mark>, arriba a la derecha.', hint: tap('i.ml.send'), goal: ev('mailSend', has(/Gracias/)) }
          ] },
        { title: 'Escribir un correo nuevo', ok: 'La <b>@</b> está en la página de números (<kbd>123</kbd>), al lado de las letras.',
          tasks: [
            { scene: 'imail', cfg: { view: 'list', box: 'inbox' }, say: 'Para escribir un correo nuevo, toca <mark>Redactar</mark> (el lápiz de abajo).', hint: tap('i.ml.compose'), goal: ev('imCompose') },
            typed(null, null, 'to', 'lucia@ejemplo.es', 'En <mark>Para</mark> escribe la dirección <b>lucia@ejemplo.es</b>.')
          ] },
        { title: 'Vaciar la papelera', ok: 'Los correos de la papelera se borran de verdad al vaciarla. Por eso el móvil siempre pregunta antes.',
          tasks: [
            { scene: 'imail', cfg: { view: 'list', box: 'inbox' }, say: 'Para cambiar de carpeta, toca <mark>Buzones</mark> arriba a la izquierda.', hint: tap('i.ml.drawer'), goal: ev('imDrawer') },
            { say: 'Toca <mark>Papelera</mark>.', hint: tap('i.ml.box.trash'), goal: ev('imBox', function (e) { return e.box === 'trash'; }) },
            { say: 'Toca <mark>Vaciar papelera</mark>, abajo.', hint: tap('i.ml.empty'), goal: ev('imEmpty') },
            { say: 'Confirma con <mark>Vaciar</mark>.', hint: tap('i.ml.dlgyes'), goal: ev('imTrashEmpty') }
          ] }
      ]
    });

    /* ============ MÓDULO 8: SAFARI ============ */
    M.push({
      id: 8, icon: 'field', title: 'Safari (navegador)',
      desc: 'Buscar en internet, abrir y cerrar pestañas, guardar favoritos y borrar el historial.',
      steps: [
        { title: 'Buscar en internet', ok: 'Así buscas cualquier cosa: escribes en el cuadro de abajo y lo mandas buscar.',
          tasks: [typed('isafari', {}, 'q', 'receta tortilla', 'Toca el cuadro <b>Buscar o introducir sitio web</b> y escribe <mark>receta tortilla</mark>.')] },
        { title: 'Abrir una pestaña nueva', ok: 'Las pestañas son como hojas distintas: puedes tener varias abiertas a la vez.',
          tasks: [
            { scene: 'isafari', cfg: {}, say: 'Toca el botón de <mark>pestañas</mark> (los dos cuadraditos de abajo a la derecha).', hint: tap('i.sf.tabs'), goal: ev('sfTabs') },
            { say: 'Toca <mark>+ Nueva pestaña</mark>.', hint: tap('i.sf.newtab'), goal: ev('sfNewTab') }
          ] },
        { title: 'Cambiar de pestaña', ok: 'Para cambiar, tocas la pestaña que quieres ver.',
          tasks: [
            { scene: 'isafari', cfg: {}, say: 'Toca el botón de <mark>pestañas</mark>.', hint: tap('i.sf.tabs'), goal: ev('sfTabs') },
            { say: 'Toca la pestaña de la <b>receta de tortilla</b>.', hint: tap('i.sf.tab.0'), goal: ev('sfTab', function (e) { return e.i === 0; }) }
          ] },
        { title: 'Cerrar una pestaña', ok: 'Cuando ya no la necesitas, la cierras con la <b>X</b>. La página no se pierde del historial.',
          tasks: [
            { scene: 'isafari', cfg: {}, setup: safariTabs(0, function (s) { s.tabs.push({ t: 'Pestaña nueva', k: 'new' }); }), say: 'Toca el botón de <mark>pestañas</mark>.', hint: tap('i.sf.tabs'), goal: ev('sfTabs') },
            { say: 'Toca la <mark>X</mark> de una de las pestañas en blanco.', hint: tap('i.sf.close.1'), goal: ev('sfClose', function (e) { return e.i === 1; }) },
            { say: 'Vuelve a la receta: toca su pestaña.', hint: tap('i.sf.tab.0'), goal: ev('sfTab', function (e) { return e.i === 0; }) }
          ] },
        { title: 'Guardar una página favorita', ok: 'Así vuelves a esa página cuando quieras, sin buscarla otra vez.',
          tasks: [
            { scene: 'isafari', cfg: {}, setup: safariTabs(0), say: 'Toca el botón de <mark>compartir</mark> (la flecha hacia arriba, abajo).', hint: tap('i.sf.share'), goal: ev('sfShare') },
            { say: 'Toca <mark>Añadir a Favoritos</mark>.', hint: tap('i.sf.fav'), goal: ev('sfBookmark') }
          ] },
        { title: 'Borrar lo de la última hora', ok: 'Así puedes borrar solo lo más reciente. Si quieres borrar todo, eliges <b>Todo el historial</b>.',
          tasks: [
            { scene: 'isafari', cfg: {}, say: 'Toca el botón de <mark>marcadores</mark> (el libro, abajo).', hint: tap('i.sf.bm'), goal: ev('sfBm') },
            { say: 'Toca <mark>Historial</mark> arriba.', hint: tap('i.sf.bmtab.hist'), goal: ev('sfHist') },
            { say: 'Toca <mark>Borrar…</mark>.', hint: tap('i.sf.clear'), goal: ev('sfClearOpen') },
            { say: 'Toca <mark>Última hora</mark>.', hint: tap('i.sf.range.hour'), goal: ev('sfRange', function (e) { return e.range === 'hour'; }) },
            { say: 'Ahora toca <mark>Borrar historial</mark>.', hint: tap('i.sf.dlgyes'), goal: ev('sfClear', function (e) { return e.range === 'hour'; }) }
          ] }
      ]
    });

    return M;
  }

  AM.appleLessons = appleLessons;
})();
