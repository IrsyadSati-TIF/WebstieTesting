/**
 * TaskFlow - Authentication, Session Guard & Shared Navbar
 */
(function (window) {
  'use strict';

  const SESSION_KEY = 'taskflow_session';

  const USERS = [
    {
      email: 'admin@qa.com',
      password: 'Admin123!',
      name: 'Admin QA',
      role: 'Administrator'
    },
    {
      email: 'staff@qa.com',
      password: 'Staff123!',
      name: 'Staff QA',
      role: 'Staff'
    }
  ];

  function getSession() {
    try {
      const sess = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      return sess ? JSON.parse(sess) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(user, rememberMe) {
    const payload = JSON.stringify({
      email: user.email,
      name: user.name,
      role: user.role,
      loggedInAt: new Date().toISOString()
    });
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    if (rememberMe) {
      localStorage.setItem(SESSION_KEY, payload);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'index.html';
  }

  function requireAuth() {
    const session = getSession();
    if (!session) {
      window.location.href = 'index.html';
      return null;
    }
    return session;
  }

  function redirectIfLoggedIn() {
    const session = getSession();
    if (session) {
      window.location.href = 'dashboard.html';
    }
  }

  function renderNavbar(activePage) {
    const navContainer = document.getElementById('navbar-root');
    if (!navContainer) return;

    const session = getSession();
    const userName = session ? session.name : 'Guest';
    const userRole = session ? session.role : '';

    const links = [
      { key: 'dashboard', label: 'Dashboard', href: 'dashboard.html', testId: 'nav-dashboard' },
      { key: 'employees', label: 'Employees CRUD', href: 'employees.html', testId: 'nav-employees' },
      { key: 'tasks', label: 'Tasks Board', href: 'tasks.html', testId: 'nav-tasks' },
      { key: 'sandbox', label: 'Sandbox', href: 'sandbox.html', testId: 'nav-sandbox' },
      { key: 'legacy', label: 'Legacy XPath Challenge', href: 'legacy-report.html', testId: 'nav-legacy' }
    ];

    function buildNavLinks(suffix = '') {
      return links
        .map((link) => {
          const isActive = activePage === link.key;
          const activeClasses = isActive
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900';
          const attrId = `${link.testId}${suffix}`;
          return `<a href="${link.href}" id="${attrId}" data-testid="${attrId}" class="px-3 py-2 rounded-lg text-sm font-medium tf-transition whitespace-nowrap ${activeClasses}">${link.label}</a>`;
        })
        .join('');
    }

    const desktopNavLinksHtml = buildNavLinks('');
    const mobileNavLinksHtml = buildNavLinks('-mobile');

    navContainer.innerHTML = `
      <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16 gap-4">
            <div class="flex items-center gap-6 overflow-x-auto">
              <a href="dashboard.html" id="nav-brand" data-testid="nav-brand" class="flex items-center gap-2 shrink-0">
                <div class="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">TF</div>
                <span class="font-bold text-slate-900 tracking-tight text-lg">TaskFlow</span>
              </a>
              <nav class="hidden md:flex items-center gap-1" aria-label="Main Navigation">
                ${desktopNavLinksHtml}
              </nav>
            </div>
            <div class="flex items-center gap-3 shrink-0">
              <div class="hidden sm:flex flex-col items-end">
                <span id="nav-user-name" data-testid="nav-user-name" class="text-sm font-semibold text-slate-800">${window.TaskFlowStorage.escapeHtml(userName)}</span>
                <span id="nav-user-role" data-testid="nav-user-role" class="text-xs text-slate-500">${window.TaskFlowStorage.escapeHtml(userRole)}</span>
              </div>
              <button type="button" id="logout-btn" data-testid="logout-btn" class="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-sm font-medium tf-transition">
                Logout
              </button>
            </div>
          </div>
          <nav class="flex md:hidden items-center gap-1 pb-3 overflow-x-auto" aria-label="Mobile Navigation">
            ${mobileNavLinksHtml}
          </nav>
        </div>
      </header>
    `;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', logout);
    }
  }

  function initLoginPage() {
    redirectIfLoggedIn();

    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    const rememberCheckbox = document.getElementById('remember-me');
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    const errorBox = document.getElementById('login-error');
    const errorText = document.getElementById('login-error-text');

    if (!form) return;

    function showError(msg) {
      errorText.textContent = msg;
      errorBox.classList.remove('hidden');
    }

    function hideError() {
      errorBox.classList.add('hidden');
      errorText.textContent = '';
    }

    if (togglePasswordBtn && passwordInput) {
      togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        togglePasswordBtn.textContent = isPassword ? 'Hide' : 'Show';
        togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
      });
    }

    // Quick-fill demo buttons for convenience
    document.querySelectorAll('[data-demo-fill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const role = btn.getAttribute('data-demo-fill');
        const target = USERS.find((u) => (role === 'admin' ? u.email === 'admin@qa.com' : u.email === 'staff@qa.com'));
        if (target) {
          emailInput.value = target.email;
          passwordInput.value = target.password;
          hideError();
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      hideError();

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email && !password) {
        showError('Email dan password wajib diisi.');
        return;
      }
      if (!email) {
        showError('Email wajib diisi.');
        return;
      }
      if (!password) {
        showError('Password wajib diisi.');
        return;
      }

      const matchedUser = USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!matchedUser) {
        showError('Email tidak terdaftar. Gunakan akun demo yang tersedia.');
        return;
      }
      if (matchedUser.password !== password) {
        showError('Password salah. Silakan periksa kembali password Anda.');
        return;
      }

      saveSession(matchedUser, rememberCheckbox ? rememberCheckbox.checked : false);
      window.TaskFlowStorage.addActivity(matchedUser.name, 'Logged in to TaskFlow Portal', 'Auth');
      window.location.href = 'dashboard.html';
    });
  }

  window.TaskFlowAuth = {
    getSession,
    requireAuth,
    redirectIfLoggedIn,
    logout,
    renderNavbar,
    initLoginPage
  };
})(window);
