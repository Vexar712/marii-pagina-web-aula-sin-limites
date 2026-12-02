    export const evaluationPlansData = [
      { subject: 'Redes y Telemática', specialty: 'Telemática', topic: 'Ponchado de cable UTP y topología LAN', strategy: 'Taller Práctico de Laboratorio', date: '12/11/2026', weight: '25%', status: 'Próxima' },
      { subject: 'Desarrollo Web y Bases de Datos', specialty: 'Telemática', topic: 'Prototipo Entorno Virtual Aula Sin Límites', strategy: 'Proyecto Socio Productivo', date: '18/11/2026', weight: '30%', status: 'Próxima' },
      { subject: 'Análisis Clínico y Bioseguridad', specialty: 'Asistente de Laboratorio Clínico', topic: 'Protocolo de venopunción y bioseguridad', strategy: 'Práctica Evaluada en Lab.', date: '14/11/2026', weight: '25%', status: 'Próxima' },
      { subject: 'Análisis Clínico y Bioseguridad', specialty: 'Asistente de Laboratorio Clínico', topic: 'Frotis sanguíneo y tinción de Wright', strategy: 'Informe y Observación Directa', date: '04/11/2026', weight: '20%', status: 'Evaluada' },
      { subject: 'Matemáticas y Física Aplicada', specialty: 'Media General', topic: 'Ondas electromagnéticas y frecuencia', strategy: 'Resolución de Problemas', date: '20/11/2026', weight: '20%', status: 'Próxima' },
      { subject: 'Redes y Telemática', specialty: 'Telemática', topic: 'Modelo OSI y direccionamiento IPv4', strategy: 'Prueba Escrita y Simulación', date: '28/10/2026', weight: '20%', status: 'Evaluada' }
    ];

    export const booksData = [
      { id: 'b1', title: 'Redes de Computadoras: Enfoque Descendente', author: 'J. Kurose & K. Ross', category: 'Telemática', pages: '312 págs.', year: 'Edición Digital', color: 'from-navy-dark to-navy-inst', desc: 'Manual fundamental sobre protocolos TCP/IP, capa de aplicación, enrutamiento y redes inalámbricas.' },
      { id: 'b2', title: 'Fundamentos de Bases de Datos y SQL', author: 'A. Silberschatz', category: 'Telemática', pages: '248 págs.', year: 'Edición Digital', color: 'from-navy-inst to-navy-turq', desc: 'Modelado entidad-relación, normalización de tablas y diseño de consultas estructuradas.' },
      { id: 'b3', title: 'Manual de Bioseguridad en el Laboratorio Clínico', author: 'OMS / OPS', category: 'Asistente de Laboratorio Clínico', pages: '196 págs.', year: 'Edición Digital', color: 'from-emerald-700 to-teal-600', desc: 'Normativas internacionales de contención biológica, manejo de muestras y prevención de riesgos.' },
      { id: 'b4', title: 'Hematología Clínica: Guía Práctica de Diagnóstico', author: 'B. Rodak', category: 'Asistente de Laboratorio Clínico', pages: '280 págs.', year: 'Edición Digital', color: 'from-teal-700 to-cyan-700', desc: 'Atlas visual de morfología celular, hemostasia y procedimientos de análisis hematológico.' },
      { id: 'b5', title: 'Física para Ciencias e Ingeniería (Ondas y Óptica)', author: 'R. Serway', category: 'Ciencias Básicas', pages: '220 págs.', year: 'Edición Digital', color: 'from-orange-600 to-amber-600', desc: 'Ejercicios resueltos de movimiento ondulatorio, electromagnetismo y propagación de señales.' },
      { id: 'b6', title: 'Ingeniería del Software: Un Enfoque Práctico', author: 'R. Pressman', category: 'Telemática', pages: '340 págs.', year: 'Edición Digital', color: 'from-slate-800 to-navy-dark', desc: 'Ciclo de vida del desarrollo de software, arquitectura web y aseguramiento de calidad.' }
    ];

    export const studyResourcesData = [
      { title: 'Diagrama Comparativo: Normas T568A vs T568B', category: 'Telemática', type: 'Infografía Técnica', desc: 'Esquema visual de pines RJ45 para cableado directo y cruzado.' },
      { title: 'Plantilla SQL: Estructura de Base de Datos Escolar', category: 'Telemática', type: 'Script .SQL', desc: 'Modelo relacional listo para importar en sistemas gestores libres.' },
      { title: 'Tabla de Tubos de Recolección y Anticoagulantes', category: 'Laboratorio Clínico', type: 'Ficha Rápida', desc: 'Orden de llenado de tubos y pruebas compatibles por color de tapa.' },
      { title: 'Checklist de Bioseguridad Pre-Práctica', category: 'Laboratorio Clínico', type: 'Protocolo', desc: 'Verificación de equipo de protección personal antes de ingresar al laboratorio.' },
      { title: 'Formulario de Ondas y Telecomunicaciones', category: 'Media General', type: 'Resumen', desc: 'Ecuaciones de frecuencia, período, velocidad de propagación y decibelios.' },
      { title: 'Guía Rápida de Comandos Básicos de Red (CLI)', category: 'Telemática', type: 'Tutorial', desc: 'Uso de ping, tracert, ipconfig y netstat para diagnóstico de conectividad.' }
    ];

    export const glossaryData = [
      { term: 'Asincrónica', def: 'Modalidad de interacción y transmisión de información en la que los participantes no necesitan coincidir al mismo tiempo para enviar o recibir mensajes, accediendo a su propio ritmo.' },
      { term: 'Bases de datos', def: 'Colección organizada y estructurada de datos interrelacionados almacenados sistemáticamente en un soporte digital bajo un esquema lógico definido.' },
      { term: 'Ciberseguridad', def: 'Disciplina dedicada a la protección de sistemas digitales, redes, dispositivos y datos frente a amenazas, intrusiones o accesos no autorizados.' },
      { term: 'Cohesión', def: 'Grado de unión, integración y correspondencia interna entre los elementos o participantes de un sistema o comunidad educativa.' },
      { term: 'Diseño digital', def: 'Disciplina creativa dedicada a concebir y estructurar interfaces, experiencias y contenidos visuales adaptados a pantallas y medios electrónicos.' },
      { term: 'Entorno virtual', def: 'Espacio simulado construido mediante software que recrea aulas o plataformas digitales de trabajo colaborativo sin depender de un espacio físico.' },
      { term: 'Gremios productivos', def: 'Agrupaciones o corporaciones de una misma rama económica o industrial que articulan cooperación, capacitación y vinculación laboral.' },
      { term: 'Hardware', def: 'Conjunto de componentes físicos, tangibles y materiales que integran un sistema informático o electrónico (circuitos, procesadores, memorias).' },
      { term: 'Ineludible', def: 'Condición o deber que no puede eludirse ni omitirse por necesidad lógica o realidad institucional.' },
      { term: 'Interoperabilidad de servicios', def: 'Capacidad que tienen distintos sistemas y plataformas tecnológicas para comunicarse e intercambiar información de manera coordinada.' },
      { term: 'Mercantilización', def: 'Proceso mediante el cual bienes, servicios o saberes pasan a intercambiarse principalmente en función de su valor comercial y lucro.' },
      { term: 'Multiplataforma', def: 'Atributo de un sistema o aplicación diseñado para funcionar de manera operativa y coherente en distintos dispositivos y sistemas operativos.' },
      { term: 'Multiusuario', def: 'Sistema informático capaz de atender y gestionar simultáneamente las sesiones y permisos de múltiples usuarios concurrentes.' },
      { term: 'Nube', def: 'Modelo de acceso bajo demanda a recursos computacionales compartidos (servidores, almacenamiento y aplicaciones) a través de Internet.' },
      { term: 'Perfil profesional', def: 'Conjunto definido de conocimientos, habilidades, destrezas y competencias que capacitan a un egresado técnico para desempeñarse con solvencia.' },
      { term: 'Protocolos de conexión asincrónica', def: 'Reglas de comunicación donde la transmisión de datos incorpora marcas de inicio y fin sin exigir sincronización estricta de reloj.' },
      { term: 'Protocolos de conexión sincrónica', def: 'Reglas de comunicación donde el envío y recepción de datos se realizan de forma coordinada mediante una señal de temporización compartida.' },
      { term: 'Teleeducación', def: 'Modalidad de enseñanza mediada por redes telemáticas y plataformas digitales que garantiza la continuidad formativa a distancia o híbrida.' },
      { term: 'Telemática', def: 'Disciplina científica y tecnológica que integra las telecomunicaciones y la informática para el envío, procesamiento y gestión de información a distancia.' },
      { term: 'Web', def: 'Sistema de información distribuido accesible mediante Internet que interconecta documentos y aplicaciones a través de protocolos estándar.' }
    ];

    export let forumThreads = [
      {
        id: 'f1',
        author: 'Marianny Biaggi • 5.º Año Telemática',
        subject: 'Redes y Telemática',
        time: 'Hoy, 8:45 AM',
        title: '¿Cuándo se utiliza cable cruzado frente a cable directo en las prácticas?',
        body: 'Hola compañeros, repasando la Guía N.º 1 quería confirmar en qué casos específicos del laboratorio seguimos usando el estándar cruzado (T568A en un extremo y T568B en el otro).',
        replies: [
          { author: 'Prof. Nahem Blanco (Docente)', text: 'Excelente pregunta. El cable cruzado se utiliza para conectar dispositivos de la misma capa (por ejemplo, PC a PC o Switch a Switch antiguo sin Auto-MDIX). Para PC a Switch usamos directo.' }
        ]
      },
      {
        id: 'f2',
        author: 'Hillary Solano • 5.º Año Telemática',
        subject: 'Desarrollo Web y Bases de Datos',
        time: 'Ayer, 3:20 PM',
        title: 'Aporte: Estructura de carpetas para el proyecto Aula Sin Límites',
        body: 'Comparto la recomendación de mantener las hojas de estilo y scripts organizados por módulos para facilitar el mantenimiento de las próximas promociones.',
        replies: []
      },
      {
        id: 'f3',
        author: 'Valeria Paredes • 4.º Año Lab. Clínico',
        subject: 'Análisis Clínico y Bioseguridad',
        time: 'Hace 2 días',
        title: 'Duda sobre el orden de llenado de tubos en extracción múltiple',
        body: '¿Alguien me recuerda si el tubo tapa celeste (citrato) va antes o después del tubo tapa lila (EDTA)?',
        replies: [
          { author: 'Licda. Carmen Rodríguez (Docente)', text: 'Siempre va primero el tubo tapa celeste (citrato) y luego los tubos con suero y EDTA, para evitar contaminación entre aditivos que alteren los tiempos de coagulación.' }
        ]
      }
    ];

    export const announcementsData = [
      {
        badge: 'Coordinación Media Técnica',
        badgeColor: 'bg-accent-orange text-white',
        date: '02 de Diciembre, 2026',
        title: 'Entrega de Proyecto Socio Productivo (Fase II) y Validación del Entorno Virtual',
        body: 'Se informa a los estudiantes de 5.º Año de Telemática que la presentación del prototipo funcional “Aula Sin Límites” se realizará en el Laboratorio de Computación del plantel.'
      },
      {
        badge: 'Laboratorio Clínico',
        badgeColor: 'bg-emerald-600 text-white',
        date: '30 de Noviembre, 2026',
        title: 'Normativa de Ingreso a Prácticas de Hematología y Bioseguridad',
        body: 'Para todas las sesiones prácticas en el laboratorio clínico es indispensable portar bata blanca manga larga, guantes descartables y haber leído previamente la Guía N.º 1 disponible en este portal.'
      },
      {
        badge: 'Gestión Académica',
        badgeColor: 'bg-navy-inst text-white',
        date: '27 de Noviembre, 2026',
        title: 'Sustitución progresiva de guías impresas por el repositorio digital institucional',
        body: 'Con el objetivo de apoyar la economía familiar y reducir el consumo de papel, todo el material didáctico del Lapso I se encuentra centralizado en la pestaña GUÍAS.'
      },
      {
        badge: 'Soporte Telemático',
        badgeColor: 'bg-navy-turq text-white',
        date: '25 de Noviembre, 2026',
        title: 'Acceso libre desde equipos del plantel y dispositivos móviles',
        body: 'La interfaz de Aula Sin Límites ha sido optimizada para bajo consumo de datos móviles y compatibilidad total con los navegadores de las aulas de informática.'
      }
    ];

