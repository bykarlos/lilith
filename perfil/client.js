/* Lilith Community: Eclipse y castellano rioplatense. Escrito a mano en el formato que carga el harness. */
window.__ModuleLoader__.load({ id: '@workhub/lilith', factory: (require) => {
  const module = { exports: {} }
  const React = require('react')
  const h = React.createElement
  const VIOLETA = '#6D04FE'
  const VERDE = '#00e070' // verde «matrix» para el modo pentesting
  const MARCA = 'M0 6Q0 0 6 0L102 0Q108 0 108 6L108 219L264 219Q270 219 270 225L270 240L220 290L6 290Q0 290 0 284ZM19 58L90 127L90 145L19 214L19 169L54 135L19 101Z'
  const PALABRA = 'M0 0L75 0L75 187L130 187L130 201L106 233L54 233L28 207L28 42L0 42ZM176 0L223 0L223 40L176 40ZM155 60L229 60L229 187L263 187L263 233L155 233L155 188L182 188L182 101L155 101ZM275 0L350 0L350 187L409 187L409 200L384 233L328 233L303 207L303 42L275 42ZM461 0L507 0L507 40L461 40ZM435 60L509 60L509 187L543 187L543 233L435 233L435 188L462 188L462 101L435 101ZM587 7L631 7L631 60L676 60L676 101L631 101L631 187L681 187L681 233L614 233L587 206L587 101L550 101L550 60L587 60ZM711 0L757 0L757 60L825 60L857 91L857 233L811 233L811 101L758 101L758 233L711 233Z'

  /** La L con el signo de terminal adentro. */
  function Marca({ size = 24 }) {
    return h('svg', { width: size * 270 / 290, height: size, viewBox: '0 0 270 290', 'aria-hidden': true, style: { flex: 'none', display: 'block' } },
      h('path', { d: MARCA, fill: 'var(--lilith-marca, ' + VIOLETA + ')', fillRule: 'evenodd' }))
  }
  const VIVO = { color: 'var(--dsw-alias-brand-text)', '--lilith-segundo': 'var(--dsw-alias-label-primary)' }
  // Los mismos que en servidor/iconos.mjs (GRANDES).
  const EN_VIOLETA = 'new-chat clock alarm-clock folder-open project-add agent-preset agents user settings terminal api browse edit think globe shield goal checklist plan skill code data question hub'.split(' ').map((g) => 'svg[data-icon^="dsw-icon-' + g + '-outline"]').concat(['svg[data-icon^="dsw-icon-folder-"]', 'svg[data-icon^="dsw-icon-deliver-doc"]']).join()
  /** Los íconos los pone empaque/marca.mjs en la página, junto con los del motor. `liso`: sobre un botón violeta, todo del color del texto. */
  const Icono = ({ n, lado = 16, liso, vivo }) => h('svg', { width: lado, height: lado, 'aria-hidden': true, style: { flex: 'none', ...(liso ? { '--lilith-segundo': 'currentColor' } : vivo ? VIVO : {}) } }, h('use', { href: '#dsw-icon-lilith-' + n + '-regular' }))
  function Nombre() {
    return h('svg', { height: 15, width: 15 * 857 / 233, viewBox: '0 0 857 233', role: 'img', 'aria-label': 'Lilith', style: { display: 'block', color: 'var(--dsw-alias-label-primary)' } },
      h('path', { d: PALABRA, fill: 'currentColor' }))
  }
  const ECLIPSE = '' /* ECLIPSE */
  // Dos panoramas en una sola textura. Las poses de ala y los párpados
  // se dibujan en coordenadas del paisaje, sin deformar el fondo.
  function Paisaje() {
    return h('span', { className: 'ec-paisaje', 'aria-hidden': true },
      h('svg', { viewBox: '0 0 1536 512', className: 'ec-cielo' },
        h('g', { className: 'ec-ojos' },
          h('rect', { width: 57, height: 34, fill: '#080619', rx: 10 }),
          h('path', { d: 'M7 21h10v3H7z M33 21h10v3H33z', fill: 'currentColor' })),
        h('g', { className: 'ec-ala', shapeRendering: 'crispEdges' },
          h('path', { d: 'M0 20h12V9h9V2h9v-9h18v3h10v5h10v5h10v8h9v6H64v5H53v7H42v10H31v-8h-8v-7H9v8H0Z', fill: '#100c20' }),
          h('path', { d: 'M8 21h9V11h8V6h8v-8h14v3h10v5h10v4h7v4H59v5H47v6H37v8h-4v-9h-6v-7H15v8H8Z', fill: 'currentColor', opacity: .65 }),
          h('path', { d: 'M12 13h9V6h9V0h18v3H34v5h-9v6H12z', fill: '#f6edff' })),
        h('g', { className: 'ec-radar' }, h('path', { d: 'M1175 171l-32-15 12-13z', fill: '#9eff7a', opacity: .4 }), h('path', { d: 'M1175 171l-20-28', stroke: '#deffbb', strokeWidth: 2 })),
        ...[[230,96],[412,44],[677,135],[754,77],[902,220],[495,288]].map(([x,y],i) =>
          h('path', { key: i, className: 'ec-estrella', style: { animationDelay: (-i * .43) + 's' }, d: 'M'+x+' '+y+'h5v-6h3v6h5v2h-5v6h-3v-6h-5z', fill: '#fff' }))))
  }

  function MarcaInicio({ size = 34, cuenta }) {
    const [hora, actualizar] = React.useState(() => new Date().getHours())
    const raiz = React.useRef(null)
    React.useLayoutEffect(() => {
      const portada = raiz.current, panel = portada?.closest('[class*="_composerSeat"]')
      if (!panel) return
      const ajustar = () => portada.style.setProperty('--ec-ancho', panel.clientWidth + 'px')
      const observer = new ResizeObserver(ajustar)
      ajustar(); observer.observe(panel)
      return () => observer.disconnect()
    }, [])
    React.useEffect(() => {
      const reloj = setInterval(() => actualizar(new Date().getHours()), 60000)
      return () => clearInterval(reloj)
    }, [])
    if (!ECLIPSE) return h(Marca, { size: size + 6 })
    const saludo = hora < 6 || hora >= 20 ? 'Buenas noches' : hora < 12 ? 'Buen día' : 'Buenas tardes'
    const nombre = cuenta?.getSnapshot()?.view?.account?.name?.trim()?.split(/\s+/)[0]
    const quien = nombre && /^[\p{L}’-]{1,14}$/u.test(nombre) ? nombre : null
    return h('span', { ref: raiz, className: 'ec-inicio' }, h(Paisaje),
      h('span', { className: 'ec-saludo ec-normal' }, saludo + (quien ? ',' : '.'), h('strong', null, quien ? quien + '.' : '¿Qué hacemos?')),
      h('span', { className: 'ec-saludo ec-verde' }, 'Modo', h('strong', null, 'Pentesting')))
  }

  // Sprite propio de 72 × 38. Cada mano, los ojos y el ala tienen su ciclo.
  function Tecleando() {
    const tinta = '#070812', borde = '#26223f', luz = 'currentColor'
    const pixel = (d, fill = tinta, clase) => h('path', { d, fill, className: clase })
    return h('svg', { viewBox: '0 0 72 38', className: 'ec-imp', 'aria-hidden': true, shapeRendering: 'crispEdges' },
      pixel('M1 35h70v1H1z M4 34h62v1H4z', luz, 'ec-sombra'),
      h('g', { className: 'ec-vuelo' },
        pixel('M45 25h5v-5h3v-4h3v-2h7v2h3v3h3v4h-5v1h-4v2h-3v4h-2v-4h-4v2h-6z'),
        pixel('M49 24h3v-4h3v-3h2v-2h5v1h3v2h2v2h-3v-1h-4v2h-2v2h-2v2h-1v-3h-2v3h-4z', luz),
        pixel('M55 20h2v-3h4v1h-2v2h-2v3h-1z', borde)),
      pixel('M40 31h13v-2h6v-2h4v-3h-2v-1h5v3h-1v2h-2v2h-4v2h-7v2H40z', luz),
      pixel('M30 34v-9h4v-3h12v3h4v4h2v5z', borde),
      pixel('M32 5h3V3h9v1h4v2h3v4h2v9h-2v3h-4v3H31v-2h-4v-3h-2V10h3V7h4z'),
      pixel('M28 12V9h3V7h3V5h4V4h6v1h3v2h3v4h2v7h-2v3h-4v-6h-2v-3h-3v-2h-4V9h-3v2h-3v2h-2v5h-2v-6z', borde),
      pixel('M26 15v-3h2v-2h2V8h3V6h3V5h8v1h-6v1h-4v2h-2v2h-2v2h-2v2z M43 9h2v2h2v2h1v4h-1v-3h-2v-2h-2z', luz),
      pixel('M27 2h1v4h2v2h2v3h-4V9h-2V5h1z M50 1h1v3h2v6h-2v2h-4v-2h-2V8h3V6h2z', '#fff3dd'),
      pixel('M27 7h2v2h2v2h-3V9h-1z M46 9h4V8h3v2h-2v2h-4v-2h-1z', '#a29aa9'),
      h('g', { className: 'ec-parpadeo' }, pixel('M31 14h2v5h-2z M38 14h2v5h-2z', luz)),
      pixel('M30 22h5v1h5v-1h4v-1h4v2h4v2h3v2h-5v-1h-3v-2h-4v1h-4v1h-7v-1h-2z', luz),
      pixel('M39 31v-2h4v2h2v2h-6z', '#ffe5cf', 'ec-mano'),
      pixel('M33 31v-2h4v2h2v2h-6z', '#ffcfbe', 'ec-mano ec-otra'),
      pixel('M10 22h21v3h1v4h1v3h10v2H13v-3h-1v-4h-1v-3h-1z', luz),
      pixel('M12 23h18v3h1v4h1v3H14v-3h-1v-4h-1z', borde),
      pixel('M20 25h2v4h4v1h-5v-2h-1z M4 29h5v5H4v-1H2v-3h2v1H3v1h1z', luz))
  }
  const IDEAS = [
    ['bicho', 'Probar el carrito', 'Corré node --test cart.test.mjs. Explicame el error, corregí solo cart.mjs y volvé a correr las tres pruebas.'],
    ['codigo', 'Revisar código', 'Revisá el código de esta carpeta y explicame qué mejorarías.'],
    ['web', 'Crear una web', 'Quiero crear una página web para '],
  ]
  const IDEAS_VERDE = [
    ['candado', 'Permisos', 'Explicame cómo documentar los permisos de mi proyecto.'],
    ['escudo', 'Buenas prácticas', 'Ayudame a preparar una guía de buenas prácticas para mi equipo.'],
    ['archivo', 'Crear informe', 'Armemos una plantilla de informe de seguridad.'],
  ]
  function sugerir(e, texto) {
    const editor = e.currentTarget.closest('[class*="_composerHero"]')?.querySelector('[data-composer-card] [contenteditable="true"]')
    if (!editor || editor.textContent.trim()) return
    editor.focus()
    // The first click after the welcome dialog can leave the selection outside the editor.
    const selection = editor.ownerDocument.getSelection()
    if (selection && !editor.contains(selection.anchorNode)) selection.collapse(editor, 0)
    // La inserción va por el editor para que Deshacer funcione. Nunca se envía.
    document.execCommand('insertText', false, texto)
  }
  function ActividadEclipse({ session, input }) {
    if (!ECLIPSE || !session) return null
    if (!session.running && session.blank) return h('div', { className: 'ec-ideas' },
      ...[IDEAS, IDEAS_VERDE].map((lista, i) => h('div', { key: i, className: i ? 'ec-verde' : 'ec-normal' },
        ...lista.map(([n, titulo, texto]) => h('button', { key: n, type: 'button', disabled: !!input?.draft, onClick: e => sugerir(e, texto) }, h(Icono, { n, lado: 21, vivo: true }), titulo)))))
    if (!session.running) return null
    return h('div', { className: 'ec-actividad' },
      h('span', null, 'Lilith está trabajando', h('i', { 'aria-hidden': true })), h(Tecleando))
  }

  // Negro de verdad, violeta de la marca y grises con una punta de violeta. Cada color va con su par para el modo claro.
  const par = (light, dark) => ({ light, dark })
  const COLORES = {
    // La escala azul de fábrica, en violeta: la usan el botón de enviar, los enlaces y las insignias.
    '--dsw-static-deepseek-50': par('#f5f0ff', '#f5f0ff'),
    '--dsw-static-deepseek-100': par('#ebe0ff', '#ebe0ff'),
    '--dsw-static-deepseek-200': par('#dccaff', '#dccaff'),
    '--dsw-static-deepseek-300': par('#c7a6ff', '#c7a6ff'),
    '--dsw-static-deepseek-400': par('#b58bff', '#b58bff'),
    '--dsw-static-deepseek-450': par('#8f47ff', '#8f47ff'),
    '--dsw-static-deepseek-500': par('#7a2bff', '#7a2bff'),
    '--dsw-static-deepseek-600': par('#6D04FE', '#6D04FE'),
    '--dsw-static-deepseek-700-delete': par('#5a00d6', '#5a00d6'),
    '--dsw-static-deepseek-800': par('#3a2a5e', '#3a2a5e'),
    '--dsw-static-deepseek-900': par('#2a2144', '#2a2144'),
    '--dsw-alias-bg-base': par('#ffffff', '#0e0e17'),
    '--dsw-alias-bg-layer-1': par('#ffffff', '#101014'),
    '--dsw-alias-bg-layer-2': par('#ffffff', '#15151a'),
    '--dsw-alias-bg-layer-3': par('#ffffff', '#1d1c23'),
    '--dsw-specific-sidebar-fill': par('#f7f6fb', '#0b0b12'),
    '--dsw-specific-sidebar-nav-item-active': par('#ebe7f7', '#211d2e'),
    '--dsw-specific-sidebar-nav-item-active-accent': par('#e4dbff', '#2a2144'),
    '--dsw-alias-label-primary': par('#0b0a10', '#f9f8f5'),
    '--dsw-alias-brand-primary': par(VIOLETA, VIOLETA),
    '--dsw-alias-brand-text': par('#5a00d6', '#b58bff'),
    '--dsw-alias-brand-primary-new-colorprimary-new-color': par(VIOLETA, '#b58bff'),
    '--dsw-alias-button-primary-fill': par(VIOLETA, VIOLETA),
    '--dsw-alias-button-primary-hover': par('#5a00d6', '#7d22ff'),
    '--dsw-alias-label-primary-foreground': par('#ffffff', '#ffffff'),
    '--dsw-alias-state-business-primary': par('#5a00d6', '#b58bff'),
    '--dsw-alias-trajectory-accent': par(VIOLETA, '#b58bff'),
    '--dsw-specific-sidebar-right-flash': par(VIOLETA, '#b58bff'),
  }

  const TEXTOS = {
    'settings.account': {
      loginTitle: 'Entrá a Lilith',
      loginDescription: 'Con Google, o con un código por correo. Tus proyectos y archivos quedan en esta computadora.',
      browserTitle: 'Seguí en el navegador', browserPrompt: '¿No se abrió la página? ', copyLink: 'Copiá el enlace', copiedLink: 'Copiado', copyFailed: 'No se pudo copiar',
      browserDescription: ' y abrilo en tu navegador para terminar.',
      timeoutTitle: 'Pasó mucho tiempo', timeoutDescription: 'Volvé a tocar «Entrar».', failureTitle: 'No se pudo entrar', retry: 'Probar de nuevo',
      platformFailed: 'No se pudo. Probá de nuevo.', platformRetry: 'Reintentar', loading: 'Cargando…', backToHarness: 'Volver a Lilith',
      settings: 'Configuración', contactUs: 'Ayuda', menu: 'Tu cuenta', nav: 'Cuenta', signedIn: 'Conectada', signedOut: 'Sin entrar', signIn: 'Entrar', signOut: 'Salir',
      signOutDescription: 'No se borra nada. Podés volver a entrar cuando quieras.', cancel: 'Cancelar', open: 'Abrir el navegador',
      signOutUnknownDescription: 'No pudimos ver si hay tareas en marcha. Si salís, se cortan. ¿Salir igual?', signOutRunningDescription: 'Hay tareas en marcha y se van a cortar. ¿Salir igual?',
      initializing: 'Abriendo…', waiting: 'Seguí en el navegador', completing: 'Entrando…', expired: 'Ese enlace venció. Probá de nuevo.', failed: 'No se pudo. Probá de nuevo.',
      noResponse: 'No hay respuesta. Fijate la conexión y probá de nuevo.',
      settingsSignedOutTitle: 'Todavía no entraste', settingsSignedOutDescription: 'Entrá para usar el modelo.', signInDescription: 'Entrá para empezar.',
      modelSignInRequired: 'Entrá a Lilith para usar el modelo.', sessionExpired: 'Tu entrada venció. Entrá de nuevo.', profileUnavailable: 'Todavía no pudimos leer tu cuenta.',
      balance: 'Te queda esta semana (US$)', bonusBalance: 'Extra', balanceUnavailable: 'Plan gratis: ver mi uso', balanceSignedOut: 'Entrá para verlo', accountInfo: 'Tu cuenta', more: 'Más', usage: 'Ver uso', topUp: 'Ver planes',
      quotaTitle: 'Eso pide más que tu plan de ahora', quotaDescription: 'En «Uso», abajo de donde escribís, ves cuánto llevás y cuándo se renueva. Lilith Plus y Lilith Max vienen con los planes pagos.', quotaTopUp: 'Ver planes',
      greetingMorning: 'Buen día. ¿Qué hacemos hoy?', greetingCreateToday: '¿Qué querés hacer hoy?', greetingDeepDive: '¿En qué nos metemos?', greetingWelcomeBack: 'Hola de nuevo. ¿Seguimos?', greetingEvening: '¿Qué armamos esta tarde?', greetingLateNight: '¿Qué tenés en mente?',
    },
    conversation: {
      'hero.headline': '¿Qué hacemos?', 'hero.chooseWorkspace': 'Elegí una carpeta',
      'placeholder.hero': 'Contale qué querés hacer', 'placeholder.default': 'Pedile algo. Con @ le mostrás un archivo', 'placeholder.workspace': 'Primero elegí una carpeta',
      'input.commands': 'Agregar archivos o comandos', 'input.stop': 'Parar', 'input.send': 'Mandar', 'input.continue': 'Seguir', 'input.sending': 'Mandando',
    },
    workspace: {
      'section.workspaces': 'Carpetas', 'section.sessions': 'Charlas', 'session.new': 'Nueva charla', 'session.untitled': 'Sin título', 'empty.none': 'Todavía no hay charlas', 'empty.viewOthers': 'Ver otras charlas',
      'workspace.defaultName': 'Lilith', 'workspace.add': 'Agregar carpeta', 'menu.addWorkspace': 'Agregar carpeta…', 'search.sessions.aria': 'Buscar charlas', 'search.placeholder': 'Buscar charlas', 'search.noMatches': 'No hay charlas con eso',
      'draft.workspaceRequired': 'Primero elegí una carpeta.', 'defaultWorkspace.failed': 'No pudimos crear tu carpeta de trabajo. Elegí una vos.', 'picker.search': 'Buscar carpetas', 'picker.loading': 'Buscando carpetas…', 'picker.noResults': 'No hay carpetas con ese nombre',
      'groupBy.workspace': 'Carpeta', 'groupBy.workspaceTree': 'Árbol de carpetas', 'groupBy.flat': 'Todas juntas', 'orderBy.manual': 'A mano',
    },
    model: {
      'provider.account': 'Lilith', 'command.label': 'Modelo', 'command.description': 'Elegir con qué modelo sigue esta charla', 'trigger.fallback': 'Elegí un modelo', 'trigger.selectAria': 'Elegir modelo',
      'menu.model': 'Modelo', 'menu.effort': 'Cuánto piensa', 'status.loading': 'Buscando los modelos…', 'action.reload': 'Probar de nuevo', 'empty.models': 'No hay modelos. Revisá la conexión.', 'search.placeholder': 'Buscar modelos',
      'error.sessionInUse': 'Esta charla está abierta en otra ventana de Lilith. Cerrala y probá de nuevo.',
    },
    approval: { allowOnce: 'Permitir una vez', escalation: 'Lilith pide permiso para correr esto con acceso completo' },
    chat: { 'message.failure.quota': 'Llegaste al tope de tu plan para este modelo. Tocá «Uso», acá abajo, para ver cuándo se renueva.' },
    command: { 'label.compact': 'Resumir', 'description.compact': 'Achica la charla: guarda un resumen de lo anterior' },
    sidebar: { 'session.new': 'Nueva charla', 'session.new.label': 'Nueva charla' },
    'schedule.catalog': { 'trigger.label': 'Tareas programadas' },
    'schedule.manager': { panel: 'Tareas programadas', title: 'Tareas programadas' },
    'permission.access': {
      mode: 'Qué puede hacer: {name}', 'preset.readOnly': 'Sólo mirar', 'preset.workspaceWrite': 'Trabaja en la carpeta', 'preset.fullAccess': 'Sin límites',
      'confirm.title': '¿Dejarla trabajar sin límites?', 'confirm.acknowledge': 'Entiendo: puede tocar cualquier archivo y correr cualquier comando sin preguntarme.', 'confirm.enable': 'Sí, sin límites',
    },
    'settings.agentPreset': {
      presetStandardName: 'Agente', presetStandardDescription: 'Trabaja en tu carpeta: lee y escribe archivos, corre comandos y deja el trabajo hecho.',
      presetChatName: 'Charla', presetChatDescription: 'Para conversar y preguntar. No toca archivos ni corre comandos.',
      seatHint: 'Elegí cómo querés trabajar', composerSeatHint: 'Cómo sigue esta charla', composerNoticeTitle: 'Podés cambiar el modo antes de empezar',
      composerNoticeBody: 'Agente trabaja en la carpeta que elegís. Revisá los cambios antes de aceptarlos.',
    },
  }

  /** La primera vez, y siempre que no haya nadie adentro: una sola cosa para hacer. */
  function bienvenida(ctx) {
    return function Bienvenida({ complete }) {
      const [estado, poner] = React.useState(() => ctx.accountUi.getSnapshot())
      const [tocado, tocar] = React.useState(false)
      React.useEffect(() => { poner({ ...ctx.accountUi.getSnapshot() }); return ctx.on('account-ui/change', (s) => { poner({ ...s }); if (!s.view?.attempt || ['failed', 'expired', 'cancelled'].includes(s.view.attempt.phase)) tocar(false) }) }, [])
      const adentro = estado.view?.status === 'credential-stored'
      React.useEffect(() => { if (adentro) complete() }, [adentro])
      if (estado.view === undefined || adentro || tocado) return null
      return h('div', { role: 'dialog', 'aria-modal': true, 'aria-labelledby': 'lilith-hola', style: { position: 'fixed', inset: 0, zIndex: 40, display: 'grid', placeItems: 'center', padding: 20, background: 'var(--dsw-alias-bg-base)' } },
        h('div', { style: { width: '100%', maxWidth: 380 } },
          ECLIPSE ? h('div', { className: 'ec-portada' }, h(Paisaje), h(Nombre)) : h(Marca, { size: 74 }),
          h('h1', { id: 'lilith-hola', style: { font: '650 27px/1.2 inherit', fontSize: 27, fontWeight: 650, margin: '28px 0 8px', color: 'var(--dsw-alias-label-primary)' } }, 'Hola, soy Lilith'),
          h('p', { style: { margin: '0 0 24px', fontSize: 16, lineHeight: 1.5, color: 'var(--dsw-alias-label-secondary)' } }, 'Elegí una carpeta y pedime un cambio. Podés empezar con Lilith Basic o configurar tu propio proveedor.'),
          h('button', { type: 'button', autoFocus: true, onClick: () => { tocar(true); ctx.get('accountSignIn')?.open() }, style: { width: '100%', height: 48, border: 0, borderRadius: 11, background: VIOLETA, color: '#fff', font: 'inherit', fontSize: 16, fontWeight: 600, cursor: 'pointer' } }, 'Entrar a Lilith · Gratis'),
          h('button', {type:'button', onClick:() => complete(), className:'ec-explore', style:{ width:'100%', padding:14, marginTop:10, border:'1px solid #9589ba55', borderRadius:11, background:'transparent', color:'inherit', font:'inherit', cursor:'pointer' }}, 'Explorar y configurar mis modelos')))
    }
  }

  // ── La franja ─────────────────────────────────────────────────────────────────────────────────────────────────────
  // El palo y el pie de la L, vivos: código que sube, la flecha que sigue al mouse, lo que se escribe sube con luz, y cuando Lilith trabaja
  // todo corre más rápido. No guarda ni manda nada: lo que se escribe pasa por la pantalla y se pierde.
  const CODIGO = [
    'const plan = await lilith.leer(carpeta)', 'if (!tests.verde) lilith.arreglar(tests.fallan)', 'for (const archivo of cambios) revisar(archivo)', 'git commit -m "anda"',
    'while (tengasIdeas) { pedir(); probar(); publicar() }', 'export default function app() { return <Idea /> }', 'npm test  // 5 pasan, 0 fallan', 'SELECT * FROM ideas WHERE hechas = false', 'def resolver(problema): return codigo',
  ].join('   ') + '   '
  const TONOS = ['#5200c4', '#8a3dff', '#a970ff', '#cdb0ff', '#ffffff']
  const TONOS_VERDE = ['#065f2e', '#12c257', '#36ff8e', '#aeffce', '#ffffff'] // la misma escala, en verde matrix
  const PIE = 3, PARAR = ['Parar', 'Stop', 'Detener', 'Parar respuesta'].map(x => `button[aria-label="${x}"]`).join()
  function franja() {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)'), raiz = document.documentElement
    const estilo = document.createElement('style'), lienzo = document.createElement('canvas'), pie = document.createElement('div')
    estilo.textContent = `${EN_VIOLETA}{color:var(--dsw-alias-brand-text)!important;--lilith-segundo:var(--dsw-alias-label-primary)}`
      + `body{box-sizing:border-box;padding-left:var(--lilith-palo,28px);padding-bottom:${PIE}px}`
      + `#lilith-palo{position:fixed;left:0;top:0;width:var(--lilith-palo,28px);height:100vh;z-index:2147483000;background:var(--lilith-acento,${VIOLETA});cursor:pointer}`
      + `#lilith-pie{position:fixed;left:0;right:0;bottom:0;height:${PIE}px;z-index:2147483000;background:var(--lilith-acento,${VIOLETA});pointer-events:none;overflow:hidden}`
      + '#lilith-pie::after{content:"";position:absolute;inset:0;width:30%;background:linear-gradient(90deg,transparent,#fff,transparent);transform:translateX(-100%);opacity:0}'
      + '#lilith-pie.trabaja::after{opacity:1;animation:lilith-pie 1.6s linear infinite}@keyframes lilith-pie{to{transform:translateX(334%)}}@media(prefers-reduced-motion:reduce){#lilith-pie.trabaja::after{animation:none;width:100%;transform:none;opacity:.5}}'
    lienzo.id = 'lilith-palo'; pie.id = 'lilith-pie'; lienzo.setAttribute('aria-hidden', 'true'); pie.setAttribute('aria-hidden', 'true')
    document.head.append(estilo); document.body.append(lienzo, pie)
    const c = lienzo.getContext('2d'), PASO = 6.7, LETRA = 11
    let ancho, alto, escala, carriles, atlas, celda, pedido = 0, ultimo = 0, vivo = true
    let raton = null, flecha = 92, corrido = 0, ritmo = 1, trabaja = false, miro = 0
    let verde = esPentest() === true, acento = verde ? VERDE : VIOLETA, tonos = verde ? TONOS_VERDE : TONOS
    const ondas = [], teclas = [], gotas = []

    function medir() {
      ancho = innerWidth < 620 ? 16 : 28; raiz.style.setProperty('--lilith-palo', `${ancho}px`); alto = innerHeight; escala = Math.min(devicePixelRatio || 1, 2)
      lienzo.width = Math.round(ancho * escala); lienzo.height = Math.round(alto * escala)
      carriles = ancho < 20 ? [{ x: 8, v: 1, desde: 0 }] : [{ x: 8.5, v: 1, desde: 0 }, { x: 19.5, v: 0.62, desde: 143 }]
      // Cada letra acostada, en cada tono, se dibuja una sola vez; después sólo se copia.
      celda = Math.ceil(13 * escala); atlas = document.createElement('canvas'); atlas.width = celda * 224; atlas.height = celda * tonos.length
      const a = atlas.getContext('2d'); a.font = `600 ${LETRA * escala}px "JetBrains Mono","Cascadia Mono",Consolas,ui-monospace,monospace`; a.textAlign = 'center'; a.textBaseline = 'middle'
      tonos.forEach((tono, j) => { a.fillStyle = tono; for (let i = 0; i < 224; i += 1) { if (i > 94 && i < 129) continue; a.save(); a.translate((i + 0.5) * celda, (j + 0.5) * celda); a.rotate(-Math.PI / 2); a.fillText(String.fromCharCode(32 + i), 0, 0); a.restore() } })
    }
    const letra = (codigo, tono, x, y) => { const i = codigo - 32; if (i > 0 && i < 224) c.drawImage(atlas, i * celda, tono * celda, celda, celda, x * escala - celda / 2, y * escala - celda / 2, celda, celda) }

    function dibujar(t) {
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, lienzo.width, lienzo.height)
      for (const { x, v, desde } of carriles) {
        const va = corrido * v, entero = Math.floor(va / PASO), resto = va - entero * PASO
        for (let i = -1; i * PASO < alto + PASO; i += 1) {
          const y = i * PASO - resto + PASO
          // Acostado se lee de abajo para arriba: por eso el texto avanza al revés que la altura.
          const n = desde - i - entero, codigo = CODIGO.charCodeAt(((n % CODIGO.length) + CODIGO.length) % CODIGO.length)
          let luz = 0.16 + (verde ? 0.26 : 0) + 0.2 * Math.max(0, Math.sin(y / 74 + t / 1500 + x)) + (trabaja ? (verde ? 0.5 : 0.26) * Math.max(0, Math.sin(y / 38 + t / 170)) : 0)
          if (raton) luz += 0.75 * Math.exp(-(((y - raton.y) / 58) ** 2)) * (raton.cerca ? 1 : 0.55)
          for (const o of ondas) luz += o.fuerza * Math.exp(-(((Math.abs(y - o.y) - (t - o.desde) * o.v) / 26) ** 2)) * Math.max(0, 1 - (t - o.desde) / o.dura)
          // Modo pentesting: gotas que caen con la cabeza brillante, como la lluvia de «Matrix».
          for (const g of gotas) if (g.x === x) luz += g.f * Math.exp(-(((y - g.y) / 15) ** 2)) + 0.95 * Math.exp(-(((y - g.y) / 5) ** 2))
          letra(codigo, Math.max(0, Math.min(tonos.length - 1, Math.floor(luz * tonos.length))), x, y)
        }
      }
      // Lo que se escribe sube, en blanco, por el carril de adentro.
      const x = carriles.at(-1).x
      for (const k of teclas) { const y = alto - 40 - (t - k.desde) * 0.42; c.fillStyle = acento; c.fillRect((x - 6) * escala, (y - PASO / 2) * escala, 12 * escala, PASO * escala); letra(k.codigo, 4, x, y) }
      // La flecha del logo.
      const f = (ancho - 8) / 71, lado = 4 + (trabaja ? Math.sin(t / 140) * (verde ? 2.6 : 1.4) : 0)
      c.setTransform(escala * f, 0, 0, escala * f, lado * escala, (flecha - 78 * f) * escala); c.fillStyle = verde ? '#93fb9f' : '#d7b4ff'
      c.beginPath(); for (const [px, py] of [[0, 0], [71, 69], [71, 87], [0, 156], [0, 111], [35, 77], [0, 43]]) c.lineTo(px, py); c.fill()
    }
    function mirarTrabajo(t) {
      if (t - miro < 350) return
      miro = t; const ahora = document.querySelector(PARAR) !== null
      if (ahora === trabaja) return
      trabaja = ahora; pie.classList.toggle('trabaja', ahora)
      ondas.push(ahora ? { y: alto, v: 0.9, desde: t, dura: 1300, fuerza: 0.8 } : { y: flecha, v: 0.7, desde: t, dura: 1500, fuerza: 1.1 }) // al terminar, un destello desde la flecha
    }
    function cuadro(t) {
      if (!vivo) return
      pedido = requestAnimationFrame(cuadro)
      // Con la ventana de costado o sin nadie mirando, alcanza con pocos cuadros.
      const pausa = trabaja || raton || ondas.length || teclas.length ? 30 : 60, dt = t - ultimo
      if (dt < pausa) return
      ultimo = t; const paso = Math.min(dt, 120); mirarTrabajo(t)
      if (quieto.matches) { ondas.length = 0; teclas.length = 0; if (dt > 900) dibujar(0); else ultimo = t - dt; return }
      const meta = trabaja ? (verde ? 11 : 5.5) : (verde ? 2.6 : 1)
      ritmo += (meta - ritmo) * 0.08; corrido += paso * 0.012 * ritmo
      // Las gotas de «Matrix»: sólo en modo pentesting. Caen, y al salir por abajo se van.
      if (verde) {
        for (const g of gotas) g.y += paso * 0.26 * g.v
        while (gotas.length && gotas[0].y > alto + 20) gotas.shift()
        if (gotas.length < 7 && Math.random() < 0.06) gotas.push({ x: carriles[Math.floor(Math.random() * carriles.length)].x, y: -20, v: 0.7 + Math.random() * 1.2, f: 0.5 })
      } else if (gotas.length) gotas.length = 0
      // La flecha ya no persigue al mouse: descansa arriba y sólo cuando Lilith trabaja barre la barra como un escáner.
      const casa = 92, amp = Math.min(260, alto - casa - 40)
      const quiere = trabaja ? casa + amp * (0.5 - 0.5 * Math.cos(t / (verde ? 470 : 760))) : casa
      flecha += (quiere - flecha) * Math.min(1, paso * (trabaja ? 0.02 : 0.011))
      while (ondas.length && t - ondas[0].desde > ondas[0].dura) ondas.shift()
      while (teclas.length && (t - teclas[0].desde) * 0.42 > alto) teclas.shift()
      dibujar(t)
    }
    const mover = (e) => { if (e.pointerType === 'mouse') raton = { y: e.clientY, cerca: e.clientX < 260 } }
    const salir = () => { raton = null }
    const tocar = (e) => { ondas.push({ y: e.clientY, v: 0.8, desde: performance.now(), dura: 1200, fuerza: 1.2 }); if (ondas.length > 6) ondas.shift() }
    const escribir = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !e.target?.closest?.('textarea,[contenteditable]:not([contenteditable="false"])')) return
      const t = performance.now()
      if (e.key === 'Enter' && !e.shiftKey) { ondas.push({ y: alto, v: 1.1, desde: t, dura: 1100, fuerza: 1 }); return }
      if (e.key.length === 1 && e.key !== ' ' && teclas.length < 90) teclas.push({ codigo: e.key.charCodeAt(0), desde: Math.max(t, (teclas.at(-1)?.desde ?? 0) + PASO / 0.42) })
    }
    medir(); dibujar(0); pedido = requestAnimationFrame(cuadro)
    const alModo = (e) => { const v = !!(e.detail && e.detail.pentest); if (v === verde) return; verde = v; acento = v ? VERDE : VIOLETA; tonos = v ? TONOS_VERDE : TONOS; if (!v) gotas.length = 0; medir(); dibujar(performance.now()) }
    addEventListener('resize', medir); addEventListener('pointermove', mover, { passive: true }); raiz.addEventListener('pointerleave', salir); addEventListener('blur', salir)
    addEventListener('lilith-modo', alModo)
    lienzo.addEventListener('pointerdown', tocar); addEventListener('keydown', escribir, true)
    return () => {
      vivo = false; cancelAnimationFrame(pedido); removeEventListener('resize', medir); removeEventListener('pointermove', mover); raiz.removeEventListener('pointerleave', salir); removeEventListener('blur', salir)
      removeEventListener('lilith-modo', alModo); removeEventListener('keydown', escribir, true); estilo.remove(); lienzo.remove(); pie.remove(); raiz.style.removeProperty('--lilith-palo')
    }
  }

  // ── Modo pentesting: verde «matrix» y todo más intenso ───────────────────────────────────────────────────────────
  // Cuando en el compositor el modo activo es «Modo pentesting», el harness pasa de violeta a verde y la franja se pone
  // más viva. Se detecta por el nombre que muestra el selector de modo. Mientras corre un pentest el compositor puede
  // esconderse: por eso, si no se puede leer el modo, se mantiene el que había (no vuelve a violeta solo). Sólo vuelve a
  // violeta si el selector muestra otro modo («Agente»/«Charla») o con localStorage['lilith-modo'] = 'normal'.
  const MODOS_PENTEST = /\bpentesting\b/i, MODOS_OTRO = /\b(?:agente|charla)\b/i
  const aLaVista = e => !!(e.offsetParent || e.getClientRects().length)
  let selMod = null // el selector de modo, una vez que lo ubicamos por su nombre
  // true = pentesting, false = otro modo, null = no se pudo leer (que decida quien llama, manteniendo el estado).
  function esPentest() {
    try { const f = localStorage.getItem('lilith-modo'); if (f === 'pentest') return true; if (f === 'normal') return false } catch {}
    try {
      // Si ya ubicamos el selector y sigue a la vista, le creemos sólo a él: así el verde no se apaga cuando el resto del compositor se esconde durante un pentest.
      if (selMod && selMod.isConnected && aLaVista(selMod)) {
        const t = (selMod.textContent || '').trim()
        if (t.length <= 24) { if (MODOS_PENTEST.test(t)) return true; if (MODOS_OTRO.test(t)) return false }
      }
      // El selector de modo del compositor muestra el modo activo. Es corto; el aviso largo que nombra los modos no cuenta.
      for (const e of document.querySelectorAll('button,[role="button"],[role="combobox"],[aria-haspopup]')) {
        if (e.closest('[role="listbox"],[role="menu"],[role="option"],[aria-hidden="true"]')) continue
        if (!aLaVista(e)) continue
        const t = (e.textContent || '').trim()
        if (t.length <= 24 && MODOS_PENTEST.test(t)) { selMod = e; return true }
        if (e.matches('button[class*="_seat"][aria-haspopup="menu"]') && MODOS_OTRO.test(t)) { selMod = e; return false }
      }
    } catch {}
    return null
  }
  // El verde pisa los colores de la marca. En `*` para ganarle al tema aunque lo ponga en un contenedor y no en :root.
  const PENTEST_CSS = 'html.lilith-pentest{--lilith-acento:#00e070;--lilith-marca:#00e070}'
    + 'html.lilith-pentest,html.lilith-pentest *{'
    + '--dsw-static-deepseek-50:#eafff4!important;--dsw-static-deepseek-100:#d2ffe6!important;--dsw-static-deepseek-200:#a8ffcd!important;--dsw-static-deepseek-300:#6ff5a6!important;--dsw-static-deepseek-400:#34e67f!important;--dsw-static-deepseek-450:#11d36a!important;--dsw-static-deepseek-500:#05c35f!important;--dsw-static-deepseek-600:#00b357!important;--dsw-static-deepseek-700-delete:#089a51!important;--dsw-static-deepseek-800:#0f3b28!important;--dsw-static-deepseek-900:#0c2c20!important;'
    + '--dsw-alias-brand-primary:#00c853!important;--dsw-alias-brand-text:#2be07e!important;--dsw-alias-brand-primary-new-colorprimary-new-color:#00c853!important;--dsw-alias-button-primary-fill:#00b357!important;--dsw-alias-button-primary-hover:#0a9e50!important;--dsw-alias-state-business-primary:#2be07e!important;--dsw-alias-trajectory-accent:#00e070!important;--dsw-specific-sidebar-right-flash:#00e070!important;--dsw-specific-sidebar-nav-item-active-accent:#0f3b28!important}'
    // La barra verde brilla (neón) y el pie también. Y una capa encima: líneas de monitor viejo y un resplandor verde en los bordes, como si el sistema estuviera tomado.
    + 'html.lilith-pentest #lilith-palo{filter:brightness(1.22) saturate(1.35) drop-shadow(0 0 7px rgba(0,224,112,.85))}'
    + 'html.lilith-pentest #lilith-pie{box-shadow:0 0 14px rgba(0,224,112,.85),0 0 5px rgba(0,224,112,1)}'
    + '#lilith-hacker{position:fixed;inset:0;z-index:2147482900;pointer-events:none;opacity:0;transition:opacity .55s ease}'
    + 'html.lilith-pentest #lilith-hacker{opacity:1}'
    + '#lilith-hacker>i{position:absolute;inset:0;display:block}'
    + '#lilith-hacker .scan{background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 1px,transparent 1px 3px);animation:lilith-scan 6s linear infinite}'
    + '#lilith-hacker .vig{box-shadow:inset 0 0 200px rgba(0,224,112,.17),inset 0 0 70px rgba(0,0,0,.6);animation:lilith-flick 3.4s steps(40) infinite}'
    + '@keyframes lilith-scan{to{transform:translateY(3px)}}@keyframes lilith-flick{0%,100%{opacity:.9}48%{opacity:1}50%{opacity:.82}}'
    + '@media(prefers-reduced-motion:reduce){#lilith-hacker .scan,#lilith-hacker .vig{animation:none}}'
  function modoHacker() {
    const estilo = document.createElement('style'); estilo.textContent = PENTEST_CSS + ECLIPSE; document.head.append(estilo)
    const capa = document.createElement('div'); capa.id = 'lilith-hacker'; capa.setAttribute('aria-hidden', 'true'); capa.innerHTML = '<i class="scan"></i><i class="vig"></i>'; document.body.append(capa)
    let activo = null, pedido = 0
    const revisar = () => {
      const v = esPentest(); if (v === null || v === activo) return
      activo = v; document.documentElement.classList.toggle('lilith-pentest', v)
      dispatchEvent(new CustomEvent('lilith-modo', { detail: { pentest: v } }))
    }
    revisar()
    const reloj = setInterval(revisar, 800), pronto = () => { clearTimeout(pedido); pedido = setTimeout(revisar, 120) }
    addEventListener('click', pronto, true); addEventListener('focusin', pronto, true)
    return () => { clearInterval(reloj); clearTimeout(pedido); removeEventListener('click', pronto, true); removeEventListener('focusin', pronto, true); estilo.remove(); capa.remove(); document.documentElement.classList.remove('lilith-pentest') }
  }

  // ── Eclipse ──────────────────────────────────────────────────────────────────────────────────────────────────
  const inject = ['slots', 'theme', 'locale', 'accountUi', 'sessions']
  function apply(ctx) {
    ctx.slots.inject('settings.onboarding', () => ctx.slots.register({ name: 'settings.onboarding', id: 'lilith-entrar', order: -100 }, bienvenida(ctx)))
    ctx.effect(franja, 'lilith: franja')
    ctx.effect(modoHacker, 'lilith: modo hacker')
    ctx.effect(() => ctx.theme.overrideTokens('@workhub/lilith', COLORES), 'lilith: colores')
    ctx.effect(() => ctx.locale.addLanguage({ id: 'es-ar', label: 'Español (Argentina)', fallback: 'es' }), 'lilith: idioma')
    for (const [espacio, textos] of Object.entries(TEXTOS)) ctx.effect(() => ctx.locale.register(espacio, 'es-ar', textos), 'lilith: textos ' + espacio)
    ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.inject('sidebar.brand.name', function* () {
      yield ctx.slots.register({ name: 'sidebar.brand.mark' }, Marca)
      yield ctx.slots.register({ name: 'sidebar.brand.name' }, Nombre)
    }))
    ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({ name: 'conversation.hero.brand.mark' }, props => h(MarcaInicio, { ...props, cuenta: ctx.accountUi })))
    ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({ name: 'conversation.input.dock', id: 'lilith-eclipse', order: 90 }, ActividadEclipse))
  }
  module.exports = { apply, inject }
  return module.exports
}, meta: () => ({ stylesheets: {} }) })
