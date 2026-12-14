/* Apps de Google en Android: Play Store, Gmail y Chrome.
   Copian el aspecto de las apps reales (modo oscuro), pero TODO el contenido es inventado.
   Cada toque (data-tap="g.<app>.<acción>.<dato>") cambia el estado de la app y emite un evento
   (stOpen, stInstall, gmStar, crTab…) que comprueban los ejercicios de gapps-lessons.js. */
(function () {
  'use strict';
  var AM = window.AM, SCENES = AM.SCENES, APPS = AM.APPS, esc = AM.esc, svg = AM.svg, svgS = AM.svgS, IS = AM.IS, IC = AM.IC;
  var G = AM.G = {};

  /* ---------- registro (solo Android) ---------- */
  APPS.playstore = ['Play Store', '▶', '#1f1f1f', 'google-play', 1];
  AM.APP_SCENE.android.playstore = 'store';
  AM.APP_SCENE.android.correo = 'gmail';
  AM.SCENE_APP.android.store = 'playstore';
  AM.SCENE_APP.android.gmail = 'correo';
  AM.SCENE_APP.android.chrome = 'chrome';
  AM.DARK = { store: 1, gmail: 1, mail: 1, browser: 1, chrome: 1 };

  /* ---------- contenido inventado (nada de datos reales) ---------- */
  var DATA = {
    apps: {
      recetas:  { name: 'Recetas Caseras', dev: 'Cocina Sencilla', ic: '🍲', bg: '#f97316', rate: '4,5', size: '48 MB', game: false, inst: true, upd: true, kw: 'cocina comida', desc: 'Recetas sencillas con fotos paso a paso, para cocinar cada día.' },
      mapas:    { name: 'Mapa del Pueblo', dev: 'Ruta Local', ic: '🗺️', bg: '#16a34a', rate: '4,2', size: '120 MB', game: false, inst: true, upd: true, kw: 'ruta calles', desc: 'Calles, paradas de autobús y farmacias del pueblo, sin conexión.' },
      tiempo:   { name: 'Tiempo Hoy', dev: 'Meteo Demo', ic: '⛅', bg: '#0ea5e9', rate: '4,7', size: '35 MB', game: false, inst: true, upd: true, kw: 'lluvia temperatura', desc: 'El tiempo de hoy y de los próximos días, con avisos de lluvia.' },
      pasos:    { name: 'Mis Pasos', dev: 'Vida Activa', ic: '👟', bg: '#dc2626', rate: '4,1', size: '22 MB', game: false, inst: false, upd: false, kw: 'andar deporte salud', desc: 'Cuenta los pasos que das cada día y te anima a moverte un poquito más.' },
      agenda:   { name: 'Agenda Familiar', dev: 'Hogar Ejemplo', ic: '📒', bg: '#facc15', rate: '4,6', size: '18 MB', game: false, inst: true, upd: false, kw: 'citas calendario', desc: 'Apunta citas y cumpleaños de la familia para no olvidarlos.' },
      sudoku:   { name: 'Sudoku Plus', dev: 'Juegos Ejemplo', ic: '🔢', bg: '#6366f1', rate: '4,4', size: '60 MB', game: true, inst: true, upd: false, kw: 'numeros juego', desc: 'Sudokus de todos los niveles. Juega sin prisa.' },
      burbujas: { name: 'Burbujas Mágicas', dev: 'Juegos Ejemplo', ic: '🎈', bg: '#06b6d4', rate: '4,3', size: '40 MB', game: true, inst: false, upd: false, kw: 'juego niños', desc: 'Explota las burbujas de colores y pasa de nivel.' }
    },
    order: ['recetas', 'mapas', 'tiempo', 'pasos', 'agenda', 'sudoku', 'burbujas'],
    mails: [
      { id: 'm1', from: 'Biblioteca Municipal', mail: 'biblioteca@correo-ejemplo.com', subj: 'Tu libro ya está listo', snip: 'Puedes recogerlo en el mostrador hasta el viernes.', time: '10:12', unread: true,
        body: 'Hola: el libro que reservaste ya está en la biblioteca.\n\nPuedes recogerlo de lunes a sábado en el mostrador de préstamos.\n\nUn saludo.' },
      { id: 'm2', from: 'Lucía', mail: 'lucia@correo-ejemplo.com', subj: 'Fotos de la excursión', snip: 'Te he enviado las fotos del domingo. ¡Mira la del lago!', time: 'Ayer',
        body: '¡Hola! Te he mandado las fotos de la excursión del domingo.\n\nMira la del lago, salió preciosa.\n\nUn abrazo,\nLucía' },
      { id: 'm3', from: 'Clínica Ejemplo', mail: 'citas@clinica-ejemplo.es', subj: 'Recordatorio de cita: jueves a las 9:30', snip: 'Le recordamos su cita del jueves. Si no puede venir, avise.', time: '9 dic', star: true,
        body: 'Le recordamos su cita del jueves a las 9:30.\n\nSi no puede venir, avísenos antes del miércoles.' },
      { id: 'm4', from: 'Comunidad de vecinos', mail: 'vecinos@correo-ejemplo.com', subj: 'Reunión el martes a las 18:00', snip: 'Se convoca reunión en el portal para hablar de la limpieza.', time: '8 dic',
        body: 'Se convoca reunión en el portal el martes a las 18:00 para hablar de la limpieza de la escalera.' },
      { id: 'm5', from: 'Club de lectura', mail: 'club@correo-ejemplo.com', subj: 'Libro del mes: Historias de barrio', snip: 'Este mes leemos un libro muy bonito. ¿Te apuntas?', time: '5 dic',
        body: 'Este mes leemos «Historias de barrio».\n\n¿Te apuntas? Nos reunimos el último jueves de cada mes.' },
      { id: 'm6', from: 'Tienda Online', mail: 'ofertas@tienda-ejemplo.com', subj: 'Oferta de fin de semana: 20 % menos', snip: 'Solo hasta el domingo en toda la tienda.', time: '3 dic',
        body: 'Este fin de semana, un 20 % de descuento en toda la tienda.' }
    ],
    trash: [
      { id: 't1', from: 'Pedidos', mail: 'pedidos@tienda-ejemplo.com', subj: 'Pedido enviado', snip: 'Tu pedido ya va de camino.', time: '1 dic', body: 'Tu pedido ya va de camino.' },
      { id: 't2', from: 'Club de lectura', mail: 'club@correo-ejemplo.com', subj: 'Reunión de octubre', snip: 'La reunión es en la biblioteca.', time: '28 nov', body: 'La reunión es en la biblioteca, a las 19:00.' }
    ],
    spam: [ { id: 's1', from: 'Premios', mail: 'premios@ofertas-ejemplo.net', subj: '¡Has ganado un premio!', snip: 'Pulsa aquí para reclamarlo.', time: '2 dic', body: 'Pulsa aquí para reclamar tu premio.' } ],
    sent: [ { id: 'e1', from: 'Para: Lucía', mail: 'lucia@correo-ejemplo.com', subj: 'Gracias por las fotos', snip: 'Qué bonitas han salido.', time: '30 nov', body: 'Qué bonitas han salido. Gracias.' } ],
    folders: [['inbox', 'Recibidos', '📥'], ['starred', 'Destacados', '⭐'], ['sent', 'Enviados', '📤'], ['drafts', 'Borradores', '📝'], ['spam', 'Spam', '⚠️'], ['trash', 'Papelera', '🗑️']],
    tabsInit: [{ t: 'Noticias del barrio', k: 'news' }, { t: 'Horarios del mercado', k: 'horarios' }, { t: 'Pestaña nueva', k: 'new' }],
    hist: [
      { t: 'Buscar con Google', u: 'www.google.com', when: 'hace 10 min', age: 1 },
      { t: 'Horarios de la biblioteca', u: 'biblioteca-ejemplo.es', when: 'hace 20 min', age: 1 },
      { t: 'Receta de tortilla', u: 'cocina-ejemplo.es', when: 'hace 3 h', age: 2 },
      { t: 'Noticias del barrio', u: 'noticias-ejemplo.es', when: 'ayer', age: 3 }
    ],
    down: [ { n: 'Horario-enero.pdf', s: '1,2 MB' }, { n: 'Foto-excursion.jpg', s: '2,4 MB' } ]
  };

  /* ---------- estado de cada app (se reinicia con resetState) ---------- */
  var INIT = {
    st: function () {
      var inst = {}, upd = {};
      Object.keys(DATA.apps).forEach(function (k) { inst[k] = DATA.apps[k].inst; upd[k] = DATA.apps[k].upd; });
      return { inst: inst, upd: upd, scanned: false };
    },
    gm: function () {
      var star = {};
      DATA.mails.forEach(function (m) { star[m.id] = !!m.star; });
      return { star: star, moved: {}, emptied: false, menu: false, dlg: false, folder: 'inbox' };
    },
    cr: function () {
      return { tabs: DATA.tabsInit.map(function (t) { return { t: t.t, k: t.k }; }), cur: 0, menu: false, dlg: false, range: null, star: {}, hist: DATA.hist.slice() };
    }
  };
  function st(p, k) { if (!p.gx) p.gx = {}; if (!p.gx[k]) p.gx[k] = INIT[k](); return p.gx[k]; }

  /* ---------- utilidades ---------- */
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  var PAL = ['#7c4dff', '#0f9d58', '#db4437', '#b7791f', '#4285f4', '#ab47bc', '#00897b', '#e65100'];
  function col(s) { var h = 0; String(s).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 997; }); return PAL[h % PAL.length]; }
  function avatar(name) { var l = String(name).replace(/^Para: /, '').charAt(0); return '<span class="g-av" style="background:' + col(name) + '">' + esc(l) + '</span>'; }
  function star(on) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="' + (on ? '#fbbc04' : 'none') + '" stroke="' + (on ? '#fbbc04' : 'currentColor') + '" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/></svg>';
  }
  function findMail(id) {
    var all = DATA.mails.concat(DATA.trash, DATA.spam, DATA.sent);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  var I = {
    back: svgS('<path d="M19 12H5M11 6l-6 6 6 6"/>', 24),
    fwd: svgS('<path d="M5 12h14M13 6l6 6-6 6"/>', 22),
    chev: svgS('<path d="M9 6l6 6-6 6"/>', 20),
    menu: svgS('<path d="M4 7h16M4 12h16M4 17h16"/>', 24),
    dots: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
    home: svgS('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', 24),
    trash: svgS(IS.trash, 22),
    reply: svgS('<path d="M9 17l-5-5 5-5M4 12h10a6 6 0 016 6"/>', 20),
    send: svg(IC.send, 24),
    x: svgS(IS.x, 22),
    plus: svgS(IS.plus, 22),
    refresh: svgS('<path d="M20 12a8 8 0 11-2.3-5.7M20 4v5h-5"/>', 22),
    down: svgS('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', 22),
    pen: svgS('<path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3"/>', 20),
    grid: svgS('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>', 22),
    shield: svgS('<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>', 22),
    shieldBig: svgS('<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>', 52, 1.6)
  };

  /* ---------- Play Store ---------- */
  function stTop(title, back) {
    if (back) return '<div class="g-top"><span class="g-ico" data-back>' + I.back + '</span><span class="g-title">' + esc(title) + '</span></div>';
    return '<div class="g-top"><img class="g-logo" src="icons/iconos/google-play.png" alt=""><span class="g-title">Google Play</span><span class="g-ico">🔔</span>' + avatar('Lucía') + '</div>';
  }
  function stNav(v) {
    var tabs = [['apps', '⊞', 'Aplicaciones'], ['games', '🎮', 'Juegos'], ['search', '🔍', 'Buscar'], ['you', '👤', 'Tú']];
    return '<nav class="g-nav">' + tabs.map(function (t) {
      return '<div class="g-nv' + (t[0] === v ? ' on' : '') + '" data-tap="g.st.nav.' + t[0] + '"><i>' + t[1] + '</i><span>' + t[2] + '</span></div>';
    }).join('') + '</nav>';
  }
  function appRow(k, sub) {
    var a = DATA.apps[k];
    return '<div class="g-row" data-tap="g.st.open.' + k + '" data-q="' + esc(a.name + ' ' + a.dev + ' ' + a.kw) + '">' +
      '<span class="g-appic" style="background:' + a.bg + '">' + a.ic + '</span>' +
      '<div class="g-grow"><b>' + esc(a.name) + '</b><small>' + esc(sub || a.dev + ' · ★ ' + a.rate) + '</small></div>' + I.chev + '</div>';
  }
  function updRow(k) {
    var a = DATA.apps[k];
    return '<div class="g-row"><span class="g-appic" style="background:' + a.bg + '">' + a.ic + '</span>' +
      '<div class="g-grow"><b>' + esc(a.name) + '</b><small>' + esc(a.size) + '</small></div>' +
      '<span class="g-btn sm" data-tap="g.st.upd.' + k + '">Actualizar</span></div>';
  }
  function storeScene(p, cfg) {
    var s = st(p, 'st'), v = cfg.view || 'apps', h;
    if (v === 'apps' || v === 'games') {
      var games = v === 'games', list = DATA.order.filter(function (k) { return DATA.apps[k].game === games; });
      h = stTop() + '<div class="st-chips"><span>Más populares</span><span>Premium</span><span>Niños</span></div>' +
        '<div class="st-banner" data-tap="g.st.open.' + (games ? 'sudoku' : 'pasos') + '"><b>' + (games ? 'Sudoku Plus' : 'Mis Pasos') + '</b><span>' + (games ? 'Juega sin prisa, en el sofá' : 'Camina un poco cada día') + '</span></div>' +
        '<div class="st-h">Sugerencias para ti</div>' + list.map(function (k) { return appRow(k); }).join('') + stNav(v);
    } else if (v === 'search') {
      h = stTop() + '<div class="st-sbox">' + p.field('gq', { type: 'search', enter: 'search', ph: 'Buscar aplicaciones y juegos', ic: svgS(IS.search, 22), cap: false, cls: 'pill' }) + '</div>' +
        '<div class="st-h">Tendencias de búsqueda</div>' + DATA.order.map(function (k) { return appRow(k); }).join('') + stNav(v);
    } else if (v === 'you') {
      h = stTop() + '<div class="st-prof">' + avatar('Lucía').replace('g-av', 'g-av big') + '<div class="g-grow"><b>Lucía (ejemplo)</b><small>lucia.ejemplo@correo-ejemplo.com</small></div></div>' +
        '<div class="g-row" data-tap="g.st.open.manage"><span class="g-ico2">' + I.grid + '</span><div class="g-grow"><b>Gestionar apps y dispositivo</b></div>' + I.chev + '</div>' +
        '<div class="g-row" data-tap="g.st.open.protect"><span class="g-ico2">' + I.shield + '</span><div class="g-grow"><b>Google Play Protect</b></div>' + I.chev + '</div>' +
        '<div class="g-row" data-tap="g.st.noop"><span class="g-ico2">🔔</span><div class="g-grow"><b>Notificaciones y ofertas</b></div>' + I.chev + '</div>' +
        '<div class="g-row" data-tap="g.st.noop"><span class="g-ico2">💳</span><div class="g-grow"><b>Pagos y suscripciones</b></div>' + I.chev + '</div>' + stNav(v);
    } else if (v === 'app') {
      var a = DATA.apps[cfg.key], inst = s.inst[cfg.key];
      h = stTop(a.name, true) +
        '<div class="st-hero"><span class="g-appic big" style="background:' + a.bg + '">' + a.ic + '</span><b>' + esc(a.name) + '</b><small>' + esc(a.dev) + '</small><small>★ ' + a.rate + ' · ' + a.size + '</small></div>' +
        '<div class="st-acts">' + (inst
          ? '<span class="g-btn alt" data-tap="g.st.launch">Abrir</span><span class="g-btn gray" data-tap="g.st.inst.' + cfg.key + '">Desinstalar</span>'
          : '<span class="g-btn" data-tap="g.st.inst.' + cfg.key + '">Instalar</span>') + '</div>' +
        '<p class="st-desc">' + esc(a.desc) + '</p>';
    } else if (v === 'manage') {
      var ins = DATA.order.filter(function (k) { return s.inst[k]; }), pend = ins.filter(function (k) { return s.upd[k]; }).length;
      var body = cfg.tab === 'ges'
        ? ins.map(function (k) { return appRow(k, (s.upd[k] ? 'Actualización disponible · ' : 'Actualizada · ') + DATA.apps[k].size); }).join('')
        : '<div class="g-card" data-tap="g.st.open.updates"><b>Actualizaciones disponibles</b><small>' + (pend ? pend + ' actualizaciones pendientes' : 'Todo está al día') + '</small></div>' +
          '<div class="g-card"><b>Almacenamiento</b><small>32 GB de 64 GB en uso</small><div class="g-bar"><i></i></div></div>' +
          '<div class="g-card" data-tap="g.st.open.protect"><b>Google Play Protect</b><small>Protección activa</small></div>';
      h = stTop('Gestionar apps y dispositivo', true) +
        '<div class="g-seg"><span class="' + (cfg.tab === 'ges' ? '' : 'on') + '" data-tap="g.st.mtab.res">Resumen</span><span class="' + (cfg.tab === 'ges' ? 'on' : '') + '" data-tap="g.st.mtab.ges">Gestionar</span></div>' + body;
    } else if (v === 'updates') {
      var pendK = DATA.order.filter(function (k) { return s.inst[k] && s.upd[k]; });
      h = stTop('Actualizaciones disponibles', true) +
        (pendK.length ? '<div class="st-acts"><span class="g-btn" data-tap="g.st.updall">Actualizar todo</span></div>' + pendK.map(updRow).join('')
          : '<p class="st-note">Todas las apps están al día.</p>');
    } else if (v === 'protect') {
      h = stTop('Google Play Protect', true) + '<div class="st-shield">' + I.shieldBig + '</div>' +
        '<p class="st-txt">' + (s.scanned ? 'Análisis terminado ahora mismo.<br>No se han encontrado aplicaciones dañinas.' : 'No se han encontrado aplicaciones dañinas.') + '</p>' +
        '<p class="st-note">' + (s.scanned ? 'Puedes volver a analizar cuando quieras.' : 'Play Protect hizo un análisis ayer.') + '</p>' +
        '<div class="st-acts"><span class="g-btn" data-tap="g.st.scan">' + (s.scanned ? 'Analizar otra vez' : 'Analizar') + '</span></div>';
    }
    return '<div class="sc gx st">' + h + '</div>';
  }

  /* ---------- Gmail ---------- */
  function gmRows(s, folder) {
    var inbox = DATA.mails.filter(function (m) { return !s.moved[m.id]; });
    if (folder === 'inbox') return inbox;
    if (folder === 'starred') return inbox.filter(function (m) { return s.star[m.id]; });
    if (folder === 'sent') return DATA.sent;
    if (folder === 'spam') return DATA.spam;
    if (folder === 'trash') return s.emptied ? [] : DATA.trash.concat(DATA.mails.filter(function (m) { return s.moved[m.id]; }));
    return [];
  }
  function gmRow(m, s) {
    return '<div class="g-row gm-row' + (m.unread ? ' unread' : '') + '" data-tap="g.gm.open.' + m.id + '" data-q="' + esc(m.from + ' ' + m.subj + ' ' + m.snip) + '">' +
      avatar(m.from) +
      '<div class="g-grow"><div class="gm-r1"><b>' + esc(m.from) + '</b><small>' + esc(m.time) + '</small></div><div class="gm-subj">' + esc(m.subj) + '</div><small class="gm-snip">' + esc(m.snip) + '</small></div>' +
      '<span class="g-ico g-star" data-tap="g.gm.star.' + m.id + '">' + star(!!s.star[m.id]) + '</span></div>';
  }
  function gmDrawer(s, folder) {
    var n = { inbox: gmRows(s, 'inbox').length, trash: gmRows(s, 'trash').length };
    return '<div class="g-scrim" data-tap="g.gm.closemenu"></div><div class="gm-drawer"><div class="gm-dh">Gmail</div>' +
      DATA.folders.map(function (f) {
        return '<div class="gm-di' + (folder === f[0] ? ' on' : '') + '" data-tap="g.gm.fold.' + f[0] + '"><i>' + f[2] + '</i>' + f[1] + (n[f[0]] ? '<em>' + n[f[0]] + '</em>' : '') + '</div>';
      }).join('') + '</div>';
  }
  function gmDlg(count) {
    return '<div class="g-scrim" data-tap="g.gm.dlgno"></div><div class="g-dlg"><h4>¿Vaciar la papelera?</h4><p>' + count + ' conversaciones se eliminarán definitivamente</p>' +
      '<div class="g-dbtns"><span data-tap="g.gm.dlgno">Cancelar</span><span class="pri" data-tap="g.gm.dlgyes">Vaciar</span></div></div>';
  }
  function gmailScene(p, cfg) {
    var s = st(p, 'gm');
    if (cfg.view === 'msg') {
      var m = findMail(cfg.id) || DATA.mails[0];
      var paras = m.body.split(/\n\n+/).map(function (x) { return '<p>' + esc(x).replace(/\n/g, '<br>') + '</p>'; }).join('');
      return '<div class="sc gx gm-msg"><div class="g-top"><span class="g-ico" data-back>' + I.back + '</span><span class="sp"></span>' +
        '<span class="g-ico" data-tap="g.gm.del.' + m.id + '">' + I.trash + '</span>' +
        '<span class="g-ico" data-tap="g.gm.star.' + m.id + '">' + star(!!s.star[m.id]) + '</span></div>' +
        '<div class="gm-msub">' + esc(m.subj) + '</div>' +
        '<div class="gm-who">' + avatar(m.from) + '<div><b>' + esc(m.from) + '</b><small>' + esc(m.mail) + '</small></div><small>' + esc(m.time) + '</small></div>' +
        '<div class="gm-body">' + paras + '</div>' +
        '<div class="gm-acts"><span class="g-btn alt" data-tap="g.gm.reply.' + m.id + '">' + I.reply + ' Responder</span></div></div>';
    }
    var folder = cfg.folder || s.folder, rows = gmRows(s, folder);
    var label = (DATA.folders.filter(function (f) { return f[0] === folder; })[0] || ['', 'Recibidos'])[1];
    var h = '<div class="g-top gm-top"><span class="g-ico" data-tap="g.gm.menu">' + I.menu + '</span>' +
      p.field('gq', { type: 'search', enter: 'search', ph: 'Buscar en el correo', ic: svgS(IS.search, 20), cap: false, cls: 'pill' }) + avatar('Lucía') + '</div>';
    if (folder !== 'inbox') h += '<div class="gm-sec">' + label + '</div>';
    if (folder === 'trash' && rows.length) h += '<div class="gm-empty" data-tap="g.gm.ask">Vaciar papelera ahora</div>';
    h += rows.length ? rows.map(function (m) { return gmRow(m, s); }).join('') : '<p class="st-note">No hay conversaciones aquí.</p>';
    h += '<div class="g-fab" data-tap="g.gm.compose">' + I.pen + ' Redactar</div>';
    if (s.menu) h += gmDrawer(s, folder);
    if (s.dlg) h += gmDlg(rows.length);
    return '<div class="sc gx gm-list">' + h + '</div>';
  }
  /* Redactar (Android): mismos campos que el correo de siempre, con el aspecto de Gmail */
  function gmCompose(p, cfg) {
    return '<div class="sc gx gm-c"><div class="g-top"><span class="g-ico" data-back>' + I.x + '</span><span class="g-title">Redactar</span>' +
      '<span class="g-ico g-send" data-tap="g.mail.send">' + I.send + '</span></div>' +
      '<div class="gm-crow"><span>De</span><b class="gm-from">ana.ejemplo@correo-ejemplo.com</b></div>' +
      '<div class="gm-crow"><span>Para</span>' + p.field('to', { type: 'email', enter: 'next', next: 'subject', ph: '', cap: false, value: cfg.to || '' }) + '</div>' +
      '<div class="gm-crow"><span>Asunto</span>' + p.field('subject', { type: 'text', enter: 'next', next: 'body', ph: '', value: cfg.subj || '' }) + '</div>' +
      '<div class="gm-cbody">' + p.field('body', { type: 'text', area: true, enter: 'newline', ph: 'Escribe tu mensaje', value: cfg.body || '' }) + '</div></div>';
  }

  /* ---------- Chrome ---------- */
  var THUMB = { news: ['#3b4a2f', '🥕'], horarios: ['#1e3a5f', '🕒'], 'new': ['#303134', '+'] };
  function crBar(s, title, url) {
    return '<div class="g-top cr-bar"><span class="g-ico" data-back>' + I.back + '</span>' +
      (url ? '<span class="cr-url">🔒 ' + esc(url) + '</span>' : '<span class="g-title">' + esc(title) + '</span>') +
      '<span class="g-tabn" data-tap="g.cr.tabs">' + s.tabs.length + '</span><span class="g-ico" data-tap="g.cr.menu">' + I.dots + '</span></div>';
  }
  function crMenu(p, s) {
    var key = (p.sceneCfg && p.sceneCfg.view) || 'home', on = !!s.star[key];
    var items = [['g.cr.newtab', 'Nueva pestaña'], ['g.cr.hist', 'Historial'], ['g.cr.clear', 'Borrar datos de navegación'], ['g.cr.down', 'Descargas'], ['g.cr.noop', 'Marcadores'], ['g.cr.noop', 'Configuración']];
    return '<div class="g-scrim" data-tap="g.cr.menuoff"></div><div class="cr-menu">' +
      '<div class="cr-mico"><span class="dis">' + I.fwd + '</span><span class="' + (on ? 'on' : '') + '" data-tap="g.cr.star">' + star(on) + '</span>' +
      '<span data-tap="g.cr.down">' + I.down + '</span><span data-tap="g.cr.reload">' + I.refresh + '</span></div>' +
      items.map(function (it) { return '<div class="cr-mi" data-tap="' + it[0] + '">' + it[1] + '</div>'; }).join('') + '</div>';
  }
  function crDlg(s) {
    var opts = [['hour', 'Última hora'], ['day', 'Últimas 24 horas'], ['all', 'Desde siempre']];
    return '<div class="g-scrim" data-tap="g.cr.dlgno"></div><div class="g-dlg"><h4>Borrar datos de navegación</h4><p class="cr-tr">Intervalo de tiempo</p>' +
      opts.map(function (o) { return '<div class="cr-opt' + (s.range === o[0] ? ' on' : '') + '" data-tap="g.cr.range.' + o[0] + '">' + o[1] + '</div>'; }).join('') +
      '<div class="g-dbtns"><span data-tap="g.cr.dlgno">Cancelar</span><span class="pri" data-tap="g.cr.dlgyes">Eliminar datos</span></div></div>';
  }
  function crOverlays(p, s) { return (s.menu ? crMenu(p, s) : '') + (s.dlg ? crDlg(s) : ''); }
  /* nueva pestaña (pantalla de inicio de Chrome) */
  function crHome(p) {
    var s = st(p, 'cr');
    var short = [['📰', 'Noticias', 'g.cr.open.news'], ['📚', 'Biblioteca', 'g.cr.noop'], ['🍳', 'Recetas', 'g.cr.noop'], ['🛒', 'Tienda', 'g.cr.noop']];
    return '<div class="sc gx cr">' +
      '<div class="g-top"><span class="g-ico" data-tap="g.cr.home">' + I.home + '</span><span class="sp"></span>' +
      '<span class="g-tabn" data-tap="g.cr.tabs">' + s.tabs.length + '</span><span class="g-ico" data-tap="g.cr.menu">' + I.dots + '</span></div>' +
      '<div class="cr-logo">Google</div>' +
      '<div class="cr-sbox">' + p.field('q', { type: 'search', enter: 'search', ph: 'Buscar en Google', ic: svgS(IS.search, 22), cap: false, cls: 'pill' }) + '</div>' +
      '<div class="cr-chips"><span>Modo IA</span><span>Incógnito</span></div>' +
      '<div class="cr-short">' + short.map(function (x) { return '<div data-tap="' + x[2] + '"><i>' + x[0] + '</i>' + x[1] + '</div>'; }).join('') + '</div>' +
      '<div class="cr-card" data-tap="g.cr.open.news"><b>Noticias del barrio</b><p>El mercado del barrio abrirá también los sábados.</p><small>noticias-ejemplo.es · hoy</small></div>' +
      crOverlays(p, s) + '</div>';
  }
  function crPageBody(v) {
    if (v === 'horarios') {
      return '<div class="cr-art"><h3>Horarios del mercado</h3><small>mercado-ejemplo.es</small>' +
        '<div class="cr-li"><b>De lunes a viernes</b><span>8:00 a 14:00</span></div>' +
        '<div class="cr-li"><b>Sábados</b><span>8:00 a 15:00</span></div>' +
        '<div class="cr-li"><b>Domingos</b><span>Cerrado</span></div></div>';
    }
    return '<div class="cr-art"><div class="cr-img">🥕🍅</div><h3>El mercado del barrio abre los sábados</h3><small>noticias-ejemplo.es · hoy</small>' +
      '<p>Desde el próximo mes, el mercado municipal abrirá también los sábados por la mañana, para que más vecinos puedan comprar.</p>' +
      '<p>Los puestos de verdura, pan y pescado tendrán sitio en la plaza grande.</p>' +
      '<span class="g-link" data-tap="g.cr.open.horarios">Ver los horarios del mercado ›</span></div>';
  }
  function chromeScene(p, cfg) {
    var s = st(p, 'cr'), v = cfg.view || 'news', h;
    if (v === 'tabs') {
      h = '<div class="g-top cr-bar"><span class="g-ico" data-back>' + I.back + '</span><span class="g-title">Pestañas</span><span class="g-ico" data-tap="g.cr.menu">' + I.dots + '</span></div>' +
        '<div class="cr-grid">' + s.tabs.map(function (t, i) {
          var th = THUMB[t.k] || THUMB.new;
          return '<div class="cr-tile" data-tap="g.cr.tab.' + i + '"><div class="cr-thumb" style="background:' + th[0] + '">' + th[1] + '</div><div class="cr-tt">' + esc(t.t) + '</div><span class="cr-x" data-tap="g.cr.close.' + i + '">' + I.x + '</span></div>';
        }).join('') + '</div>' +
        '<div class="g-fab" data-tap="g.cr.newtab">' + I.plus + ' Nueva pestaña</div>';
      if (!s.tabs.length) h = h.replace('<div class="cr-grid">', '<div class="cr-grid"><p class="st-note">No tienes pestañas abiertas.</p>');
    } else if (v === 'hist') {
      h = crBar(s, 'Historial') + '<div class="cr-hd">Hoy</div>' +
        (s.hist.length ? s.hist.map(function (x) { return '<div class="cr-li"><div class="g-grow"><b>' + esc(x.t) + '</b><small>' + esc(x.u) + '</small></div><span>' + esc(x.when) + '</span></div>'; }).join('')
          : '<p class="st-note">No hay nada en el historial.</p>') +
        '<div class="g-link cr-clr" data-tap="g.cr.clear">Eliminar datos de navegación…</div>';
    } else if (v === 'down') {
      h = crBar(s, 'Descargas') + '<div class="cr-hd">Hoy</div>' + DATA.down.map(function (x) {
        return '<div class="cr-li"><div class="g-grow"><b>' + esc(x.n) + '</b><small>' + esc(x.s) + '</small></div></div>';
      }).join('');
    } else {
      var url = v === 'horarios' ? 'mercado-ejemplo.es' : 'noticias-ejemplo.es';
      h = crBar(s, '', url) + crPageBody(v);
    }
    return '<div class="sc gx cr-page">' + h + crOverlays(p, s) + '</div>';
  }

  /* ---------- pantallas: las de siempre en Android pasan a ser de Chrome/Gmail ---------- */
  var baseBrowser = SCENES.browser, baseMail = SCENES.mail;
  SCENES.browser = function (p, cfg) { return p.ios ? baseBrowser(p, cfg) : crHome(p, cfg); };
  SCENES.mail = function (p, cfg) { return p.ios ? baseMail(p, cfg) : gmCompose(p, cfg); };
  SCENES.store = storeScene;
  SCENES.gmail = gmailScene;
  SCENES.chrome = chromeScene;

  /* ---------- acciones: cada toque cambia el estado y emite un evento ---------- */
  function rerender(p) { p.renderScene(p.scene, p.sceneCfg); }

  function stAct(p, act, arg) {
    var s = st(p, 'st');
    if (act === 'nav') { p.renderScene('store', { view: arg }); return p.emit('stNav', { view: arg }); }
    if (act === 'open') {
      var cfg = arg === 'updates' ? { view: 'updates' } : arg === 'manage' ? { view: 'manage', tab: 'res' } : arg === 'protect' ? { view: 'protect' } : { view: 'app', key: arg };
      p.openIn('store', cfg);
      return p.emit('stOpen', { to: cfg.view, key: cfg.key || '' });
    }
    if (act === 'mtab') { p.renderScene('store', { view: 'manage', tab: arg }); return p.emit('stTab', { tab: arg }); }
    if (act === 'inst') {
      s.inst[arg] = !s.inst[arg]; rerender(p);
      p.toast(s.inst[arg] ? 'Instalando… ¡Lista!' : 'App desinstalada.');
      return p.emit(s.inst[arg] ? 'stInstall' : 'stUninstall', { key: arg });
    }
    if (act === 'launch') return p.toast('Aquí se abriría la app de práctica.');
    if (act === 'upd') { s.upd[arg] = false; rerender(p); return p.emit('stUpdate', { key: arg }); }
    if (act === 'updall') { DATA.order.forEach(function (k) { s.upd[k] = false; }); rerender(p); return p.emit('stUpdateAll', {}); }
    if (act === 'scan') { s.scanned = true; rerender(p); return p.emit('stScan', {}); }
    if (act === 'noop') return p.toast('Esta opción no hace falta hoy.');
  }

  function gmAct(p, act, arg) {
    var s = st(p, 'gm');
    if (act === 'menu') { s.menu = true; rerender(p); return p.emit('gmMenu', {}); }
    if (act === 'closemenu') { s.menu = false; return rerender(p); }
    if (act === 'fold') { s.menu = false; s.folder = arg; p.renderScene('gmail', { view: 'list', folder: arg }); return p.emit('gmFolder', { folder: arg }); }
    if (act === 'open') { p.openIn('gmail', { view: 'msg', id: arg }); return p.emit('gmOpen', { id: arg }); }
    if (act === 'star') { s.star[arg] = !s.star[arg]; rerender(p); return p.emit('gmStar', { id: arg, on: !!s.star[arg] }); }
    if (act === 'del') { s.moved[arg] = true; p.toast('Correo movido a la papelera.'); p.emit('gmTrash', { id: arg }); return p.back(); }
    if (act === 'ask') { s.dlg = true; rerender(p); return p.emit('gmAsk', {}); }
    if (act === 'dlgno') { s.dlg = false; return rerender(p); }
    if (act === 'dlgyes') { s.emptied = true; s.dlg = false; rerender(p); p.toast('La papelera está vacía.'); return p.emit('gmTrashEmpty', {}); }
    if (act === 'reply') { var m = findMail(arg); p.openIn('mail', { to: m.mail, subj: 'Re: ' + m.subj }); return p.emit('gmReply', { id: arg }); }
    if (act === 'compose') { p.openIn('mail', {}); return p.emit('gmCompose', {}); }
  }

  function mailAct(p, act) {
    if (act !== 'send') return;
    var to = p.getValue('to').trim(), subj = p.getValue('subject'), body = p.getValue('body');
    if (!to) { p.toast('Escribe a quién va el correo.'); return; }
    p.hideKb();
    p.emit('mailSend', { to: to, subject: subj, body: body });
    p.toast('Correo enviado.');
    p.back();
  }

  function crAct(p, act, arg) {
    var s = st(p, 'cr');
    if (act === 'home') return p.renderScene('browser', {});
    if (act === 'menu') { s.menu = true; rerender(p); return p.emit('crMenu', {}); }
    if (act === 'menuoff') { s.menu = false; return rerender(p); }
    if (act === 'tabs') { s.menu = false; p.openIn('chrome', { view: 'tabs' }); return p.emit('crTabs', {}); }
    if (act === 'tab') {
      var i = +arg, t = s.tabs[i];
      s.cur = i;
      if (t.k === 'new') p.renderScene('browser', {}); else p.renderScene('chrome', { view: t.k });
      return p.emit('crTab', { i: i });
    }
    if (act === 'close') {
      var j = +arg;
      s.tabs.splice(j, 1);
      p.renderScene('chrome', { view: 'tabs' });
      return p.emit('crClose', { i: j });
    }
    if (act === 'newtab') {
      s.menu = false; s.tabs.push({ t: 'Pestaña nueva', k: 'new' }); s.cur = s.tabs.length - 1;
      p.renderScene('browser', {});
      return p.emit('crNewTab', {});
    }
    if (act === 'open') { s.menu = false; p.openIn('chrome', { view: arg }); return p.emit('crOpen', { k: arg }); }
    if (act === 'star') {
      var k = (p.sceneCfg && p.sceneCfg.view) || 'home';
      s.star[k] = !s.star[k]; s.menu = false; rerender(p);
      p.toast(s.star[k] ? 'Marcador guardado' : 'Marcador quitado');
      return p.emit('crStar', { on: !!s.star[k], page: k });
    }
    if (act === 'down') { s.menu = false; p.openIn('chrome', { view: 'down' }); return p.emit('crDown', {}); }
    if (act === 'hist') { s.menu = false; p.openIn('chrome', { view: 'hist' }); return p.emit('crHist', {}); }
    if (act === 'clear') { s.menu = false; s.dlg = true; rerender(p); return p.emit('crClearOpen', {}); }
    if (act === 'range') { s.range = arg; rerender(p); return p.emit('crRange', { range: arg }); }
    if (act === 'dlgno') { s.dlg = false; return rerender(p); }
    if (act === 'dlgyes') {
      if (!s.range) { p.toast('Primero elige el intervalo de tiempo.'); return; }
      var lvl = { hour: 1, day: 2, all: 3 }[s.range], r = s.range;
      s.hist = s.hist.filter(function (x) { return x.age > lvl; });
      s.dlg = false; rerender(p);
      p.toast('Datos de navegación borrados.');
      return p.emit('crClear', { range: r });
    }
    if (act === 'reload') { s.menu = false; rerender(p); p.toast('Recargando la página…'); return p.emit('crReload', {}); }
    if (act === 'noop') return p.toast('Esta opción no hace falta hoy.');
  }

  /* id = "g.<app>.<acción>[.<dato>]" */
  G.act = function (p, id) {
    var a = id.split('.'), app = a[1], act = a[2], arg = a[3];
    if (app === 'st') return stAct(p, act, arg);
    if (app === 'gm') return gmAct(p, act, arg);
    if (app === 'cr') return crAct(p, act, arg);
    if (app === 'mail') return mailAct(p, act);
  };
  /* búsquedas: al escribir en «gq», se ocultan las filas que no coinciden */
  G.input = function (p, ev) {
    if (ev.id !== 'gq') return;
    var q = norm(ev.value);
    p.root.querySelectorAll('.p-app [data-q]').forEach(function (r) { r.hidden = !!q && norm(r.getAttribute('data-q')).indexOf(q) < 0; });
  };
  /* se llama al crear cada móvil (apps.js) */
  G.attach = function (p) {
    p.on(function (ev, ph) {
      if (ev.type === 'tap' && ev.id && ev.id.indexOf('g.') === 0) G.act(ph, ev.id);
      else if (ev.type === 'input') G.input(ph, ev);
    });
  };
  G.st = st;
})();
