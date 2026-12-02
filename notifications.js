export function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto bg-navy-dark text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-sky-400/30 flex items-center gap-2.5 fade-in';
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-accent-orange"></span>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}
