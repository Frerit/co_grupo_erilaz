export const CONTACT_EMAIL = 'hola@grupoerilaz.co'

export const NAV = [
  { label: 'Modelo', href: '#modelo' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'CTO as a Service', href: '#cto' },
  { label: 'Portafolio', href: '#portafolio' },
]

export const PILLARS = [
  {
    verb: 'Desarrollamos',
    title: 'Producto y plataforma',
    body: 'Diseño, arquitectura y código de punta a punta: web, móvil, pagos, datos e IA. El mismo equipo que construye nuestras propias startups construye la tuya.',
    points: ['MVP a producción', 'Plataformas web y apps', 'Integraciones, pagos e IA'],
  },
  {
    verb: 'Implementamos',
    title: 'Operación y puesta en marcha',
    body: 'Llevamos la tecnología a la operación real: infraestructura, despliegues, automatización de procesos y adopción dentro del equipo.',
    points: ['Cloud, CI/CD y observabilidad', 'Automatización de procesos', 'Migraciones y adopción'],
  },
  {
    verb: 'Asesoramos',
    title: 'Estrategia y decisiones',
    body: 'Acompañamos a fundadores y juntas en las decisiones que definen el rumbo: qué construir, con quién, en qué orden y a qué costo.',
    points: ['Estrategia de producto y roadmap', 'Due diligence técnica', 'Arquitectura y equipo'],
  },
]

export const STAGES = [
  {
    key: 'incubacion',
    step: '01',
    name: 'Incubación',
    range: 'De la idea al primer cliente',
    body: 'Convertimos una hipótesis en un negocio verificable. Validamos el problema, definimos el modelo y construimos el MVP mínimo que permite cobrar.',
    deliver: ['Validación de problema y mercado', 'Modelo de negocio y propuesta de valor', 'MVP funcional en producción', 'Primeros usuarios y métricas base'],
  },
  {
    key: 'venture',
    step: '02',
    name: 'Venture Building',
    range: 'Del MVP a una empresa que opera',
    body: 'Entramos como socio constructor: equipo técnico, producto, operación y gobierno. Aportamos la capacidad que una startup temprana todavía no puede contratar.',
    deliver: ['Equipo de producto e ingeniería dedicado', 'Arquitectura lista para crecer', 'Procesos comerciales y operativos', 'Estructura societaria y de gobierno'],
  },
  {
    key: 'aceleracion',
    step: '03',
    name: 'Aceleración',
    range: 'El segundo paso: escalar',
    body: 'Para startups que ya venden y necesitan crecer. Quitamos los cuellos de botella técnicos y comerciales y preparamos la compañía para su siguiente ronda o mercado.',
    deliver: ['Escalabilidad técnica y de equipo', 'Motor de crecimiento y métricas', 'Preparación para inversión', 'Expansión a nuevos mercados'],
  },
]

export const CTO_DOES = [
  {
    title: 'Estrategia tecnológica',
    body: 'Define la arquitectura, el stack y el roadmap técnico alineados con los objetivos del negocio, no con la moda del momento.',
  },
  {
    title: 'Liderazgo del equipo',
    body: 'Contrata, organiza y dirige a desarrolladores internos, freelancers o proveedores. Establece estándares, revisiones y ritmo de entrega.',
  },
  {
    title: 'Decisiones de construir o comprar',
    body: 'Evalúa proveedores, cotizaciones y herramientas con criterio independiente. Evita que pagues de más o te amarres a la solución equivocada.',
  },
  {
    title: 'Riesgo, seguridad y costos',
    body: 'Controla la factura de nube, la deuda técnica, la seguridad de los datos y la continuidad del negocio antes de que se vuelvan una crisis.',
  },
  {
    title: 'Voz técnica ante terceros',
    body: 'Representa a la empresa ante inversionistas, juntas, clientes corporativos y procesos de due diligence.',
  },
  {
    title: 'Traspaso ordenado',
    body: 'Cuando la empresa ya necesita un CTO de tiempo completo, ayuda a definir el perfil, a contratarlo y a entregarle el mando.',
  },
]

export const CTO_PLANS = [
  {
    key: 'advisory',
    name: 'Advisory',
    fraction: 0.1,
    load: '≈ 4 h / semana',
    fit: 'Fundadores que ya tienen equipo o proveedor y necesitan criterio senior para decidir.',
    includes: ['Sesión semanal de dirección', 'Revisión de arquitectura y roadmap', 'Canal directo para decisiones urgentes'],
  },
  {
    key: 'fractional',
    name: 'Fraccional',
    fraction: 0.4,
    load: '≈ 2 días / semana',
    fit: 'Startups y pymes que necesitan un CTO real liderando el equipo, sin el costo de uno de tiempo completo.',
    includes: ['Liderazgo del equipo técnico', 'Roadmap, prioridades y entregas', 'Contratación y evaluación de proveedores', 'Reporte mensual a socios o junta'],
  },
  {
    key: 'interim',
    name: 'Interino',
    fraction: 0.8,
    load: '≈ 4 días / semana',
    fit: 'Empresas en transición: salida del CTO, ronda de inversión, reestructuración o lanzamiento crítico.',
    includes: ['Dirección técnica completa', 'Estabilización de plataforma y equipo', 'Búsqueda y empalme del CTO definitivo'],
  },
]

export const CTO_COMPARE = {
  columns: ['CTO de tiempo completo', 'CTO as a Service', 'Agencia o freelance'],
  rows: [
    ['Costo', 'Salario senior + prestaciones + equity', 'Tarifa mensual según dedicación', 'Por proyecto u hora'],
    ['Tiempo para empezar', 'Meses de búsqueda', 'Días', 'Días'],
    ['Responde por la estrategia', 'Sí', 'Sí', 'No, ejecuta lo que le pidan'],
    ['Independencia de criterio', 'Alta', 'Alta: no depende de venderte horas', 'Baja: gana más si construye más'],
    ['Flexibilidad', 'Baja', 'Sube o baja mes a mes', 'Media'],
    ['Respaldo', 'Una persona', 'Un CTO con todo el equipo Erilaz detrás', 'Variable'],
  ],
}

export const CTO_FAQ = [
  {
    q: '¿Qué significa exactamente “fraccional”?',
    a: 'Que contratas una fracción del tiempo de un CTO senior, no a la persona completa. El rol, la responsabilidad y el nivel son los de un CTO; lo que cambia es la dedicación: unas horas o unos días a la semana, según lo que tu empresa necesite hoy.',
  },
  {
    q: '¿En qué se diferencia de contratar una agencia?',
    a: 'Una agencia ejecuta un alcance. Un CTO fraccional está de tu lado de la mesa: decide qué se construye, con quién y en qué orden, y responde por el resultado. Puede dirigir a tu equipo interno, a un proveedor externo o al equipo de Erilaz.',
  },
  {
    q: '¿Estoy obligado a desarrollar con Grupo Erilaz?',
    a: 'No. El servicio es de dirección tecnológica. Si tiene sentido usar nuestro equipo de ingeniería, se propone de forma transparente y tú decides.',
  },
  {
    q: '¿Cuándo debo pasar a un CTO de tiempo completo?',
    a: 'Cuando la dirección técnica requiera presencia diaria y el negocio pueda sostener el costo. Parte de nuestro trabajo es decirte cuándo llega ese momento y ayudarte a contratarlo.',
  },
  {
    q: '¿Cómo se mide el trabajo?',
    a: 'Con objetivos trimestrales acordados, un roadmap visible y un reporte mensual para socios o junta. Sin cajas negras.',
  },
]

export const VENTURES = [
  { name: 'ProgressPro', kind: 'Startup acompañada' },
  { name: 'Deep0', kind: 'Startup acompañada', href: 'https://deep0.co' },
  { name: 'NidoRaiz', kind: 'Proptech', href: 'https://nidoraiz.co' },
  { name: 'Deplink', kind: 'Fintech', href: 'https://deplink.in' },
  { name: 'Erilaz Platform', kind: 'CRM inmobiliario', href: 'https://erilaz.co' },
  { name: 'Medell.in', kind: 'Ecosistema', href: 'https://medell.in' },
  { name: 'Vivienda Campestre', kind: 'Proptech', href: 'https://viviendacampestre.com' },
  { name: 'Erilaz Cloud', kind: 'Infraestructura', href: 'https://erilaz.cloud' },
  { name: 'Cámara Nacional Inmobiliaria', kind: 'Gremio', href: 'https://camaranacionalinmobiliaria.org' },
]

export const SERVICE_OPTIONS = [
  'Venture Building',
  'Incubación',
  'Aceleración',
  'CTO as a Service',
  'Desarrollo e implementación',
  'Asesoría',
] as const

export const STAGE_OPTIONS = [
  'Idea',
  'MVP en construcción',
  'Producto con primeros clientes',
  'Startup en crecimiento',
  'Empresa establecida',
] as const
