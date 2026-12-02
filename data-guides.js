    export const guidesData = [
      {
        id: 'g1',
        title: 'Guía N.º 1: Cableado Estructurado y Normas TIA/EIA-568',
        subject: 'Redes y Telemática',
        specialty: 'Telemática',
        level: '5.º Año',
        teacher: 'Prof. Nahem Blanco',
        updated: 'Hace 2 días',
        summary: 'Estándares de ponchado T568A y T568B, categorías de cable UTP, certificación de puntos de red y topología estrella en laboratorios escolares.',
        objectives: [
          'Identificar el código de colores de las normas T568A y T568B.',
          'Diferenciar cables directos (patch cord) de cables cruzados.',
          'Aplicar criterios de diagnóstico físico en redes LAN institucionales.'
        ],
        contentBody: `
          <h4 class="font-bold text-navy-dark text-base">1. Introducción al Cableado Estructurado</h4>
          <p>El cableado estructurado permite interconectar equipos activos de telecomunicaciones dentro de una edificación mediante estándares internacionales que garantizan interoperabilidad y escalabilidad.</p>
          <div class="bg-sky-50 border border-sky-200 rounded-xl p-3.5 my-2">
            <p class="font-bold text-navy-inst text-xs uppercase mb-1">Esquema rápido Norma T568B (Pin 1 al 8):</p>
            <p class="text-xs font-mono text-slate-800">1. Blanco/Naranja • 2. Naranja • 3. Blanco/Verde • 4. Azul • 5. Blanco/Azul • 6. Verde • 7. Blanco/Marrón • 8. Marrón</p>
          </div>
          <h4 class="font-bold text-navy-dark text-base">2. Actividad Práctica de Repaso</h4>
          <p>Elabora el diagrama lógico de conexión entre el router principal del laboratorio de computación y 12 estaciones de trabajo utilizando un switch de 24 puertos.</p>
        `
      },
      {
        id: 'g2',
        title: 'Guía N.º 2: Arquitectura Web Responsiva y Bases de Datos Relacionales',
        subject: 'Desarrollo Web y Bases de Datos',
        specialty: 'Telemática',
        level: '5.º Año',
        teacher: 'Prof. Nahem Blanco',
        updated: 'Hace 4 días',
        summary: 'Diseño de interfaces adaptativas con HTML5 y CSS, modelado entidad-relación y consultas SQL básicas para entornos educativos.',
        objectives: [
          'Estructurar documentos web semánticos accesibles desde móviles y PC.',
          'Diseñar tablas normalizadas para usuarios, asignaturas y guías.',
          'Ejecutar sentencias SELECT, INSERT y UPDATE con integridad referencial.'
        ],
        contentBody: `
          <h4 class="font-bold text-navy-dark text-base">1. Interfaces Web Adaptativas (Responsive Design)</h4>
          <p>Como señala Pressman (2010), un ambiente web educativo debe integrar utilidad, rendimiento y seguridad mediante interfaces que se adapten a cualquier tamaño de pantalla.</p>
          <div class="bg-slate-900 text-sky-300 rounded-xl p-3.5 my-2 font-mono text-xs overflow-x-auto">
            SELECT id_guia, titulo, especialidad FROM guias_estudio WHERE especialidad = 'Telemática' ORDER BY fecha DESC;
          </div>
          <h4 class="font-bold text-navy-dark text-base">2. Ejercicio de Autoevaluación</h4>
          <p>Define tres entidades principales necesarias para gestionar un repositorio escolar multiusuario y especifica sus llaves primarias y foráneas.</p>
        `
      },
      {
        id: 'g3',
        title: 'Guía N.º 1: Normas de Bioseguridad y Manejo de Muestras Biológicas',
        subject: 'Análisis Clínico y Bioseguridad',
        specialty: 'Asistente de Laboratorio Clínico',
        level: '4.º Año',
        teacher: 'Licda. Carmen Rodríguez',
        updated: 'Hace 3 días',
        summary: 'Protocolos de barrera primaria, clasificación de desechos biológicos, venopunción segura y recepción de muestras en laboratorio.',
        objectives: [
          'Aplicar correctamente los niveles de bioseguridad en el laboratorio escolar.',
          'Identificar los tubos de recolección según el anticoagulante (EDTA, Citrato, Heparina).',
          'Prevenir errores preanalíticos durante el rotulado y transporte de muestras.'
        ],
        contentBody: `
          <h4 class="font-bold text-navy-dark text-base">1. Principios Universales de Bioseguridad</h4>
          <p>Toda muestra biológica debe manipularse como potencialmente infecciosa. El uso de bata cerrada, guantes de nitrilo o látex y protección ocular es obligatorio durante las prácticas.</p>
          <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 my-2">
            <p class="font-bold text-emerald-800 text-xs uppercase mb-1">Código de colores en tubos de extracción:</p>
            <ul class="text-xs text-slate-700 list-disc pl-4 space-y-1">
              <li><strong>Tapa Lila (EDTA):</strong> Hematología completa y frotis sanguíneo.</li>
              <li><strong>Tapa Celeste (Citrato de Sodio):</strong> Pruebas de coagulación (PT, PTT).</li>
              <li><strong>Tapa Roja / Amarilla (Sin anticoagulante / Gel):</strong> Química sanguínea y serología.</li>
            </ul>
          </div>
          <h4 class="font-bold text-navy-dark text-base">2. Actividad de Estudio</h4>
          <p>Describe paso a paso el protocolo de descartado de material punzocortante en guardianes de seguridad.</p>
        `
      },
      {
        id: 'g4',
        title: 'Guía N.º 2: Hematología Básica y Conteo Celular',
        subject: 'Análisis Clínico y Bioseguridad',
        specialty: 'Asistente de Laboratorio Clínico',
        level: '5.º Año',
        teacher: 'Licda. Carmen Rodríguez',
        updated: 'Hace 1 semana',
        summary: 'Morfología de eritrocitos, leucocitos y plaquetas; preparación y tinción de extendidos sanguíneos con colorante de Wright.',
        objectives: [
          'Reconocer los valores de referencia hematológicos en pacientes adultos y pediátricos.',
          'Ejecutar la técnica de extensión en portaobjetos con ángulo de 30° a 45°.',
          'Diferenciar la fórmula leucocitaria relativa al microscopio óptico.'
        ],
        contentBody: `
          <h4 class="font-bold text-navy-dark text-base">1. Serie Roja y Serie Blanca</h4>
          <p>El hemograma constituye una de las pruebas diagnósticas esenciales en el apoyo al bioanalista y al médico tratante para detectar anemias o procesos infecciosos.</p>
          <p>Durante la práctica se evaluará la calidad del frotis: cabeza, cuerpo y cola bien diferenciados sin estrías.</p>
        `
      },
      {
        id: 'g5',
        title: 'Guía N.º 1: Ondas Electromagnéticas y Transmisión de Señales',
        subject: 'Matemáticas y Física Aplicada',
        specialty: 'Media General',
        level: '4.º Año',
        teacher: 'Prof. Luis Mendoza',
        updated: 'Hace 5 días',
        summary: 'Frecuencia, longitud de onda, amplitud, espectro electromagnético y atenuación de señales en medios guiados y no guiados.',
        objectives: [
          'Calcular la longitud de onda a partir de la frecuencia y velocidad de propagación.',
          'Relacionar los conceptos de ondas con redes Wi-Fi y fibra óptica.',
          'Resolver problemas aplicados de decibelios y ganancia de señal.'
        ],
        contentBody: `
          <h4 class="font-bold text-navy-dark text-base">1. Relación Fundamental de Onda</h4>
          <p>Toda onda periódica cumple con la ecuación <strong>v = λ · f</strong>, donde <em>v</em> es la velocidad de propagación, <em>λ</em> la longitud de onda y <em>f</em> la frecuencia en Hertz (Hz).</p>
          <p>En telecomunicaciones, las bandas de 2.4 GHz y 5 GHz presentan distintos comportamientos de alcance y penetración frente a obstáculos físicos.</p>
        `
      },
      {
        id: 'g6',
        title: 'Guía N.º 3: Seguridad Informática y Protección de Activos Digitales',
        subject: 'Redes y Telemática',
        specialty: 'Telemática',
        level: '4.º Año',
        teacher: 'Prof. Nahem Blanco',
        updated: 'Hace 6 días',
        summary: 'Principios de confidencialidad, integridad y disponibilidad (Tríada CIA), respaldo de datos y marco legal venezolano.',
        objectives: [
          'Aplicar políticas de contraseñas robustas y control de acceso por roles.',
          'Analizar la Ley Especial Contra los Delitos Informáticos (Arts. 1 y 6).',
          'Diseñar un plan preventivo de copias de seguridad institucionales.'
        ],
        contentBody: `
          <h4 class="font-bold text-navy-dark text-base">1. Tríada de la Ciberseguridad</h4>
          <p>Todo sistema de información institucional debe resguardar la <strong>Confidencialidad</strong> (solo usuarios autorizados), la <strong>Integridad</strong> (datos sin alteraciones indebidas) y la <strong>Disponibilidad</strong> (acceso continuo cuando se requiera).</p>
        `
      }
    ];
