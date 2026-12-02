    import {
      evaluationPlansData,
      booksData,
      studyResourcesData,
      glossaryData
    } from './data-content.js';
    import { showToast } from './notifications.js';

    // 6. PLANES DE EVALUACIÓN
    // -----------------------------------------------------------------------
    let currentPlanFilter = 'Todas';

    export function filterPlans(specialty) {
      currentPlanFilter = specialty;
      document.querySelectorAll('.plan-filter-btn').forEach(btn => {
        if (btn.dataset.planFilter === specialty) {
          btn.className = 'plan-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-navy-dark text-white';
        } else {
          btn.className = 'plan-filter-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
        }
      });
      renderPlansTable();
    }

    export function renderPlansTable() {
      const tbody = document.getElementById('plans-table-body');
      const filtered = currentPlanFilter === 'Todas'
        ? evaluationPlansData
        : evaluationPlansData.filter(p => p.specialty === currentPlanFilter);

      tbody.innerHTML = filtered.map(plan => `
        <tr class="hover:bg-slate-50 transition">
          <td class="py-3.5 px-4">
            <p class="font-bold text-navy-dark">${plan.subject}</p>
            <span class="text-[11px] text-slate-500">${plan.specialty}</span>
          </td>
          <td class="py-3.5 px-4 text-slate-700 font-medium">${plan.topic}</td>
          <td class="py-3.5 px-4 text-slate-600 text-xs">${plan.strategy}</td>
          <td class="py-3.5 px-4 font-semibold text-navy-inst text-xs whitespace-nowrap">${plan.date}</td>
          <td class="py-3.5 px-4 text-center font-extrabold text-navy-dark">${plan.weight}</td>
          <td class="py-3.5 px-4 text-center">
            <span class="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${plan.status === 'Próxima' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
              ${plan.status}
            </span>
          </td>
        </tr>
      `).join('');
    }

    // -----------------------------------------------------------------------
    // 7. BIBLIOTECA DIGITAL (LIBROS)
    // -----------------------------------------------------------------------
    export function renderBooksView() {
      const cat = document.getElementById('books-category-filter').value;
      const grid = document.getElementById('books-grid');
      const filtered = cat === 'Todas' ? booksData : booksData.filter(b => b.category === cat);

      grid.innerHTML = filtered.map(book => `
        <div class="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200/80 overflow-hidden flex flex-col justify-between transition">
          <div>
            <!-- Portada tipográfica limpia -->
            <div class="bg-gradient-to-br ${book.color} p-5 text-white h-36 flex flex-col justify-between">
              <span class="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full self-start">
                ${book.category === 'Asistente de Laboratorio Clínico' ? 'Laboratorio Clínico' : book.category}
              </span>
              <h3 class="text-sm font-extrabold leading-snug line-clamp-2">${book.title}</h3>
            </div>
            <div class="p-4">
              <p class="text-xs font-bold text-slate-700">${book.author}</p>
              <p class="text-[11px] text-slate-400 mb-2">${book.pages} • ${book.year}</p>
              <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed">${book.desc}</p>
            </div>
          </div>
          <div class="px-4 pb-4">
            <button onclick="openBookModal('${book.id}')" class="w-full bg-slate-100 hover:bg-navy-inst hover:text-white text-navy-dark font-bold text-xs py-2 rounded-xl transition">
              Consultar Ficha y Lectura
            </button>
          </div>
        </div>
      `).join('');
    }

    // -----------------------------------------------------------------------
    // 8. MATERIAL DE ESTUDIO Y GLOSARIO TÉCNICO
    // -----------------------------------------------------------------------
    export function switchMaterialSubtab(subtab) {
      const btnRec = document.getElementById('subtab-recursos');
      const btnGlo = document.getElementById('subtab-glosario');
      const panelRec = document.getElementById('material-recursos-panel');
      const panelGlo = document.getElementById('material-glosario-panel');

      if (subtab === 'recursos') {
        btnRec.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-navy-dark shadow-xs transition';
        btnGlo.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-navy-dark transition';
        panelRec.classList.remove('hidden');
        panelGlo.classList.add('hidden');
      } else {
        btnGlo.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-navy-dark shadow-xs transition';
        btnRec.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-navy-dark transition';
        panelGlo.classList.remove('hidden');
        panelRec.classList.add('hidden');
      }
    }

    export function renderStudyResources() {
      const panel = document.getElementById('material-recursos-panel');
      panel.innerHTML = studyResourcesData.map(res => `
        <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-navy-inst">${res.category}</span>
              <span class="text-[11px] font-semibold text-accent-orange">${res.type}</span>
            </div>
            <h3 class="text-base font-extrabold text-navy-dark">${res.title}</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${res.desc}</p>
          </div>
          <button onclick="showToast('Abriendo recurso: ${res.title}')" class="self-start text-xs font-bold text-navy-turq hover:text-navy-dark pt-1">
            Visualizar esquema →
          </button>
        </div>
      `).join('');
    }

    export function renderGlossary(query = '') {
      const grid = document.getElementById('glossary-grid');
      const q = query.trim().toLowerCase();
      const filtered = glossaryData.filter(item =>
        item.term.toLowerCase().includes(q) || item.def.toLowerCase().includes(q)
      );

      grid.innerHTML = filtered.map(item => `
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80">
          <div class="flex items-center gap-2 mb-1.5">
            <span class="w-6 h-6 rounded-lg bg-navy-inst text-white text-xs font-extrabold flex items-center justify-center">
              ${item.term.charAt(0)}
            </span>
            <h4 class="text-sm sm:text-base font-extrabold text-navy-dark">${item.term}</h4>
          </div>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${item.def}</p>
        </div>
      `).join('');
    }

