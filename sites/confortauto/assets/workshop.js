/**
 * TODOS LOS DATOS EDITABLES DEL TALLER.
 * Los textos entre [CORCHETES] son marcadores: sustitúyelos antes de enseñar la web.
 */
window.WORKSHOP = {
  name: 'Parches y Ruedas',
  brand: 'Confortauto',
  tagline: 'Neumáticos, pinchazos y mecánica rápida en Gran Canaria',
  address: '[DIRECCIÓN]',
  city: 'Gran Canaria',
  phone: '[TELÉFONO]',        // ej. '928 000 000'
  whatsapp: '[WHATSAPP]',     // ej. '34600000000' (con prefijo, sin +)
  email: '[EMAIL]',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Parches+y+Ruedas+Confortauto+Gran+Canaria', // sustituir por el enlace exacto
  mapsEmbed: '',              // opcional: URL "embed" de Google Maps
  legal: { companyName: '[RAZÓN SOCIAL]', taxId: '[NIF/CIF]' },

  // HORARIO DE EJEMPLO: confirmar con el cliente. days: 0 = domingo … 6 = sábado
  timezone: 'Atlantic/Canary',
  schedule: [
    { label: 'Lunes a viernes', days: [1, 2, 3, 4, 5], ranges: [['08:30', '13:30'], ['15:00', '19:00']] },
    { label: 'Sábado', days: [6], ranges: [['09:00', '13:00']] },
    { label: 'Domingo', days: [0], ranges: [] },
  ],

  symptoms: [
    { id: 'pinchazo', label: 'Pierde aire / Pinchazo', urgency: 'ALTA', time: '20–30 MIN',
      checks: ['Localizar la fuga (prueba de agua)', 'Reparar con parche si es reparable', 'Revisar válvula y llanta', 'Comprobar presión y equilibrado'] },
    { id: 'volante', label: 'El volante vibra o se va de lado', urgency: 'MEDIA', time: '45–60 MIN',
      checks: ['Equilibrado de las 4 ruedas', 'Alineación de dirección (paralelo)', 'Revisión de rótulas y brazos'] },
    { id: 'frenos', label: 'Chillido al frenar', urgency: 'ALTA', time: '40–90 MIN',
      checks: ['Medir espesor de pastillas y discos', 'Revisar pinzas de freno', 'Comprobar líquido de frenos'] },
    { id: 'desgaste', label: 'Ruedas lisas / desgaste raro', urgency: 'MEDIA', time: '30–60 MIN',
      checks: ['Medir profundidad del dibujo', 'Buscar la causa del desgaste irregular', 'Presupuesto cerrado de neumáticos'] },
    { id: 'itv', label: 'Me toca la ITV ya', urgency: 'BAJA', time: '40–60 MIN',
      checks: ['Luces y señalización', 'Frenos y neumáticos', 'Suspensión y puesta a punto'] },
    { id: 'mantenimiento', label: 'Batería / Aceite y filtros', urgency: 'BAJA', time: '30–60 MIN',
      checks: ['Test de batería', 'Cambio de aceite y filtros', 'Escobillas del limpiaparabrisas'] },
  ],

  tireOptions: {
    widths: [155, 165, 175, 185, 195, 205, 215, 225, 235, 245, 255, 265, 275],
    aspects: [30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
    rims: [13, 14, 15, 16, 17, 18, 19, 20],
  },

  // RESEÑAS DE EJEMPLO: sustituir por reseñas reales del cliente.
  reviews: [
    { name: '[NOMBRE CLIENTE]', tag: 'PINCHAZO', text: 'Llegué con una rueda pinchada y salí en menos de media hora. Me explicaron qué había pasado y no me cobraron de más.' },
    { name: '[NOMBRE CLIENTE]', tag: 'NEUMÁTICOS', text: 'Presupuesto claro desde el primer mensaje, con precio por neumático y montaje. Sin sorpresas al pagar.' },
    { name: '[NOMBRE CLIENTE]', tag: 'PRE-ITV', text: 'Me revisaron luces y frenos antes de la ITV y me avisaron de un faro. Pasé a la primera.' },
    { name: '[NOMBRE CLIENTE]', tag: 'MECÁNICA', text: 'Cambio de aceite y pastillas el mismo día. Trato honesto: me enseñaron lo que estaba gastado.' },
  ],
};
