    // 9. FOROS INTERACTIVOS
    import { forumThreads, announcementsData } from './data-content.js';
    import { showToast } from './notifications.js';

    // -----------------------------------------------------------------------
    let forumThreadToAnimateId = null;
    let forumReplyToAnimate = null;

    export function renderForumThreads() {
      const container = document.getElementById('forum-threads-container');
      document.getElementById('forum-count-badge').textContent = `${forumThreads.length} debates activos`;

      container.innerHTML = forumThreads.map(thread => `
        <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 space-y-3 ${thread.id === forumThreadToAnimateId ? 'forum-thread-enter' : ''}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-navy-inst">${thread.subject}</span>
            <span class="text-[11px] text-slate-400">${thread.time}</span>
          </div>
          <div>
            <h3 class="text-base font-extrabold text-navy-dark">${thread.title}</h3>
            <p class="text-xs font-semibold text-slate-500 mt-0.5">Publicado por: ${thread.author}</p>
            <p class="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">${thread.body}</p>
          </div>

          <!-- Respuestas -->
          <div class="space-y-2 pt-2 border-t border-slate-100">
            ${thread.replies.map((rep, index) => `
              <div class="bg-slate-50 rounded-xl p-3 border-l-4 border-navy-turq ${forumReplyToAnimate && thread.id === forumReplyToAnimate.threadId && index === forumReplyToAnimate.replyIndex ? 'forum-reply-enter' : ''}">
                <p class="text-xs font-bold text-navy-dark">${rep.author}</p>
                <p class="text-xs text-slate-600 mt-0.5">${rep.text}</p>
              </div>
            `).join('')}

            <!-- Formulario rápido de respuesta -->
            <form onsubmit="handleReplySubmit(event, '${thread.id}')" class="flex gap-2 pt-1">
              <input type="text" required placeholder="Escribe una respuesta o aporte..." class="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-navy-turq"/>
              <button type="submit" class="bg-navy-inst hover:bg-navy-dark text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition">
                Responder
              </button>
            </form>
          </div>
        </div>
      `).join('');
      forumThreadToAnimateId = null;
      forumReplyToAnimate = null;
    }

    export function handleNewForumPost(e) {
      e.preventDefault();
      const author = document.getElementById('forum-author').value.trim();
      const subject = document.getElementById('forum-subject').value;
      const title = document.getElementById('forum-title').value.trim();
      const body = document.getElementById('forum-body').value.trim();

      if (!author || !title || !body) return;

      const newThread = {
        id: 'f' + Date.now(),
        author,
        subject,
        time: 'Justo ahora',
        title,
        body,
        replies: []
      };
      forumThreads.unshift(newThread);
      forumThreadToAnimateId = newThread.id;

      e.target.reset();
      renderForumThreads();
      showToast('Tu consulta ha sido publicada en el foro académico.');
    }

    export function handleReplySubmit(e, threadId) {
      e.preventDefault();
      const input = e.target.querySelector('input');
      const text = input.value.trim();
      if (!text) return;

      const thread = forumThreads.find(t => t.id === threadId);
      if (thread) {
        thread.replies.push({
          author: 'Estudiante Media Técnica',
          text
        });
        forumReplyToAnimate = {
          threadId,
          replyIndex: thread.replies.length - 1
        };
        renderForumThreads();
        showToast('Respuesta agregada al hilo de discusión.');
      }
    }

    // -----------------------------------------------------------------------
    // 10. ANUNCIOS INSTITUCIONALES
    // -----------------------------------------------------------------------
    export function renderAnnouncements() {
      const grid = document.getElementById('announcements-grid');
      grid.innerHTML = announcementsData.map(ann => `
        <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <span class="text-[11px] font-bold px-2.5 py-1 rounded-full ${ann.badgeColor}">${ann.badge}</span>
              <span class="text-xs text-slate-400 font-medium">${ann.date}</span>
            </div>
            <h3 class="text-base font-extrabold text-navy-dark leading-snug">${ann.title}</h3>
            <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">${ann.body}</p>
          </div>
          <div class="pt-2 border-t border-slate-100 text-[11px] font-semibold text-navy-turq">
            U.E.P. “Nuestra Señora de la Consolación” • Maracay
          </div>
        </div>
      `).join('');
    }

