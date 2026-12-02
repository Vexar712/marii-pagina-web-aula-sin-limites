let currentSession = null;
let closeTimer;

const teacherCat = document.getElementById('teacher-cat');
let catDragging = false;
let catPointerOffsetX = 0;
let catPointerOffsetY = 0;

document.addEventListener('click', event => {
  const menu = document.getElementById('auth-menu');
  const trigger = document.getElementById('auth-trigger');

  if (!menu.classList.contains('hidden') &&
      !menu.contains(event.target) &&
      !trigger.contains(event.target)) {
    closeAuthMenu();
  }
});

teacherCat.addEventListener('pointerdown', event => {
  catDragging = true;
  const bounds = teacherCat.getBoundingClientRect();
  catPointerOffsetX = event.clientX - bounds.left;
  catPointerOffsetY = event.clientY - bounds.top;
  teacherCat.style.left = `${bounds.left}px`;
  teacherCat.style.top = `${bounds.top}px`;
  teacherCat.style.right = 'auto';
  teacherCat.setPointerCapture(event.pointerId);
  event.preventDefault();
});

teacherCat.addEventListener('pointermove', event => {
  if (!catDragging) return;

  const maxLeft = window.innerWidth - teacherCat.offsetWidth;
  const maxTop = window.innerHeight - teacherCat.offsetHeight;
  const left = Math.max(0, Math.min(event.clientX - catPointerOffsetX, maxLeft));
  const top = Math.max(0, Math.min(event.clientY - catPointerOffsetY, maxTop));
  teacherCat.style.left = `${left}px`;
  teacherCat.style.top = `${top}px`;
});

function stopCatDragging() {
  catDragging = false;
}

teacherCat.addEventListener('pointerup', stopCatDragging);
teacherCat.addEventListener('pointercancel', stopCatDragging);

function showAuthView(viewId) {
  const views = ['auth-role-view', 'student-login-form', 'teacher-login-form', 'auth-profile'];
  views.forEach(id => document.getElementById(id).classList.toggle('hidden', id !== viewId));
}

export function toggleAuthMenu(event) {
  event.stopPropagation();
  const menu = document.getElementById('auth-menu');

  if (menu.classList.contains('hidden') || menu.classList.contains('auth-menu-closing')) {
    window.clearTimeout(closeTimer);
    menu.classList.remove('hidden', 'auth-menu-closing');
    menu.classList.add('auth-menu-open');
    showAuthView(currentSession ? 'auth-profile' : 'auth-role-view');
    return;
  }

  closeAuthMenu();
}

export function closeAuthMenu() {
  const menu = document.getElementById('auth-menu');
  menu.classList.remove('auth-menu-open');
  menu.classList.add('auth-menu-closing');
  window.clearTimeout(closeTimer);
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200;
  closeTimer = window.setTimeout(() => {
    menu.classList.add('hidden');
    menu.classList.remove('auth-menu-closing');
  }, duration);
}

export function selectAuthRole(role) {
  showAuthView(role === 'teacher' ? 'teacher-login-form' : 'student-login-form');
  document.getElementById('auth-menu-title').textContent =
    role === 'teacher' ? 'Inicio de sesión de profesor' : 'Inicio de sesión de estudiante';
  document.getElementById(`${role}-login-error`).classList.add('hidden');
}

export function showAuthRoles() {
  document.getElementById('auth-menu-title').textContent = 'Iniciar sesión';
  showAuthView('auth-role-view');
}

export function handleLogin(event, role) {
  event.preventDefault();
  const nameInput = document.getElementById(`${role}-name`);
  const passwordInput = document.getElementById(`${role}-password`);
  const error = document.getElementById(`${role}-login-error`);
  const name = nameInput.value.trim();
  const password = passwordInput.value;

  if (!name || !password) {
    error.textContent = 'Escribe tu nombre y contraseña para continuar.';
    error.classList.remove('hidden');
    return;
  }

  if (role === 'teacher' && (name.toLowerCase() !== 'elias' || password !== '1111')) {
    error.textContent = 'Nombre o contraseña de profesor incorrectos.';
    error.classList.remove('hidden');
    return;
  }

  currentSession = { name, role };
  document.getElementById('auth-trigger-label').textContent = name.charAt(0).toUpperCase();
  document.getElementById('auth-trigger').setAttribute('aria-label', `Sesión de ${name}`);
  document.getElementById('auth-trigger').setAttribute('title', `Sesión de ${name}`);
  document.getElementById('auth-trigger').classList.add('auth-trigger-profile');
  document.getElementById('auth-profile-role').textContent =
    role === 'teacher' ? 'Sesión de profesor' : 'Sesión de estudiante';
  document.getElementById('auth-profile-name').textContent = name;
  document.getElementById('auth-profile-password').textContent = '••••••••';
  document.body.classList.toggle('teacher-party-mode', role === 'teacher');
  teacherCat.classList.toggle('hidden', role !== 'teacher');
  nameInput.value = '';
  passwordInput.value = '';
  document.getElementById('auth-menu-title').textContent = 'Mi sesión';
  showAuthView('auth-profile');
}

export function logout() {
  currentSession = null;
  document.body.classList.remove('teacher-party-mode');
  teacherCat.classList.add('hidden');
  document.getElementById('auth-trigger-label').textContent = '';
  document.getElementById('auth-trigger').setAttribute('aria-label', 'Iniciar sesión');
  document.getElementById('auth-trigger').setAttribute('title', 'Iniciar sesión');
  document.getElementById('auth-trigger').classList.remove('auth-trigger-profile');
  document.getElementById('student-login-form').reset();
  document.getElementById('teacher-login-form').reset();
  document.getElementById('auth-menu-title').textContent = 'Iniciar sesión';
  showAuthView('auth-role-view');
  closeAuthMenu();
}
