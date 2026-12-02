    import { renderGuidesView } from './home-guides.js';
    import { switchMaterialSubtab } from './academic-resources.js';

    // 2. ESTADO DE NAVEGACIÓN Y RENDERIZADO
    // -----------------------------------------------------------------------
    let currentTab = 'inicio';
    let currentHeroSlide = 0;

    export function navigateTo(tabName, option = null) {
      currentTab = tabName;

      // Ocultar búsqueda global si estaba abierta
      document.getElementById('search-results-banner').classList.add('hidden');

      // Actualizar botones de navegación superior
      document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.tab === tabName) {
          btn.classList.add('bg-accent-orange', 'font-bold');
          btn.classList.remove('hover:bg-navy-dark/60', 'font-semibold');
        } else {
          btn.classList.remove('bg-accent-orange', 'font-bold');
          btn.classList.add('hover:bg-navy-dark/60', 'font-semibold');
        }
      });

      // Mostrar la sección correspondiente
      document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));
      const targetView = document.getElementById(`view-${tabName}`);
      if (targetView) {
        targetView.classList.remove('hidden');
      }

      // Acciones específicas al navegar
      if (tabName === 'guias' && option) {
        const select = document.getElementById('guides-specialty-filter');
        if (select) {
          select.value = option;
          renderGuidesView();
        }
      }
      if (tabName === 'material' && option === 'glosario') {
        switchMaterialSubtab('glosario');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // -----------------------------------------------------------------------
    // 3. CARRUSEL DEL BANNER PRINCIPAL (HERO)
    // -----------------------------------------------------------------------
    export function setHeroSlide(index) {
      currentHeroSlide = index;
      const slides = document.querySelectorAll('.hero-slide');
      const dots = document.querySelectorAll('.hero-dot');

      slides.forEach((slide, i) => {
        slide.classList.toggle('hidden', i !== index);
      });

      dots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.remove('w-2.5', 'h-2.5', 'bg-slate-400/60');
          dot.classList.add('w-3', 'h-3', 'bg-accent-orange');
        } else {
          dot.classList.remove('w-3', 'h-3', 'bg-accent-orange');
          dot.classList.add('w-2.5', 'h-2.5', 'bg-slate-400/60');
        }
      });
    }

    // Avance automático suave cada 7 segundos
    setInterval(() => {
      if (currentTab === 'inicio') {
        setHeroSlide((currentHeroSlide + 1) % 3);
      }
    }, 7000);

