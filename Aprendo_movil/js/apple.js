/* Apps de iPhone: App Store, Correo (bandeja de entrada) y Safari (pestañas, favoritos e historial).
   Como gapps.js (Android): TODO el contenido es inventado y cada toque (data-tap="i.<app>.<acción>.<dato>")
   cambia el estado y emite un evento (imStGet, imFlag, sfTab…) que comprueban los ejercicios de apple-lessons.js.
   Solo se usa cuando el móvil es iPhone. */
(function () {
  'use strict';
  var AM = window.AM, SCENES = AM.SCENES, APPS = AM.APPS, esc = AM.esc, svgS = AM.svgS, IS = AM.IS;
  var IA = AM.IA = {};

  /* ---------- registro (solo iPhone) ---------- */
  APPS.appstore = ['App Store', '🛍️', '#0a84ff'];
  AM.APP_SCENE.ios.appstore = 'iappstore';
  AM.APP_SCENE.ios.correo = 'imail';     /* el icono de Correo abre la bandeja; «mail» sigue siendo la pantalla de escribir */
  AM.APP_SCENE.ios.safari = 'isafari';   /* el icono de Safari abre la versión con pestañas */
  AM.SCENE_APP.ios.iappstore = 'appstore';
  AM.SCENE_APP.ios.imail = 'correo';
  AM.SCENE_APP.ios.isafari = 'safari';

  /* ---------- contenido inventado ---------- */
  var DATA = {
    apps: {
      pasos:   { name: 'Mis Pasos', dev: 'Camina Fácil', ic: '👟', bg: '#34c759', rate: '4,6', size: '32 MB', kw: 'andar caminar salud', desc: 'Cuenta tus pasos cada día y ponte pequeñas metas, a tu ritmo.', inst: false, upd: false },
      recetas: { name: 'Recetas Caseras', dev: 'Cocina Sencilla', ic: '🍲', bg: '#ff9f0a', rate: '4,5', size: '48 MB', kw: 'cocina comida', desc: 'Recetas sencillas con fotos paso a paso, para cocinar cada día.', inst: true, upd: true },
      mapas:   { name: 'Mapa del Pueblo', dev: 'Ruta Local', ic: '🗺️', bg: '#30d158', rate: '4,2', size: '120 MB', kw: 'ruta calles', desc: 'Calles, paradas de autobús y farmacias del pueblo, sin conexión.', inst: true, upd: true },
      tiempo:  { name: 'Tiempo Hoy', dev: 'Meteo Demo', ic: '⛅', bg: '#64d2ff', rate: '4,7', size: '35 MB', kw: 'lluvia temperatura', desc: 'El tiempo de hoy y de los próximos días, con avisos de lluvia.', inst: true, upd: false },
      agenda:  { name: 'Agenda Familiar', dev: 'Calendario Ejemplo', ic: '📅', bg: '#ff453a', rate: '4,3', size: '22 MB', kw: 'citas calendario', desc: 'Apunta las citas y los cumpleaños de la familia.', inst: true, upd: false },
      sudoku:  { name: 'Sudoku Plus', dev: 'Juegos Tranquilos', ic: '🔢', bg: '#5e5ce6', rate: '4,4', size: '90 MB', kw: 'juego numeros', desc: 'Sudokus de todos los niveles, para jugar sin prisa.', inst: false, upd: false }
    },
    order: ['pasos', 'recetas', 'mapas', 'tiempo', 'agenda', 'sudoku'],
    mails: [
      { id: 'm1', from: 'Biblioteca Municipal', mail: 'biblioteca@correo-ejemplo.com', subj: 'Tu libro ya está listo', snip: 'Puedes recogerlo en el mostrador hasta el viernes.', time: '10:12', unread: true,
        body: 'Hola: el libro que reservaste ya está en la biblioteca.\n\nPuedes recogerlo de lunes a sábado en el mostrador de préstamos.\n\nUn saludo.' },
      { id: 'm2', from: 'Lucía', mail: 'lucia@correo-ejemplo.com', subj: 'Fotos de la excursión', snip: 'Te he enviado las fotos del domingo. ¡Mira la del lago!', time: 'Ayer', unread: true,
        body: '¡Hola! Te he mandado las fotos de la excursión del domingo.\n\nMira la del lago, salió preciosa.\n\nUn abrazo,\nLucía' },
      { id: 'm3', from: 'Clínica Ejemplo', mail: 'citas@clinica-ejemplo.es', subj: 'Recordatorio de cita: jueves a las 9:30', snip: 'Le recordamos su cita del jueves. Si no puede venir, avise.', time: '9 dic',
        body: 'Le recordamos su cita del jueves a las 9:30.\n\nSi no puede venir, avísenos antes del miércoles.' },
      { id: 'm4', from: 'Club de lectura', mail: 'club@correo-ejemplo.com', subj: 'Libro del mes: Historias de barrio', snip: 'Este mes leemos un libro muy bonito. ¿Te apuntas?', time: '5 dic',
        body: 'Este mes leemos «Historias de barrio».\n\n¿Te apuntas? Nos reunimos el último jueves de cada mes.' },
      { id: 'm5', from: 'Tienda Online', mail: 'ofertas@tienda-ejemplo.com', subj: 'Oferta de fin de semana: 20 % menos', snip: 'Solo hasta el domingo en toda la tienda.', time: '3 dic',
        body: 'Este fin de semana, un 20 % de descuento en toda la tienda.' }
    ],
    trash: [
      { id: 't1', from: 'Pedidos', mail: 'pedidos@tienda-ejemplo.com', subj: 'Pedido enviado', snip: 'Tu pedido ya va de camino.', time: '1 dic', body: 'Tu pedido ya va de camino.' },
      { id: 't2', from: 'Club de lectura', mail: 'club@correo-ejemplo.com', subj: 'Reunión de octubre', snip: 'La reunión es en la biblioteca.', time: '28 nov', body: 'La reunión es en la biblioteca, a las 19:00.' }
    ],
    sent: [ { id: 'e1', from: 'Para: Lucía', mail: 'lucia@correo-ejemplo.com', subj: 'Gracias por las fotos', snip: 'Qué bonitas han salido.', time: '30 nov', body: 'Qué bonitas han salido. Gracias.' } ],
    pages: {
      receta:     { url: 'cocina-ejemplo.es', title: 'Receta de tortilla', ic: '🍳', bg: '#fde68a', text: 'Para dos personas: cuatro huevos, dos patatas medianas, una cebolla y aceite de oliva. Pela y corta las patatas en láminas finas y fríelas a fuego suave. Bate los huevos, mézclalos con las patatas y cuaja la tortilla por los dos lados.' },
      news:       { url: 'noticias-ejemplo.es', title: 'Noticias del barrio', ic: '📰', bg: '#bfdbfe', text: 'El mercado del jueves se traslada a la plaza mientras se arregla la calle. Habrá autobús gratis desde la estación de 9 a 14 horas.' },
      mercado:    { url: 'mercado-ejemplo.es', title: 'Horarios del mercado', ic: '🛒', bg: '#d1fae5', text: 'De lunes a sábado, de 8:00 a 14:00. Los domingos, cerrado. Los puestos de fruta abren también por la tarde.' },
      biblioteca: { url: 'biblioteca-ejemplo.es', title: 'Horarios de la biblioteca', ic: '📚', bg: '#e9d5ff', text: 'Abierta de martes a viernes, de 10:00 a 20:00, y los sábados por la mañana.' }
    },
    favs: [ { t: 'Noticias del barrio', u: 'noticias-ejemplo.es', k: 'news' } ],
    hist: [
      { t: 'Receta de tortilla', u: 'cocina-ejemplo.es', when: 'hace 3 h', age: 2 },
      { t: 'Noticias del barrio', u: 'noticias-ejemplo.es', when: 'hace 20 min', age: 1 },
      { t: 'Horarios de la biblioteca', u: 'biblioteca-ejemplo.es', when: 'hace 10 min', age: 1 },
      { t: 'Horarios del mercado', u: 'mercado-ejemplo.es', when: 'ayer', age: 3 }
    ],
    tabsInit: [ { t: 'Receta de tortilla', k: 'receta' }, { t: 'Pestaña nueva', k: 'new' } ]
  };

  /* ---------- estado (en p.gx, como en gapps.js; se reinicia con resetApps) ---------- */
  var INIT = {
    ist: function () {
      var inst = {}, upd = {};
      Object.keys(DATA.apps).forEach(function (k) { inst[k] = DATA.apps[k].inst; upd[k] = DATA.apps[k].upd; });
      return { inst: inst, upd: upd };
    },
    iml: function () {
      var flag = {};
      DATA.mails.forEach(function (m) { flag[m.id] = false; });
      return { flag: flag, moved: {}, emptied: false, drawer: false, dlg: false };
    },
    isf: function () {
      return { tabs: DATA.tabsInit.map(function (t) { return { t: t.t, k: t.k }; }), cur: 1, sheet: null, bmtab: 'fav', range: null, dlg: false, favs: DATA.favs.slice(), hist: DATA.hist.slice() };
    }
  };
  function st(p, k) { if (!p.gx) p.gx = {}; if (!p.gx[k]) p.gx[k] = INIT[k](); return p.gx[k]; }
  function rerender(p) { p.renderScene(p.scene, p.sceneCfg); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  function findMail(id) {
    var all = DATA.mails.concat(DATA.trash, DATA.sent);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  /* ---------- iconos (línea fina, como en iOS) ---------- */
  var I = {
    back: svgS('<path d="M15 6l-6 6 6 6"/>', 24),
    fwd: svgS('<path d="M9 6l6 6-6 6"/>', 24),
    chev: svgS('<path d="M9 6l6 6-6 6"/>', 18),
    hoy: svgS('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/>', 24),
    apps: svgS('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>', 24),
    buscar: svgS('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', 24),
    flag: svgS('<path d="M6 21V4"/><path d="M6 4h12l-3 4.5 3 4.5H6"/>', 24),
    trash: svgS('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', 24),
    reply: svgS('<path d="M9 17l-5-5 5-5M4 12h10a6 6 0 016 6"/>', 24),
    pen: svgS('<path d="M4 20l1-4L16 5l3 3L8 19l-4 1z"/>', 24),
    share: svgS('<path d="M12 4v11M8 8l4-4 4 4M5 13v6h14v-6"/>', 24),
    book: svgS('<path d="M4 5.5C6 4.5 9 4.5 12 6c3-1.5 6-1.5 8-.5v13c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5z"/><path d="M12 6v13"/>', 24),
    tabs: svgS('<rect x="6" y="4" width="13" height="13" rx="3"/><path d="M4 8v9a3 3 0 003 3h9"/>', 24),
    x: svgS(IS.x, 20)
  };

  /* ================= App Store ================= */
  function stTabBar(v) {
    var tabs = [['hoy', 'Hoy', I.hoy], ['apps', 'Apps', I.apps], ['buscar', 'Buscar', I.buscar]];
    return '<nav class="ia-tbar ia-tb3">' + tabs.map(function (t) {
      return '<div class="ia-tb' + (t[0] === v ? ' on' : '') + '" data-tap="i.st.nav.' + t[0] + '">' + t[2] + '<span>' + t[1] + '</span></div>';
    }).join('') + '</nav>';
  }
  function stRow(k, sub) {
    var a = DATA.apps[k];
    return '<div class="ia-row" data-tap="i.st.open.' + k + '" data-q="' + esc(a.name + ' ' + a.dev + ' ' + a.kw) + '">' +
      '<span class="ia-ic" style="background:' + a.bg + '">' + a.ic + '</span>' +
      '<div class="ia-grow"><b>' + esc(a.name) + '</b><small>' + esc(sub || a.dev) + '</small></div>' + I.chev + '</div>';
  }
  function pendingCount(s) { return DATA.order.filter(function (k) { return s.inst[k] && s.upd[k]; }).length; }
  function storeScene(p, cfg) {
    var s = st(p, 'ist'), v = cfg.view || 'hoy', h;
    var avatar = '<span class="ia-av" data-tap="i.st.acc">L</span>';
    if (v === 'hoy') {
      h = '<div class="ia-head"><b class="ia-big">Hoy</b>' + avatar + '</div>' +
        '<div class="ia-feat" data-tap="i.st.open.recetas"><small>Novedad</small><b>Recetas Caseras</b><span>Cocina cada día con fotos paso a paso.</span></div>' +
        '<div class="ia-h">Sugerencias para ti</div>' + DATA.order.map(function (k) { return stRow(k); }).join('') + stTabBar(v);
    } else if (v === 'apps') {
      h = '<div class="ia-head"><b class="ia-big">Apps</b>' + avatar + '</div>' +
        DATA.order.map(function (k) { return stRow(k, s.inst[k] ? 'Instalada' : DATA.apps[k].dev); }).join('') + stTabBar(v);
    } else if (v === 'buscar') {
      h = '<div class="ia-head"><b class="ia-big">Buscar</b></div>' +
        '<div class="ia-search">' + p.field('aq', { type: 'search', enter: 'search', ph: 'Juegos, apps y más', ic: svgS(IS.search, 20), cap: false, cls: 'pill' }) + '</div>' +
        '<div class="ia-h">Búsquedas populares</div>' + DATA.order.map(function (k) { return stRow(k); }).join('') + stTabBar(v);
    } else if (v === 'app') {
      var a = DATA.apps[cfg.key], inst = s.inst[cfg.key];
      h = '<div class="ia-bar"><span class="ia-link" data-back>' + I.back + ' ' + esc(cfg.from || 'Atrás') + '</span><span></span></div>' +
        '<div class="ia-hero"><span class="ia-ic big" style="background:' + a.bg + '">' + a.ic + '</span><b>' + esc(a.name) + '</b><small>' + esc(a.dev) + '</small>' +
        '<div class="ia-get">' + (inst ? '<span class="ia-btn" data-tap="i.st.launch.' + cfg.key + '">Abrir</span>' : '<span class="ia-btn" data-tap="i.st.get.' + cfg.key + '">Obtener</span>') + '</div></div>' +
        '<p class="ia-desc">' + esc(a.desc) + '</p><small class="ia-meta">★ ' + a.rate + ' · ' + a.size + '</small>';
    } else if (v === 'cuenta') {
      var n = pendingCount(s);
      h = '<div class="ia-bar"><span class="ia-link" data-back>' + I.back + ' Atrás</span><b>Cuenta</b><span></span></div>' +
        '<div class="ia-prof"><span class="ia-av big">L</span><div><b>Lucía (ejemplo)</b><small>Cuenta de práctica</small></div></div>' +
        '<div class="ia-row" data-tap="i.st.upd"><span class="ia-ico2">⟳</span><div class="ia-grow"><b>Actualizaciones</b><small>' + (n ? n + ' pendientes' : 'Todo está al día') + '</small></div>' + I.chev + '</div>' +
        '<div class="ia-row" data-tap="i.st.noop"><span class="ia-ico2">💳</span><div class="ia-grow"><b>Pagos y suscripciones</b></div>' + I.chev + '</div>';
    } else if (v === 'updates') {
      var pend = DATA.order.filter(function (k) { return s.inst[k] && s.upd[k]; });
      h = '<div class="ia-bar"><span class="ia-link" data-back>' + I.back + ' Cuenta</span><b>Actualizaciones</b><span></span></div>' +
        (pend.length
          ? '<div class="ia-acts"><span class="ia-btn" data-tap="i.st.updall">Actualizar todo</span></div>' +
            pend.map(function (k) { var x = DATA.apps[k]; return '<div class="ia-row"><span class="ia-ic" style="background:' + x.bg + '">' + x.ic + '</span><div class="ia-grow"><b>' + esc(x.name) + '</b><small>' + esc(x.size) + '</small></div></div>'; }).join('')
          : '<p class="ia-note">Todas las apps están al día.</p>');
    }
    return '<div class="sc ia ia-store">' + h + '</div>';
  }
  function stAct(p, act, arg) {
    var s = st(p, 'ist');
    if (act === 'nav') { p.renderScene('iappstore', { view: arg }); return p.emit('imStNav', { view: arg }); }
    if (act === 'acc') { p.openIn('iappstore', { view: 'cuenta', from: 'Hoy' }); return p.emit('imStAcc', {}); }
    if (act === 'upd') { p.openIn('iappstore', { view: 'updates', from: 'Cuenta' }); return p.emit('imStUpd', {}); }
    if (act === 'open') { p.openIn('iappstore', { view: 'app', key: arg, from: 'Buscar' }); return p.emit('imStOpen', { key: arg }); }
    if (act === 'get') { s.inst[arg] = true; rerender(p); p.toast('«' + DATA.apps[arg].name + '» instalada.'); return p.emit('imStGet', { key: arg }); }
    if (act === 'launch') { p.toast('Esta app es de práctica: aquí no se abre.'); return p.emit('imStLaunch', { key: arg }); }
    if (act === 'updall') {
      var n = 0;
      DATA.order.forEach(function (k) { if (s.inst[k] && s.upd[k]) { s.upd[k] = false; n++; } });
      rerender(p); p.toast(n ? 'Apps actualizadas.' : 'Ya estaban al día.');
      return p.emit('imStUpdAll', { n: n });
    }
    if (act === 'noop') return p.toast('Esta opción no hace falta hoy.');
  }

  /* ================= Correo (iPhone) ================= */
  var BOXES = [['inbox', 'Recibidos', '📥'], ['flag', 'Marcados', '🚩'], ['sent', 'Enviados', '📤'], ['trash', 'Papelera', '🗑️']];
  function boxTitle(k) { var b = BOXES.filter(function (x) { return x[0] === k; })[0]; return b ? b[1] : ''; }
  function mailsOf(s, box) {
    var inbox = DATA.mails.filter(function (m) { return !s.moved[m.id]; });
    if (box === 'inbox') return inbox;
    if (box === 'flag') return inbox.filter(function (m) { return s.flag[m.id]; });
    if (box === 'sent') return DATA.sent;
    if (box === 'trash') return s.emptied ? [] : DATA.trash.concat(DATA.mails.filter(function (m) { return s.moved[m.id]; }));
    return [];
  }
  function mRow(m) {
    return '<div class="ia-mrow' + (m.unread ? ' unread' : '') + '" data-tap="i.ml.open.' + m.id + '" data-q="' + esc(m.from + ' ' + m.subj + ' ' + m.snip) + '">' +
      '<i class="ia-dot"></i><div class="ia-grow"><div class="ia-r1"><b>' + esc(m.from) + '</b><small>' + esc(m.time) + '</small></div>' +
      '<div class="ia-subj">' + esc(m.subj) + '</div><small class="ia-snip">' + esc(m.snip) + '</small></div></div>';
  }
  function drawer(s, box) {
    return '<div class="ia-scrim" data-tap="i.ml.drawoff"></div><div class="ia-sheet">' + BOXES.map(function (b) {
      return '<div class="ia-srow' + (b[0] === box ? ' on' : '') + '" data-tap="i.ml.box.' + b[0] + '"><span>' + b[2] + '</span><b>' + b[1] + '</b><small>' + mailsOf(s, b[0]).length + '</small></div>';
    }).join('') + '</div>';
  }
  function trashDlg() {
    return '<div class="ia-scrim" data-tap="i.ml.dlgno"></div><div class="ia-dlg"><b>¿Vaciar la papelera?</b>' +
      '<p>Los correos se borran de verdad y no se pueden recuperar.</p>' +
      '<div class="ia-dbtns"><span data-tap="i.ml.dlgno">Cancelar</span><span class="red" data-tap="i.ml.dlgyes">Vaciar</span></div></div>';
  }
  function mailScene(p, cfg) {
    var s = st(p, 'iml'), v = cfg.view || 'list', h, box = cfg.box || 'inbox';
    if (v === 'msg') {
      var m = findMail(cfg.id) || DATA.mails[0], on = !!s.flag[m.id];
      h = '<div class="ia-bar ia-sticky"><span class="ia-link" data-back>' + I.back + ' Recibidos</span>' +
        '<span class="ia-flag' + (on ? ' on' : '') + '" data-tap="i.ml.flag.' + m.id + '">' + I.flag + '</span></div>' +
        '<div class="ia-mhead"><b>' + esc(m.from) + '</b><small>' + esc(m.mail) + '</small><small>' + esc(m.time) + '</small><h4>' + esc(m.subj) + '</h4></div>' +
        '<div class="ia-mbody">' + m.body.split('\n').map(function (l) { return l ? '<p>' + esc(l) + '</p>' : ''; }).join('') + '</div>' +
        '<nav class="ia-tbar ia-mtb"><span class="ia-tb" data-tap="i.ml.del.' + m.id + '">' + I.trash + '<span>Papelera</span></span>' +
        '<span class="ia-tb" data-tap="i.ml.reply.' + m.id + '">' + I.reply + '<span>Responder</span></span></nav>';
    } else {
      var rows = mailsOf(s, box);
      h = '<div class="ia-bar ia-sticky"><span class="ia-link" data-tap="i.ml.drawer">Buzones</span><b>' + boxTitle(box) + '</b><span class="ia-link ia-dim">Editar</span></div>' +
        '<div class="ia-search">' + p.field('iq', { type: 'search', enter: 'search', ph: 'Buscar', ic: svgS(IS.search, 20), cap: false, cls: 'pill' }) + '</div>' +
        (rows.length ? rows.map(mRow).join('') : '<p class="ia-note">No hay correos aquí.</p>') +
        '<nav class="ia-tbar ia-mtb">' + (box === 'trash' && rows.length ? '<span class="ia-link red" data-tap="i.ml.empty">Vaciar papelera</span>' : '<span></span>') +
        '<span class="ia-tb" data-tap="i.ml.compose">' + I.pen + '<span>Redactar</span></span></nav>';
      if (s.drawer) h += drawer(s, box);
      if (s.dlg) h += trashDlg();
    }
    return '<div class="sc ia ia-mail">' + h + '</div>';
  }
  /* Redactar en iPhone: los mismos cuadros de siempre (Para, Asunto, mensaje), pero con «Enviar» que sí funciona */
  var baseMail = SCENES.mail;   /* ya envuelto por gapps.js (en Android, Redactar oscuro) */
  SCENES.mail = function (p, cfg) { return p.ios ? composeScene(p, cfg) : baseMail(p, cfg); };
  function composeScene(p, cfg) {
    return '<div class="sc ia ia-mail ia-comp"><div class="ia-bar ia-sticky"><span class="ia-link" data-tap="i.ml.cancel">Cancelar</span><b>Mensaje nuevo</b><span class="ia-link" data-tap="i.ml.send">Enviar</span></div>' +
      '<div class="ia-crow"><span>Para</span>' + p.field('to', { type: 'email', enter: 'next', next: 'subject', ph: '', cap: false, value: cfg.to || '' }) + '</div>' +
      '<div class="ia-crow"><span>Asunto</span>' + p.field('subject', { type: 'text', enter: 'next', next: 'body', ph: '', value: cfg.subj || '' }) + '</div>' +
      '<div class="ia-cbody">' + p.field('body', { type: 'text', area: true, enter: 'newline', ph: 'Escribe tu mensaje', value: cfg.body || cfg.value || '' }) + '</div></div>';
  }
  function sendAct(p, act) {
    if (act === 'cancel') return p.back();
    var to = p.getValue('to').trim(), subj = p.getValue('subject'), body = p.getValue('body');
    if (!to) { p.toast('Escribe a quién va el correo.'); return; }
    p.hideKb();
    p.emit('mailSend', { to: to, subject: subj, body: body });
    p.toast('Correo enviado.');
    p.back();
  }
  function mlAct(p, act, arg) {
    var s = st(p, 'iml');
    if (act === 'send' || act === 'cancel') return sendAct(p, act);
    if (act === 'open') { p.openIn('imail', { view: 'msg', id: arg }); return p.emit('imOpen', { id: arg }); }
    if (act === 'flag') { s.flag[arg] = !s.flag[arg]; rerender(p); return p.emit('imFlag', { id: arg, on: !!s.flag[arg] }); }
    if (act === 'del') { s.moved[arg] = true; p.toast('Correo movido a la papelera.'); p.emit('imTrash', { id: arg }); return p.back(); }
    if (act === 'reply') { var m = findMail(arg); p.openIn('mail', { to: m.mail, subj: 'Re: ' + m.subj }); return p.emit('imReply', { id: arg }); }
    if (act === 'compose') { p.openIn('mail', {}); return p.emit('imCompose', {}); }
    if (act === 'drawer') { s.drawer = true; rerender(p); return p.emit('imDrawer', {}); }
    if (act === 'drawoff') { s.drawer = false; return rerender(p); }
    if (act === 'box') { s.drawer = false; p.renderScene('imail', { view: 'list', box: arg }); return p.emit('imBox', { box: arg }); }
    if (act === 'empty') { s.dlg = true; rerender(p); return p.emit('imEmpty', {}); }
    if (act === 'dlgno') { s.dlg = false; return rerender(p); }
    if (act === 'dlgyes') { s.emptied = true; s.dlg = false; rerender(p); p.toast('La papelera está vacía.'); return p.emit('imTrashEmpty', {}); }
    if (act === 'noop') return p.toast('Esta opción no hace falta hoy.');
  }

  /* ================= Safari (iPhone) ================= */
  var HOME_TILES = [['🍳', 'Recetas', 'receta'], ['📰', 'Noticias', 'news'], ['🛒', 'Mercado', 'mercado'], ['📚', 'Biblioteca', 'biblioteca']];
  var RANGES = [['hour', 'Última hora'], ['day', 'Hoy'], ['all', 'Todo el historial']];
  function sfToolbar(s) {
    return '<div class="ia-tools"><span class="ia-tool dis">' + I.back + '</span><span class="ia-tool dis">' + I.fwd + '</span>' +
      '<span class="ia-tool" data-tap="i.sf.share">' + I.share + '</span><span class="ia-tool" data-tap="i.sf.bm">' + I.book + '</span>' +
      '<span class="ia-tool" data-tap="i.sf.tabs">' + I.tabs + '<i class="ia-cnt">' + s.tabs.length + '</i></span></div>';
  }
  function sheetShare() {
    return '<div class="ia-scrim" data-tap="i.sf.sheetoff"></div><div class="ia-sheet">' +
      '<div class="ia-srow" data-tap="i.sf.fav"><b>Añadir a Favoritos</b></div>' +
      '<div class="ia-srow" data-tap="i.sf.noop"><b>Copiar</b></div>' +
      '<div class="ia-srow cancel" data-tap="i.sf.sheetoff"><b>Cancelar</b></div></div>';
  }
  function sheetBookmarks(s) {
    var fav = s.bmtab === 'fav';
    var body = fav
      ? (s.favs.length ? s.favs.map(function (f) { return '<div class="ia-srow"><div class="ia-grow"><b>' + esc(f.t) + '</b><small>' + esc(f.u) + '</small></div></div>'; }).join('')
        : '<p class="ia-note">No tienes favoritos.</p>')
      : (s.hist.length ? s.hist.map(function (x) { return '<div class="ia-srow"><div class="ia-grow"><b>' + esc(x.t) + '</b><small>' + esc(x.u) + ' · ' + esc(x.when) + '</small></div></div>'; }).join('') +
          '<div class="ia-link red ia-clr" data-tap="i.sf.clear">Borrar…</div>'
        : '<p class="ia-note">No hay nada en el historial.</p>');
    return '<div class="ia-scrim" data-tap="i.sf.sheetoff"></div><div class="ia-sheet tall">' +
      '<div class="ia-seg"><span class="' + (fav ? 'on' : '') + '" data-tap="i.sf.bmtab.fav">Favoritos</span><span class="' + (fav ? '' : 'on') + '" data-tap="i.sf.bmtab.hist">Historial</span></div>' +
      body + '<div class="ia-srow cancel" data-tap="i.sf.sheetoff"><b>Cerrar</b></div></div>';
  }
  function rangeDlg(s) {
    return '<div class="ia-scrim" data-tap="i.sf.dlgno"></div><div class="ia-dlg"><b>Borrar historial</b><div class="ia-opts">' +
      RANGES.map(function (o) { return '<div class="ia-opt' + (s.range === o[0] ? ' on' : '') + '" data-tap="i.sf.range.' + o[0] + '">' + o[1] + '</div>'; }).join('') +
      '</div><div class="ia-dbtns"><span data-tap="i.sf.dlgno">Cancelar</span><span class="red" data-tap="i.sf.dlgyes">Borrar historial</span></div></div>';
  }
  function safariScene(p, cfg) {
    var s = st(p, 'isf'), tab = s.tabs[s.cur] || s.tabs[0], h, overlay = '';
    if (cfg.view === 'tabs') {
      h = '<div class="ia-bar ia-sticky"><span></span><b>Pestañas</b><span class="ia-link" data-tap="i.sf.done">Listo</span></div>' +
        '<div class="ia-grid">' + s.tabs.map(function (t, i) {
          var pic = tabPic(t.k);
          return '<div class="ia-card" data-tap="i.sf.tab.' + i + '"><div class="ia-thumb" style="background:' + pic.bg + '">' + pic.ic + '</div>' +
            '<div class="ia-ct">' + esc(t.t) + '</div><span class="ia-x" data-tap="i.sf.close.' + i + '">' + I.x + '</span></div>';
        }).join('') + '</div>' +
        '<nav class="ia-tbar ia-sbar"><span class="ia-link" data-tap="i.sf.newtab">+ Nueva pestaña</span></nav>';
    } else if (tab.k === 'new') {
      h = '<div class="ia-h">Favoritos</div><div class="ia-tiles">' + HOME_TILES.map(function (t) {
        return '<div class="ia-tile" data-tap="i.sf.open.' + t[2] + '"><i>' + t[0] + '</i>' + t[1] + '</div>';
      }).join('') + '</div>' +
        '<nav class="ia-tbar ia-sbar">' + p.field('q', { type: 'search', enter: 'search', ph: 'Buscar o introducir sitio web', cap: false }) + sfToolbar(s) + '</nav>';
    } else {
      var pg = DATA_PAGE(tab.k);
      h = '<div class="ia-url">🔒 ' + esc(pg.url) + '</div><div class="ia-page"><h3>' + esc(pg.title) + '</h3><p>' + esc(pg.text) + '</p></div>' +
        '<nav class="ia-tbar ia-sbar">' + sfToolbar(s) + '</nav>';
    }
    if (s.sheet === 'share') overlay = sheetShare();
    else if (s.sheet === 'bm') overlay = sheetBookmarks(s) + (s.dlg ? rangeDlg(s) : '');
    return '<div class="sc ia ia-safari">' + h + overlay + '</div>';
  }
  function DATA_PAGE(k) { return DATA.pages[k] || DATA.pages.news; }
  function tabPic(k) {
    if (k === 'new') return { ic: '+', bg: '#f2f2f7' };
    var pg = DATA_PAGE(k);
    return { ic: pg.ic, bg: pg.bg };
  }
  function sfAct(p, act, arg) {
    var s = st(p, 'isf');
    if (act === 'tabs') { p.renderScene('isafari', { view: 'tabs' }); return p.emit('sfTabs', {}); }
    if (act === 'done') { p.renderScene('isafari', {}); return p.emit('sfDone', {}); }
    if (act === 'newtab') { s.tabs.push({ t: 'Pestaña nueva', k: 'new' }); s.cur = s.tabs.length - 1; p.renderScene('isafari', {}); return p.emit('sfNewTab', {}); }
    if (act === 'tab') { var i = +arg; s.cur = i; p.renderScene('isafari', {}); return p.emit('sfTab', { i: i }); }
    if (act === 'open') {   /* un favorito de la pantalla de inicio abre su página en la pestaña actual */
      var pg0 = DATA.pages[arg];
      s.tabs[s.cur] = { t: pg0.title, k: arg };
      p.renderScene('isafari', {});
      return p.emit('sfOpen', { k: arg });
    }
    if (act === 'close') {
      var j = +arg;
      s.tabs.splice(j, 1);
      if (!s.tabs.length) s.tabs.push({ t: 'Pestaña nueva', k: 'new' });
      if (s.cur > j) s.cur--;
      if (s.cur >= s.tabs.length) s.cur = s.tabs.length - 1;
      p.renderScene('isafari', { view: 'tabs' });
      return p.emit('sfClose', { i: j });
    }
    if (act === 'share') { s.sheet = 'share'; rerender(p); return p.emit('sfShare', {}); }
    if (act === 'bm') { s.sheet = 'bm'; rerender(p); return p.emit('sfBm', {}); }
    if (act === 'sheetoff') { s.sheet = null; s.dlg = false; return rerender(p); }
    if (act === 'fav') {
      var k = s.tabs[s.cur].k, pg = DATA.pages[k];
      if (!pg) { s.sheet = null; rerender(p); p.toast('Esta pestaña todavía no es una página.'); return; }
      var exists = s.favs.some(function (f) { return f.k === k; });
      if (!exists) s.favs.push({ t: pg.title, u: pg.url, k: k });
      s.sheet = null; rerender(p);
      p.toast(exists ? 'Ya estaba en Favoritos.' : 'Añadido a Favoritos.');
      return p.emit('sfBookmark', { k: k, isNew: !exists });
    }
    if (act === 'bmtab') { s.bmtab = arg; rerender(p); return p.emit(arg === 'hist' ? 'sfHist' : 'sfBmTab', {}); }
    if (act === 'clear') { s.dlg = true; s.range = null; rerender(p); return p.emit('sfClearOpen', {}); }
    if (act === 'range') { s.range = arg; rerender(p); return p.emit('sfRange', { range: arg }); }
    if (act === 'dlgno') { s.dlg = false; return rerender(p); }
    if (act === 'dlgyes') {
      if (!s.range) { p.toast('Primero elige el periodo de tiempo.'); return; }
      var lvl = { hour: 1, day: 2, all: 3 }[s.range], r = s.range;
      s.hist = s.hist.filter(function (x) { return x.age > lvl; });
      s.dlg = false; s.range = null; rerender(p);
      p.toast('Historial borrado.');
      return p.emit('sfClear', { range: r });
    }
    if (act === 'noop') return p.toast('Esta opción no hace falta hoy.');
  }

  /* ---------- despacho: id = "i.<app>.<acción>[.<dato>]" ---------- */
  IA.act = function (p, id) {
    var a = id.split('.'), app = a[1], act = a[2], arg = a[3];
    if (app === 'st') return stAct(p, act, arg);
    if (app === 'ml') return mlAct(p, act, arg);
    if (app === 'sf') return sfAct(p, act, arg);
  };
  /* búsquedas: al escribir en «aq» (App Store) o «iq» (Correo) se ocultan las filas que no coinciden */
  IA.input = function (p, ev) {
    var sel = ev.id === 'aq' ? '.ia-store' : ev.id === 'iq' ? '.ia-mail' : null;
    if (!sel) return;
    var q = norm(ev.value);
    p.root.querySelectorAll('.p-app ' + sel + ' [data-q]').forEach(function (r) { r.hidden = !!q && norm(r.getAttribute('data-q')).indexOf(q) < 0; });
  };
  /* estado de una app para los ejercicios (apple-lessons.js); cada paso lo reinicia el motor */
  IA.state = function (p, k) { return st(p, k); };
  /* se llama al crear cada móvil (apps.js) */
  IA.attach = function (p) {
    p.on(function (ev, ph) {
      if (ev.type === 'tap' && ev.id && ev.id.indexOf('i.') === 0) IA.act(ph, ev.id);
      else if (ev.type === 'input') IA.input(ph, ev);
    });
  };

  SCENES.iappstore = storeScene;
  SCENES.imail = mailScene;
  SCENES.isafari = safariScene;
})();
