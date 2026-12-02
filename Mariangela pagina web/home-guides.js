    import { subjectsData } from './data-courses.js';
    import { guidesData } from './data-guides.js';
    import { booksData } from './data-content.js';
    import { showToast } from './notifications.js';

    // 4. RENDERIZADO DE INICIO: MIS MATERIAS Y GUÍAS RECIENTES
    // -----------------------------------------------------------------------
    let currentHomeSpecFilter = 'Todas';

    export function filterHomeSubjects(specialty) {
      currentHomeSpecFilter = specialty;
      document.querySelectorAll('.spec-pill').forEach(btn => {
        if (btn.dataset.spec === specialty) {
          btn.className = 'spec-pill px-3 py-1.5 rounded-xl text-xs font-bold bg-navy-dark text-white shadow-xs transition';
        } else {
          btn.className = 'spec-pill px-3 py-1.5 rounded-xl text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition';
        }
      });
      renderSubjectsGrid();
    }

    export function renderSubjectsGrid() {
      const container = document.getElementById('subjects-grid');
      const filtered = currentHomeSpecFilter === 'Todas'
        ? subjectsData
        : subjectsData.filter(s => s.specialty === currentHomeSpecFilter);

      container.innerHTML = filtered.map(subj => `
        <div onclick="navigateTo('guias', '${subj.specialty}')" class="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md border border-slate-200/80 transition cursor-pointer flex flex-col justify-between group relative overflow-hidden">
          <div class="h-1.5 w-full absolute top-0 left-0" style="background-color: ${subj.accentColor}"></div>
          <div class="flex flex-col items-center text-center pt-2">
            <div class="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-3 group-hover:scale-105 transition">
              ${subj.icon}
            </div>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 mb-1.5">
              ${subj.specialty === 'Asistente de Laboratorio Clínico' ? 'Lab. Clínico' : subj.specialty}
            </span>
            <h4 class="text-sm font-extrabold text-navy-dark leading-snug group-hover:text-navy-inst">
              ${subj.title}
            </h4>
            <p class="text-xs text-slate-500 mt-1 line-clamp-2">
              ${subj.subtitle}
            </p>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100">
            <div class="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1">
              <span>${subj.progress}% Progreso</span>
              <span class="text-navy-turq group-hover:underline">Abrir guías →</span>
            </div>
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="${subj.barColor} h-full rounded-full transition-all duration-500" style="width: ${subj.progress}%"></div>
            </div>
          </div>
        </div>
      `).join('');
    }

    export function renderHomeRecentGuides() {
      const container = document.getElementById('home-recent-guides');
      container.innerHTML = guidesData.slice(0, 4).map(guide => `
        <div class="p-3.5 rounded-xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200/70 transition flex flex-col justify-between gap-2.5">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white text-navy-inst border border-slate-200">
                ${guide.specialty === 'Asistente de Laboratorio Clínico' ? 'Laboratorio Clínico' : guide.specialty}
              </span>
              <span class="text-[11px] text-slate-400">${guide.updated}</span>
            </div>
            <h4 class="text-sm font-bold text-navy-dark leading-snug">${guide.title}</h4>
            <p class="text-xs text-slate-600 mt-1 line-clamp-2">${guide.summary}</p>
          </div>
          <div class="flex items-center justify-between pt-1">
            <span class="text-[11px] font-medium text-slate-500">${guide.teacher}</span>
            <button onclick="openGuideModal('${guide.id}')" class="text-xs font-bold text-accent-orange hover:text-accent-orangeHover">
              Leer guía →
            </button>
          </div>
        </div>
      `).join('');
    }

    // -----------------------------------------------------------------------
    // 5. RENDERIZADO DE GUÍAS DIDÁCTICAS Y LECTOR MODAL
    // -----------------------------------------------------------------------
    export function renderGuidesView() {
      const specFilter = document.getElementById('guides-specialty-filter').value;
      const levelFilter = document.getElementById('guides-level-filter').value;
      const container = document.getElementById('guides-list-grid');

      const filtered = guidesData.filter(g => {
        const matchSpec = specFilter === 'Todas' || g.specialty === specFilter;
        const matchLevel = levelFilter === 'Todos' || g.level === levelFilter;
        return matchSpec && matchLevel;
      });

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="col-span-full bg-white rounded-2xl p-8 text-center border border-slate-200">
            <p class="text-base font-bold text-navy-dark">No se encontraron guías con esos filtros</p>
            <p class="text-xs text-slate-500 mt-1">Prueba seleccionando todas las especialidades o todos los años.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(guide => `
        <article class="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md border border-slate-200/80 flex flex-col justify-between transition">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <span class="text-[11px] font-bold px-2.5 py-1 rounded-full ${guide.specialty === 'Telemática' ? 'bg-sky-100 text-navy-inst' : guide.specialty === 'Asistente de Laboratorio Clínico' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'}">
                ${guide.specialty === 'Asistente de Laboratorio Clínico' ? 'Laboratorio Clínico' : guide.specialty}
              </span>
              <span class="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-lg">${guide.level}</span>
            </div>
            <h3 class="text-base font-extrabold text-navy-dark leading-snug mb-2">${guide.title}</h3>
            <p class="text-xs text-slate-600 leading-relaxed mb-3">${guide.summary}</p>
            <div class="bg-slate-50 rounded-xl p-3 mb-4">
              <p class="text-[11px] font-bold text-slate-700 uppercase mb-1">Objetivos de aprendizaje:</p>
              <ul class="text-xs text-slate-600 list-disc pl-4 space-y-1">
                ${guide.objectives.map(obj => `<li>${obj}</li>`).join('')}
              </ul>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <span class="text-[11px] text-slate-500 font-medium">${guide.teacher}</span>
            <button onclick="openGuideModal('${guide.id}')" class="bg-accent-orange hover:bg-accent-orangeHover text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition">
              Abrir Guía Digital
            </button>
          </div>
        </article>
      `).join('');
    }

    export function openGuideModal(guideId) {
      const guide = guidesData.find(g => g.id === guideId);
      if (!guide) return;

      document.getElementById('modal-badge').textContent = `${guide.specialty} • ${guide.level}`;
      document.getElementById('modal-title').textContent = guide.title;
      document.getElementById('modal-subtitle').textContent = `${guide.subject} • ${guide.teacher}`;
      document.getElementById('modal-content').innerHTML = `
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p class="text-xs font-bold text-navy-dark uppercase mb-1">Propósito de la Guía</p>
          <p class="text-xs text-slate-600">${guide.summary}</p>
        </div>
        ${guide.contentBody}
      `;
      document.getElementById('reader-modal').classList.remove('hidden');
    }

    export function openBookModal(bookId) {
      const book = booksData.find(b => b.id === bookId);
      if (!book) return;

      document.getElementById('modal-badge').textContent = `Biblioteca Digital • ${book.category}`;
      document.getElementById('modal-title').textContent = book.title;
      document.getElementById('modal-subtitle').textContent = `Autor: ${book.author} • ${book.pages}`;
      document.getElementById('modal-content').innerHTML = `
        <div class="bg-sky-50 p-4 rounded-xl border border-sky-200">
          <p class="text-xs font-bold text-navy-inst uppercase mb-1">Reseña Bibliográfica Institucional</p>
          <p class="text-sm text-slate-700">${book.desc}</p>
        </div>
        <h4 class="font-bold text-navy-dark">Disponibilidad en el Entorno Virtual</h4>
        <p>Este ejemplar forma parte del repositorio digital gratuito de la <strong>U.E.P. “Nuestra Señora de la Consolación”</strong>, diseñado para garantizar el acceso continuo al conocimiento sin necesidad de adquirir copias físicas.</p>
        <div class="p-3.5 rounded-xl bg-slate-100 text-xs text-slate-600">
          <strong>Nota académica:</strong> Puedes consultar este manual directamente desde los equipos del Laboratorio de Computación o descargarlo para lectura sin conexión en tu dispositivo móvil.
        </div>
      `;
      document.getElementById('reader-modal').classList.remove('hidden');
    }

    export function closeReaderModal() {
      document.getElementById('reader-modal').classList.add('hidden');
    }

    export function simulateDownload() {
      showToast('Recurso guardado en formato digital listo para lectura sin conexión.');
    }

