export const filtrosApps = [
  { id: 'todos', label: 'Todos' },
  { id: 'react', label: 'React' },
  { id: 'wordpress', label: 'WordPress / PHP' },
]

export const apps = [
  {
    id: 'aslo',
    tecnologia: 'react',
    nombre: 'ASLO Auctions',
    url: 'https://asloauctions.com',
    tipo: 'Plataforma SaaS de subastas',
    rol: 'Frontend · integración con backend',
    estado: 'En producción',
    descripcion:
      'Subastas en línea de maquinaria y equipo industrial y tecnológico. Cada lote cierra con su propio reloj, en grupos escalonados, y cada subastador publica en su propio subdominio.',
    logros: [
      'Catálogo y sala de subastas con cierre escalonado por grupos',
      'Ventana anti-sniping: una puja de último segundo extiende el lote',
      'ASLO Pages: subdominio con marca y paleta por subastador',
      'Importador de CSV con IA que propone el mapeo de columnas',
      'Sitio bilingüe inglés y español con modo oscuro',
    ],
    stack: {
      frontend: ['React', 'Vite', 'CSS'],
      backend: ['Node.js', 'API REST'],
    },
    imagen: '/apps/aslo.jpg',
    // video: '/apps/aslo.mp4',
    caso: '',
  },
  {
    id: 'bazar',
    tecnologia: 'wordpress',
    nombre: 'El Bazar de Ángeles',
    url: 'https://elbazardeangeles.com',
    tipo: 'Marketplace multivendedor',
    rol: 'Desarrollo completo · VikingDev',
    estado: 'En producción',
    descripcion:
      'Marketplace para un bazar físico en Tijuana. Varios vendedores publican sus productos, el cliente aparta en línea, elige día y hora de entrega y recoge en el bazar.',
    logros: [
      'Panel de vendedor con tienda propia y aprobación de vendedores',
      'Carrito por vendedor con selección de día y hora de entrega',
      'Pedido enviado al vendedor por WhatsApp con un clic',
      'Cuentas de cliente con favoritos y tiendas seguidas',
    ],
    stack: {
      plataforma: ['WordPress', 'WooCommerce'],
      backend: ['PHP', 'MySQL'],
      frontend: ['JavaScript', 'CSS'],
    },
    imagen: '/apps/bazar.jpg',
    caso: '',
  },
  {
    id: 'favlash-club',
    tecnologia: 'wordpress',
    nombre: 'Club FavLash',
    url: 'https://club.favlash.com',
    tipo: 'Plugin de membresías',
    rol: 'Desarrollo del plugin a medida',
    estado: 'En producción',
    descripcion:
      'Plugin propio para el programa de membresías de un salón de pestañas en Tijuana y San Diego, con niveles, beneficios y portal para cada miembro.',
    logros: [
      'Cuatro niveles de membresía con vigencia y reglas de retoques',
      'Portal de miembro con acceso por celular o correo y PIN',
      'Tarjeta digital con código QR por miembro',
      'Sitio bilingüe español e inglés',
    ],
    stack: {
      plugin: ['PHP', 'WordPress API'],
      frontend: ['JavaScript', 'CSS'],
    },
    imagen: '/apps/favlash-club.jpg',
    caso: '',
  },
  {
    id: 'presave-rsvp',
    tecnologia: 'wordpress',
    nombre: 'Pre Save The Date · RSVP',
    url: 'https://pre-savethedate.com/invitaciones-digitales-rsvp/',
    tipo: 'Sistema de invitaciones y RSVP',
    rol: 'Desarrollo del plugin a medida',
    estado: 'En producción',
    descripcion:
      'Invitaciones digitales para bodas y XV años con confirmación de asistencia y un panel para que los novios o el wedding planner manejen todo el evento.',
    logros: [
      'Lista de invitados con estado: confirmado, pendiente o declinado',
      'Acomodo de mesas arrastrando y soltando, con capacidad por mesa',
      'Panel en tiempo real con check-in de invitados el día del evento',
      'Recordatorios por WhatsApp o Telegram',
    ],
    stack: {
      plugin: ['PHP', 'WordPress API'],
      frontend: ['JavaScript', 'CSS'],
    },
    imagen: '/apps/presave-rsvp.jpg',
    caso: '',
  },
]