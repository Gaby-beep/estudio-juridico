// Editen este archivo para cambiar textos, datos de contacto, áreas de práctica, etc.
// No hace falta tocar los componentes para actualizar contenido.

export const studio = {
  name: 'Estudio Jurídico',
  tagline: 'Defendiendo tus derechos con compromiso y ética',
  description:
    'Especialistas en derecho civil, familia, laboral y penal. Acompañamos a nuestros clientes con compromiso, responsabilidad y transparencia.',
}

export const values = [
  {
    id: 'profesionalismo',
    icon: 'ti-award',
    title: 'Profesionalismo',
    description: 'Servicios de alta calidad',
    link: '#equipo',
  },
  {
    id: 'confianza',
    icon: 'ti-shield-check',
    title: 'Confianza',
    description: 'Confidencialidad garantizada',
    link: '#valor-confianza',
  },
  {
    id: 'compromiso',
    icon: 'ti-heart-handshake',
    title: 'Compromiso',
    description: 'Dedicación total a tu caso',
    link: '#valor-compromiso',
  },
]

export const lawyers = [
  {
    id: 1,
    name: 'Michelle Nicole Abecassis',
    title: 'Especialista en Derecho Civil y Familia',
    bio: 'Licenciada en Derecho — Universidad de Buenos Aires (UBA). Especialización en Derecho Civil y en Derecho de Familia. Amplia experiencia en asesoramiento legal integral.',
    photo: '/equipo/michelle.jpg',
  },
  {
    id: 2,
    name: 'Romina Cabrera',
    title: 'Especialista en Derecho Laboral',
    bio: 'Licenciada en Derecho — Universidad de Buenos Aires (UBA). Especialización en Derecho Laboral. Experta en derecho familiar y asesoría laboral empresarial.',
    photo: '/equipo/romina.jpg',
  },
]

export const practiceAreas = [
  {
    id: 'civil',
    icon: 'ti-home',
    title: 'Derecho Civil',
    description: 'Contratos, sucesiones y responsabilidad civil.',
  },
  {
    id: 'familia',
    icon: 'ti-users',
    title: 'Derecho de Familia',
    description: 'Divorcios, custodia y alimentos.',
  },
  {
    id: 'comercial',
    icon: 'ti-building',
    title: 'Asesoría Empresarial',
    description: 'Constitución y asesoramiento legal.',
  },
]

export const contact = {
  email: 'info@estudioabogados.com',
  phone: '+54 11 3190-0967',
  whatsappNumber: '5491131900967', // sin espacios ni símbolos, con código de país
  whatsappMessage: 'Hola, quisiera hacer una consulta legal.',
  address: 'Dirección del estudio, Buenos Aires',
  // SEGURIDAD: reemplazá este email por el hash que genera formsubmit.co
  // Pasos: 1) Enviá un form de prueba a tu email real  2) Formsubmit te manda el hash
  // 3) Usá ese hash en lugar del email: formEndpoint: 'https://formsubmit.co/HASH_AQUI'
  formEndpoint: 'https://formsubmit.co/info@estudioabogados.com',
  schedulingEndpoint: 'https://formsubmit.co/info@estudioabogados.com',
}
