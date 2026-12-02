export const SITE = 'https://appparacafeterias.com';
export const DOMINIO = 'appparacafeterias.com';
export const NOMBRE = 'Taza Llena';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=appparacafeterias.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/nombres-para-cafeteria/', label: 'Nombres' },
  { href: '/menu-de-cafeteria/', label: 'Menú' },
  { href: '/costo-por-taza/', label: 'Costo por taza' },
  { href: '/que-tus-clientes-vuelvan/', label: 'Clientes' },
];

export const HERRAMIENTAS = [
  { href: '/nombres-para-cafeteria/', t: 'Generador de nombres para cafetería', d: 'Elige un estilo, escribe una o dos palabras tuyas y te damos 12 nombres.', cta: 'Genera el nombre de tu café' },
  { href: '/menu-de-cafeteria/', t: 'Armador de menú', d: 'Categorías, productos y precios en tu moneda. Lo imprimes en una hoja.', cta: 'Arma tu menú' },
  { href: '/costo-por-taza/', t: 'Calculadora de costo por taza', d: 'Café, leche, vaso y mano de obra: cuánto te cuesta cada taza y cuánto ganas.', cta: 'Calcula tu taza' },
];

export const GUIAS = [
  { href: '/como-poner-una-cafeteria/', t: 'Cómo poner una cafetería', d: 'Los pasos en orden, del concepto al primer día de caja.' },
  { href: '/plan-de-negocio-cafeteria/', t: 'Plan de negocio para cafetería', d: 'Plantilla por secciones, con preguntas para llenar cada una.' },
  { href: '/equipo-para-cafeteria/', t: 'Equipo para cafetería', d: 'Lista por tamaño de negocio: carrito, cafetería chica y con cocina.' },
  { href: '/cafeteria-de-especialidad/', t: 'Cafetería de especialidad', d: 'Qué la hace distinta y qué cambia en tu barra y en tu menú.' },
  { href: '/que-tus-clientes-vuelvan/', t: 'Que tus clientes vuelvan', d: 'Cómo convertir al que pasó una vez en cliente de todos los días.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
