    // 11. BUSCADOR GLOBAL EN TIEMPO REAL
    import { guidesData } from './data-guides.js';
    import { booksData, glossaryData } from './data-content.js';

    // -----------------------------------------------------------------------
    export function handleGlobalSearch(rawQuery) {
      const query = rawQuery.trim().toLowerCase();
      const banner = document.getElementById('search-results-banner');
      const clearBtn = document.getElementById('clear-search-btn');
      const grid = document.getElementById('search-results-grid');

      if (!query) {
        banner.classList.add('hidden');
        clearBtn.classList.add('hidden');
        return;
      }

      clearBtn.classList.remove('hidden');
      banner.classList.remove('hidden');
      document.getElementById('search-query-label').textContent = `“${rawQuery}”`;

      const results = [];

      // Buscar en guías
      guidesData.forEach(g => {
        if (g.title.toLowerCase().includes(query) || g.summary.toLowerCase().includes(query) || g.subject.toLowerCase().includes(query)) {
          results.push({
            type: 'Guía Didáctica',
            title: g.title,
            desc: g.summary,
            action: `openGuideModal('${g.id}')`
          });
        }
      });

      // Buscar en libros
      booksData.forEach(b => {
        if (b.title.toLowerCase().includes(query) || b.desc.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)) {
          results.push({
            type: 'Libro Digital',
            title: b.title,
            desc: b.desc,
            action: `openBookModal('${b.id}')`
          });
        }
      });

      // Buscar en glosario
      glossaryData.forEach(gl => {
        if (gl.term.toLowerCase().includes(query) || gl.def.toLowerCase().includes(query)) {
          results.push({
            type: 'Glosario Técnico',
            title: gl.term,
            desc: gl.def,
            action: `navigateTo('material', 'glosario')`
          });
        }
      });

      document.getElementById('search-count-label').textContent = `${results.length} coincidencia(s) encontrada(s) en el entorno virtual`;

      if (results.length === 0) {
        grid.innerHTML = `<p class="col-span-full text-xs text-slate-500 py-2">No se hallaron recursos exactos. Intenta con palabras como: <em>Telemática, Laboratorio, SQL, Bioseguridad, Redes</em>.</p>`;
      } else {
        grid.innerHTML = results.map(r => `
          <div onclick="${r.action}" class="p-3.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 cursor-pointer transition">
            <span class="text-[10px] font-bold uppercase text-accent-orange">${r.type}</span>
            <h4 class="text-sm font-bold text-navy-dark mt-0.5 line-clamp-1">${r.title}</h4>
            <p class="text-xs text-slate-600 mt-1 line-clamp-2">${r.desc}</p>
          </div>
        `).join('');
      }
    }

    export function clearGlobalSearch() {
      const input = document.getElementById('global-search');
      input.value = '';
      document.getElementById('search-results-banner').classList.add('hidden');
      document.getElementById('clear-search-btn').classList.add('hidden');
    }

  
