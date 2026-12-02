    // -----------------------------------------------------------------------
    // 1. BASE DE DATOS DEL ENTORNO VIRTUAL DE APRENDIZAJE
    // -----------------------------------------------------------------------
    export const subjectsData = [
      {
        id: 'redes',
        title: 'Redes y Telemática',
        subtitle: 'Protocolos, topologías, cableado estructurado',
        specialty: 'Telemática',
        progress: 85,
        accentColor: '#1b5280',
        barColor: 'bg-navy-inst',
        icon: `<svg class="w-10 h-10 text-navy-inst" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="6" rx="1.5" stroke-width="2"/>
                <rect x="3" y="14" width="18" height="6" rx="1.5" stroke-width="2"/>
                <circle cx="7" cy="7" r="1" fill="currentColor"/>
                <circle cx="7" cy="17" r="1" fill="currentColor"/>
                <path stroke-linecap="round" stroke-width="2" d="M12 10v4"/>
               </svg>`
      },
      {
        id: 'web',
        title: 'Desarrollo Web y Bases de Datos',
        subtitle: 'HTML5, CSS3, JavaScript, SQL',
        specialty: 'Telemática',
        progress: 90,
        accentColor: '#1d8299',
        barColor: 'bg-navy-turq',
        icon: `<svg class="w-10 h-10 text-navy-turq" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="2" stroke-width="2"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10l-2 2 2 2m8-4l2 2-2 2m-5 1l2-6"/>
               </svg>`
      },
      {
        id: 'lab',
        title: 'Análisis Clínico y Bioseguridad',
        subtitle: 'Muestras biológicas, hematología, normas',
        specialty: 'Asistente de Laboratorio Clínico',
        progress: 75,
        accentColor: '#10b981',
        barColor: 'bg-emerald-600',
        icon: `<svg class="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3h6m-5 0v5.5L5.5 16A2.5 2.5 0 007.6 20h8.8a2.5 2.5 0 002.1-4L14 8.5V3"/>
                <path stroke-linecap="round" stroke-width="2" d="M7.5 15h9"/>
               </svg>`
      },
      {
        id: 'mates',
        title: 'Matemáticas y Física Aplicada',
        subtitle: 'Cálculo, ondas, electrónica básica',
        specialty: 'Media General',
        progress: 65,
        accentColor: '#e07a35',
        barColor: 'bg-accent-orange',
        icon: `<svg class="w-10 h-10 text-accent-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="2.5" fill="currentColor"/>
                <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" stroke-width="1.8"/>
                <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" stroke-width="1.8"/>
                <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" stroke-width="1.8"/>
               </svg>`
      }
    ];
