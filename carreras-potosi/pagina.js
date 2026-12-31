/* Landing de CARRERAS · CCA Potosí. GENERADO por armar_pagina.py desde la de Sucre: no editar a mano. */
(function () {
  'use strict';
  const $ = function (s) { return document.querySelector(s); }, todos = function (s) { return Array.from(document.querySelectorAll(s)); };
  const esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  const Q = new URLSearchParams(location.search), COD0 = (Q.get('a') || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 8);
  const URL_CRM = 'https://script.google.com/macros/s/AKfycbzvVTtbBcZL9ROmPY4CnPz6J_wIm0cJZbmjr9wdtDhyfYz5Z_FbF3kUq01XORqfQORUJQ/exec';
  const X = { administracion: '-53%', contaduria: '-60%', diseno: '-61%', informatica: '-56%', secretariado: '-58%' };   // centra la cara
  let COD = COD0;   // solo valen los códigos de Potosí y el del Gerente; con otro código la página atiende como general
  const porId = function (id) { return CARRERAS.find(function (c) { return c.id === id; }); };
  let actual = null, contacto = { numero: EQUIPO[0].cel, nombre: '' };

  /* ---- carreras ---- */
  $('#cursos').innerHTML = CARRERAS.map(function (c, i) {
    return '<button type="button" class="vano tarjeta-curso" data-id="' + c.id + '" aria-pressed="false" style="--i:' + i + '"><span class="hueco"><img src="img/' + c.id + '.webp" alt="" style="--x:' + X[c.id] + '"></span><h3>' + c.nombre + '</h3></button>';
  }).join('');

  function elegir(id, bajar) {
    const c = porId(id); if (!c) return;
    actual = c; window.CARRERA_ELEGIDA = c.nombre; if (window.SofiaCCA) window.SofiaCCA.elegida(c.nombre);   // Sofía inscribe en la carrera elegida
    todos('.vano').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id); });
    const h = $('#fNombre'); h.className = '';
    h.innerHTML = '<span>' + c.l1 + '</span>' + (h.className ? '' : ' ') + '<span class="b">' + c.l2 + '</span>';
    $('#fFrase').textContent = c.frase; $('#fSobre').textContent = c.sobre;
    $('#fFoto').src = 'img/' + c.id + '.webp'; $('#fFoto').alt = c.alt;
    $('#ePlan').src = 'img/plan-' + c.id + '.webp'; $('#ePlan').alt = 'Estudiante de ' + c.nombre + ' trabajando en su escritorio';
    $('#eConvenio').hidden = c.id === 'diseno';   // los convenios del Word no incluyen Diseño Gráfico
    $('#gradas').innerHTML = RUTA.map(function (r, i) {
      return '<li class="grada"><img src="img/anio' + (i + 1) + '-' + c.id + '.webp" alt="" loading="lazy" width="680" height="897"><span class="anio">' + r.anio + '</span><h3>' + r.cargo + '</h3><p class="area">' + c.cargos[i] + '</p><ul class="pts">' + r.puntos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></li>';
    }).join('');
    $('#mFoto').src = 'img/foto-' + c.id + '.webp'; $('#mFoto').alt = c.alt;
    $('#mTitulo').textContent = 'Materias de ' + c.nombre;
    const f = INFO[c.id], par = function (x) { return '<p>' + x + '</p>'; }, ic = function (n) { return '<span class="ico" style="--n:' + ICONO[n] + '" aria-hidden="true"></span>'; };
    $('#cTitulo').textContent = 'Conoce la carrera de ' + c.nombre;
    $('#cIntro').innerHTML = f.i.slice(0, 2).map(par).join('') + '<details><summary>Seguir leyendo</summary>' + f.i.slice(2).map(par).join('') + '</details>';
    $('#cObj').innerHTML = f.o.map(par).join('');
    $('#cPub').innerHTML = f.p.map(function (x) { return '<li>' + x + '</li>'; }).join('');
    $('#pGancho').textContent = f.g; $('#pTexto').textContent = f.pp;
    $('#pHab').innerHTML = f.h.map(function (x) { return '<li>' + ic(x[0]) + '<div><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div></li>'; }).join('');
    $('#vLista').innerHTML = VALOR.map(function (v) { return '<li><span class="med" style="--n:' + v[0] + '" aria-hidden="true"></span><h3>' + v[1] + '</h3><p>' + v[2] + '</p></li>'; }).join('');
    const x = MAS[c.id], li = function (y) { return '<li>' + y + '</li>'; }, motivos = ['Si buscas empleo', 'Si quieres emprender', 'Si ya trabajas'];
    $('#tLista').innerHTML = x.t.map(li).join('');
    $('#tMotivo').innerHTML = x.m.map(function (y, i) { return '<div><dt>' + motivos[i] + '</dt><dd>' + y + '</dd></div>'; }).join('');
    $('#pLista').innerHTML = PILARES.map(function (y) { return '<li><span class="ico" style="--n:' + y[0] + '" aria-hidden="true"></span><h3>' + y[1] + '</h3><p>' + y[2] + '</p></li>'; }).join('');
    $('#mExtra').innerHTML = c.extra.map(function (x) { return '<li>' + x + '</li>'; }).join('');
    anio(0);
    if (bajar) {
      try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) {}
      if (window.SofiaCCA) window.SofiaCCA.visto(c.nombre);
      $('#carrera').scrollIntoView();
    }
  }
  $('#pest').innerHTML = RUTA.map(function (r, i) { return '<button type="button" role="tab" id="pest' + i + '" aria-controls="materias" data-a="' + i + '">' + r.anio + '</button>'; }).join('');
  function anio(i) {
    todos('#pest button').forEach(function (b, k) { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    $('#materias').setAttribute('aria-labelledby', 'pest' + i);
    const l = actual.malla[i], sem = !!actual.semestres;   // Informática Industrial va por semestres
    $('#materias').classList.toggle('por-sem', sem);
    $('#materias').innerHTML = l.map(function (m, k) { return '<li' + (sem && k % 6 === 0 ? ' data-sem="' + (i * 2 + k / 6 + 1) + '.º semestre"' : '') + '>' + m + '</li>'; }).join('');
  }
  $('#pest').addEventListener('click', function (e) { const b = e.target.closest('button'); if (b) anio(+b.dataset.a); });
  $('#pest').addEventListener('keydown', function (e) {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    const n = (+document.activeElement.dataset.a + d + 3) % 3; anio(n); $('#pest' + n).focus();
  });
  $('#cursos').addEventListener('click', function (e) { const b = e.target.closest('.vano'); if (b) elegir(b.dataset.id, true); });
  $('#fSofia').addEventListener('click', function () { if (window.SofiaCCA) window.SofiaCCA.presentar(actual.nombre); else abrirWhatsApp(); });

  $('#fTurnos').innerHTML = TURNOS.map(function (t) { return '<li><b>' + t[0] + '</b><span class="cifra">' + t[1] + '</span></li>'; }).join('');

  /* ---- test ---- */
  let resp = [];
  function pintarTest() {
    const caja = $('#cajaTest');
    if (resp.length < TEST.length) {
      const t = TEST[resp.length];
      caja.innerHTML = '<p class="cuenta">Pregunta ' + (resp.length + 1) + ' de ' + TEST.length + '</p><h3>' + t.q + '</h3>' + t.o.map(function (o) { return '<button type="button" class="op" data-v="' + o[1] + '">' + o[0] + '</button>'; }).join('');
      return;
    }
    const n = {}; let g = resp[0]; resp.forEach(function (r) { n[r] = (n[r] || 0) + 1; }); resp.forEach(function (r) { if (n[r] > n[g]) g = r; });
    const c = porId(g);
    caja.innerHTML = '<div class="res"><div class="hueco"><img src="img/' + c.id + '.webp" alt="" style="--x:' + X[c.id] + '"></div><div><p style="margin:0">Se parece a ti:</p><h3>' + c.nombre + '</h3><p>' + c.test + '</p><div class="acc"><button type="button" class="btn btn-sol" id="tVer">Ver la carrera</button><button type="button" class="btn btn-borde" id="tOtra">Repetir el test</button></div></div></div>';
    $('#tVer').onclick = function () { elegir(g, true); }; $('#tOtra').onclick = function () { resp = []; pintarTest(); };
  }
  $('#cajaTest').addEventListener('click', function (e) {
    const b = e.target.closest('.op'); if (!b) return;
    resp.push(b.dataset.v); pintarTest();
    const sig = $('#cajaTest button'); if (sig) sig.focus({ preventScroll: true });
  });

  $('#bLista').innerHTML = BECAS.map(function (b) { return '<div><dt>' + b[0] + '</dt>' + b[1].map(function (x) { return '<dd>' + x + '</dd>'; }).join('') + '</div>'; }).join('');

  /* ---- inversión: viene de INVERSION POTOSI del CRM; lo que falte sale del respaldo (igual que Sucre) ---- */
  function pintarPrecio(o) {
    const f = {}; Object.keys(INVERSION).forEach(function (k) { f[k] = o[k] || INVERSION[k]; });
    const num = function (x) { return String(x || '').replace(/[^\d.]/g, ''); }, men = num(f.mensual), reg = num(f.regMensual), ins = num(f.inscripcion), cuo = num(f.cuotas), con = num(f.contado), regCon = num(f.regContado);
    $('#precio').innerHTML = '<p class="grande cifra">Bs ' + men + '<small> al mes</small></p>' + (reg && reg !== men ? '<p class="reg">Precio regular: <s>Bs ' + reg + ' al mes</s></p>' : '') +
      '<ul><li><b>Inscripción gratis</b>' + (ins ? ' con la promoción (regular <s>Bs ' + ins + '</s>)' : '') + '</li>' + (cuo ? '<li><b>' + cuo + ' cuotas</b> para toda la carrera</li>' : '') + (con ? '<li><b>Bs ' + con + '</b> si pagas al contado' + (Number(regCon) > Number(con) ? ' (regular <s>Bs ' + regCon + '</s>)' : '') + '</li>' : '') + '<li>El mismo precio para las cinco carreras</li></ul>' +
      '<p class="nota">El precio promocional se mantiene por 2 días desde tu consulta.</p>';
    const texto = 'Inscripción GRATIS 🎁 · Bs ' + men + '/mes' + (cuo ? ' (' + cuo + ' cuotas)' : '') + (con ? ' · Bs ' + con + ' al contado' : '') + (reg ? ' — precio promocional por 2 días desde tu consulta (precio regular: ' + (ins ? 'Inscripción Bs ' + ins + ' · ' : '') + 'Bs ' + reg + '/mes' + (Number(regCon) > Number(con) ? ' · Bs ' + regCon + ' al contado' : '') + ')' : '');
    CURSOS.forEach(function (c) { c.precio = texto; });
  }
  pintarPrecio(INVERSION);
  function ponerAsesor(numero, nombre) {
    contacto = { numero: numero, nombre: nombre };
    if (nombre) { $('#asesor').innerHTML = ' Te atiende ' + esc(nombre) + ': <span class="cifra">' + esc(numero) + '</span>.'; $('#asesor').hidden = false; }
    pintarEquipo();
  }
  function pintarEquipo() {   // con el enlace de un asesor solo se ve su número; sin él, los del equipo
    const l = contacto.nombre ? [{ n: contacto.nombre, cel: contacto.numero }] : EQUIPO.filter(function (x) { return x.lista; });
    $('#eqTitulo').textContent = contacto.nombre ? 'Tu contacto' : 'Escríbenos por WhatsApp';
    $('#equipo').innerHTML = l.map(function (x) { return '<li><button type="button" data-cel="' + esc(x.cel) + '" data-n="' + esc(x.n.split(' ')[0]) + '"><span>' + esc(x.n) + '</span><b class="cifra">' + esc(x.cel) + '</b></button></li>'; }).join('');
  }
  pintarEquipo();
  $('#equipo').addEventListener('click', function (e) { const b = e.target.closest('button'); if (b) abrirWhatsApp('', { numero: b.dataset.cel, nombre: b.dataset.n }); });
  // asesor del enlace (?a=CODIGO): primero el de la lista de Sofía; si el CRM tiene un número propio, manda el del CRM
  window.addEventListener('load', function () { const c = window.SofiaCCA && window.SofiaCCA.contacto; if (c && c.numero && !contacto.nombre) ponerAsesor(c.numero, c.nombre); });
  // sin cookies: con varias cuentas de Google abiertas, el CRM no respondía
  fetch(URL_CRM + '?accion=catalogo&sede=POTOSI' + (COD0 ? '&a=' + COD0 : '') + '&callback=c', { credentials: 'omit' }).then(function (x) { return x.text(); }).then(function (t) {
    const r = JSON.parse(t.slice(t.indexOf('(') + 1, t.lastIndexOf(')')));
    if (!r || !r.ok) return;
    const f = (r.inversion || []).filter(function (x) { return /carrera/i.test(x.tipo) && x.mensual; });
    if (f.length) pintarPrecio(f[0]);
    if (r.sede !== 'POTOSI') return COD = '';   // enlace de un asesor de otra sede
    if (COD && r.contacto && r.contacto.propio && /^[67]\d{7}$/.test(String(r.contacto.numero))) {
      ponerAsesor(String(r.contacto.numero), String(r.asesor || '').split(' ')[0]);
    }
  }).catch(function () { /* quedan los precios de INVERSION */ });

  /* ---- WhatsApp y formulario (llega a LEADS del CRM con el asesor del enlace) ---- */
  function abrirWhatsApp(nombre, otro) {
    const contacto = otro || contactoActual();
    // Quien llega desde el bot (?o=bot) ya leyó la información: vuelve pidiendo un asesor, no la explicación otra vez
    const t = 'Hola' + (contacto.nombre ? ' ' + contacto.nombre : '') + ', ' + (nombre ? 'soy ' + nombre + '. ' : '') + (Q.get('o') === 'bot' ? 'ya revisé la página de la carrera de ' + actual.nombre + '. Quiero hablar con un asesor.' : 'me interesa la carrera de ' + actual.nombre + ' en Potosí. ¿Me das más información?');
    const u = 'https://wa.me/591' + contacto.numero + '?text=' + encodeURIComponent(t);
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) location.href = u; else window.open(u, '_blank', 'noopener');   // dentro de WhatsApp no se abren ventanas nuevas
  }
  function contactoActual() { return contacto; }
  let vuelve = null;
  function abrirModal(bth) {
    vuelve = document.activeElement;
    $('#contenidoModal').innerHTML = '<h2 id="tModal">Inscríbete a tu carrera</h2><p class="sub">Déjanos tus datos y tu asesora te escribe por WhatsApp.</p><form id="fLead" novalidate>' +
      '<label for="mNombre">Nombre y apellidos</label><input id="mNombre" autocomplete="name" maxlength="80">' +
      '<label for="mCelular">Celular con WhatsApp</label><input id="mCelular" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="Ej. 71234567">' +
      '<label for="mCurso">Carrera</label><select id="mCurso">' + CARRERAS.map(function (c) { return '<option' + (c === actual ? ' selected' : '') + '>' + c.nombre + '</option>'; }).join('') + '</select>' +
      '<label for="mTurno">Turno que prefieres</label><select id="mTurno">' + TURNOS.map(function (t) { return '<option value="' + t[0] + '">' + t[0] + ', de ' + t[1] + '</option>'; }).join('') + '<option selected>Todavía no sé</option></select>' +
      '<label class="check"><input type="checkbox" id="mBth"' + (bth ? ' checked' : '') + '><span>Soy bachiller BTH y quiero entrar a 2.º año</span></label>' +
      '<p class="error" id="avisoModal" role="alert" hidden></p><button class="btn btn-sol" id="btnEnviarModal">Enviar mis datos</button><p class="priv">Solo usamos tus datos para atender tu consulta.</p></form>';
    $('#fLead').addEventListener('submit', enviar);
    $('#fondoModal').classList.add('abierto'); document.documentElement.style.overflow = 'hidden'; $('#mNombre').focus();
  }
  function cerrarModal() { $('#fondoModal').classList.remove('abierto'); document.documentElement.style.overflow = ''; if (vuelve) vuelve.focus({ preventScroll: true }); }
  function enviar(e) {
    e.preventDefault();
    const nombre = $('#mNombre').value.trim(), cel = $('#mCelular').value.replace(/\D/g, '').replace(/^591(?=\d{8}$)/, ''), av = $('#avisoModal');
    const falla = function (t, id) { av.textContent = t; av.hidden = false; $(id).focus(); };
    if (nombre.length < 3) return falla('Escribe tu nombre y apellidos.', '#mNombre');
    if (!/^[67]\d{7}$/.test(cel)) return falla('Escribe un celular de 8 dígitos que empiece con 6 o 7.', '#mCelular');
    const c = CARRERAS.find(function (x) { return x.nombre === $('#mCurso').value; }), bth = $('#mBth').checked;
    if (c !== actual) elegir(c.id);
    const datos = { nombreCompleto: nombre, celular: cel, correo: '', curso: c.crm || c.nombre, comentario: 'Landing Carreras 2027 Potosí · Turno: ' + $('#mTurno').value + (bth ? ' · Es BTH: quiere entrar a 2.º año' : ''), asesor: '', a: COD, sede: 'potosi' };
    if (navigator.onLine === false) return falla('No tienes internet. Conéctate e inténtalo otra vez, o escríbenos por WhatsApp.', '#btnEnviarModal');
    // El CRM tarda varios segundos en guardar: se confirma al instante y el envío sigue por detrás
    const ins = '../i/?n=' + encodeURIComponent(c.crm || c.nombre) + '&s=p' + (COD ? '&a=' + COD : '') + '&o=landing';
    $('#contenidoModal').innerHTML = '<h2 id="tModal">Gracias, ' + esc(nombre.split(' ')[0]) + '</h2><p class="sub">' + (contacto.nombre ? esc(contacto.nombre) : 'Tu asesora') + ' te escribe por WhatsApp sobre ' + c.nombre + '. Si quieres ganar tiempo, completa tu inscripción ahora.</p>' +
      '<p class="error" id="avisoEnvio" role="alert" hidden></p><button class="btn btn-sol" id="okIns">Completar mi inscripción</button><button class="btn btn-wa" id="okWa">Escribir por WhatsApp</button>';
    $('#okWa').onclick = function () { abrirWhatsApp(nombre); };
    $('#okIns').onclick = abrirInscripcion;
    $('#okIns').focus();
    $('#marcoIns').src = ins;   // se va cargando mientras el cliente lee
    mandarLead(datos, 0);
  }
  /* Reintenta 2 veces; el CRM no duplica un celular recién registrado */
  function mandarLead(datos, intento) {
    (EN_PRUEBA ? Promise.resolve(console.log('PRUEBA lead', JSON.stringify(datos))) : fetch(URL_BACKEND_LEADS + '?accion=registrarLead&datos=' + encodeURIComponent(JSON.stringify(datos)), { mode: 'no-cors', credentials: 'omit', keepalive: true })).catch(function () {
      if (intento < 2) return setTimeout(function () { mandarLead(datos, intento + 1); }, 3000 * (intento + 1));
      const av = $('#avisoEnvio'); if (av) { av.textContent = 'Tu internet falló y tus datos no llegaron. Escríbenos por WhatsApp para atenderte.'; av.hidden = false; }
      window.addEventListener('online', function () { mandarLead(datos, 0); }, { once: true });
    });
  }
  function abrirInscripcion() { cerrarModal(); $('#inscripcion').hidden = $('#inscripcion').inert = false; document.documentElement.style.overflow = 'hidden'; $('#cerrarIns').focus(); }
  function cerrarInscripcion() { $('#inscripcion').hidden = $('#inscripcion').inert = true; document.documentElement.style.overflow = ''; }
  $('#cerrarIns').onclick = cerrarInscripcion;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#inscripcion').hidden) cerrarInscripcion(); });
  document.addEventListener('click', function (e) {
    const i = e.target.closest('[data-inscribir]'); if (i) abrirModal(i.hasAttribute('data-bth'));
    if (e.target.closest('[data-wa]')) abrirWhatsApp();
  });
  $('#cerrarModal').onclick = cerrarModal;
  $('#fondoModal').addEventListener('mousedown', function (e) { if (e.target === this) cerrarModal(); });
  document.addEventListener('keydown', function (e) {
    if (!$('#fondoModal').classList.contains('abierto')) return;
    if (e.key === 'Escape') cerrarModal();
    if (e.key === 'Tab') {
      const f = todos('.modal button,.modal input,.modal select,.modal a'), p = f[0], u = f[f.length - 1];
      if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus(); }
      else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
    }
  });

  const inicial = porId((location.hash || '').slice(1)) || porId(Q.get('c') || '');
  elegir(inicial ? inicial.id : 'administracion', !!inicial); if (!inicial) window.CARRERA_ELEGIDA = ''; pintarTest();
})();
