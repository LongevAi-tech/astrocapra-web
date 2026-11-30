/* CAPRA · datos del sitio. build.py cambia hola@astrocapra.com y astrocapra.com al publicar. */
export const SITE = {
  correo: 'hola@astrocapra.com',
  dominio: 'astrocapra.com',
  // Lanzamiento de la app: martes 9 de marzo de 2027, 14:53 h del centro de México (UTC-6, sin horario de verano).
  lanzamiento: Date.UTC(2027, 2, 9, 20, 53),
};

/* Correo para solicitar la membresía: asunto «Subscription Request» y cuerpo ya escrito.
   Con plan (botones de cada plan) el asunto y el cuerpo ya lo traen. */
export const solicitud = (plan, precio) => [
  'Subscription Request · CAPRA' + (plan ? ' ' + plan : ''),
  'Hola, equipo CAPRA:\n\n' +
  'Quiero solicitar mi membresía.\n\n' +
  'Plan: ' + (plan ? plan + (precio ? ' (' + precio + ' USD al mes)' : '') : 'Founder, Advisor o Holding') + '\n' +
  'Pago: mensual o anual\n\n' +
  'MIS DATOS\nNombre:\nEmpresa:\nCargo:\n\n' +
  'PARA MIS LECTURAS (opcional)\nMi fecha, hora y ciudad de nacimiento:\nFecha, hora y ciudad de fundación de mi empresa:\n\n' +
  'DUDAS SOBRE OTROS SERVICIOS O PRODUCTOS DE CAPRA\n(escríbelas aquí)\n\n' +
  'Gracias.',
];

/* Correos que abre cada botón: [asunto, cuerpo] */
export const MAIL = {
  suscribir: solicitud(),
  avisame: ['Avísame cuando salga la app de CAPRA', 'Hola, quiero que me avisen cuando salga la app.\n\nNombre:\nEmpresa:\n'],
  sesion: ['Sesión 1:1 con un astrólogo', 'Hola, me interesa una sesión 1:1 para profundizar en:\n\nNombre:\nEmpresa:\n'],
  contacto: ['Contacto · CAPRA', 'Hola:\n\n'],
};

export const mailto = (subject, body) => 'mailto:' + SITE.correo + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body || '');
