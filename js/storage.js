/**
 * TaskFlow - localStorage & Seed Data Management
 * Handles employees, tasks, activities, and demo data reset.
 */
(function (window) {
  'use strict';

  const STORAGE_KEYS = {
    EMPLOYEES: 'taskflow_employees',
    TASKS: 'taskflow_tasks',
    ACTIVITIES: 'taskflow_activities',
    INITIALIZED: 'taskflow_initialized'
  };

  const SEED_EMPLOYEES = [
    {
      id: 'emp-101',
      name: 'Budi Santoso',
      email: 'budi.santoso@taskflow.io',
      department: 'Engineering',
      role: 'Full-time',
      active: true,
      joinDate: '2024-02-15'
    },
    {
      id: 'emp-102',
      name: 'Siti Rahmawati',
      email: 'siti.rahma@taskflow.io',
      department: 'QA',
      role: 'Full-time',
      active: true,
      joinDate: '2024-04-01'
    },
    {
      id: 'emp-103',
      name: 'Andi Wijaya',
      email: 'andi.wijaya@taskflow.io',
      department: 'Product',
      role: 'Full-time',
      active: true,
      joinDate: '2024-06-10'
    },
    {
      id: 'emp-104',
      name: 'Dewi Lestari',
      email: 'dewi.lestari@taskflow.io',
      department: 'HR',
      role: 'Contract',
      active: true,
      joinDate: '2025-01-12'
    },
    {
      id: 'emp-105',
      name: 'Rizky Pratama',
      email: 'rizky.pratama@taskflow.io',
      department: 'Engineering',
      role: 'Contract',
      active: false,
      joinDate: '2023-11-20'
    },
    {
      id: 'emp-106',
      name: 'Maya Putri',
      email: 'maya.putri@taskflow.io',
      department: 'QA',
      role: 'Full-time',
      active: true,
      joinDate: '2025-03-05'
    },
    {
      id: 'emp-107',
      name: 'Fajar Nugroho',
      email: 'fajar.nugroho@taskflow.io',
      department: 'Product',
      role: 'Contract',
      active: true,
      joinDate: '2025-05-19'
    }
  ];

  const SEED_TASKS = [
    {
      id: 'task-201',
      title: 'Automate Login & Auth Flow',
      assignee: 'Siti Rahmawati',
      priority: 'High',
      status: 'Done',
      attachment: 'auth-test-cases.xlsx',
      createdAt: '2026-12-01T09:30:00'
    },
    {
      id: 'task-202',
      title: 'Implement Employees Pagination',
      assignee: 'Budi Santoso',
      priority: 'Medium',
      status: 'In Progress',
      attachment: 'pagination-spec.pdf',
      createdAt: '2026-12-02T14:15:00'
    },
    {
      id: 'task-203',
      title: 'Review Q4 QA Regression Suite',
      assignee: 'Maya Putri',
      priority: 'High',
      status: 'To Do',
      attachment: '',
      createdAt: '2026-12-03T10:00:00'
    },
    {
      id: 'task-204',
      title: 'Update Onboarding Checklist',
      assignee: 'Dewi Lestari',
      priority: 'Low',
      status: 'To Do',
      attachment: 'onboarding-v2.docx',
      createdAt: '2026-12-04T11:20:00'
    },
    {
      id: 'task-205',
      title: 'Prepare Sprint 14 Release Notes',
      assignee: 'Andi Wijaya',
      priority: 'Medium',
      status: 'In Progress',
      attachment: '',
      createdAt: '2026-12-05T16:45:00'
    }
  ];

  const SEED_ACTIVITIES = [
    {
      id: 'act-1',
      actor: 'Siti Rahmawati',
      action: 'Completed task "Automate Login & Auth Flow"',
      module: 'Tasks',
      timestamp: '2026-12-05 17:10'
    },
    {
      id: 'act-2',
      actor: 'Budi Santoso',
      action: 'Moved "Implement Employees Pagination" to In Progress',
      module: 'Tasks',
      timestamp: '2026-12-05 15:40'
    },
    {
      id: 'act-3',
      actor: 'Dewi Lestari',
      action: 'Added new employee "Fajar Nugroho"',
      module: 'Employees',
      timestamp: '2026-12-04 10:25'
    },
    {
      id: 'act-4',
      actor: 'Admin QA',
      action: 'Initialized TaskFlow Demo Workspace',
      module: 'System',
      timestamp: '2026-12-01 08:00'
    }
  ];

  function clone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function ensureSeedData() {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    if (!initialized) {
      resetDemoData();
    }
  }

  function resetDemoData() {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(clone(SEED_EMPLOYEES)));
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(clone(SEED_TASKS)));
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(clone(SEED_ACTIVITIES)));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  }

  function getEmployees() {
    ensureSeedData();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.EMPLOYEES)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveEmployees(employees) {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  }

  function getTasks() {
    ensureSeedData();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }

  function getActivities() {
    ensureSeedData();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) || [];
    } catch (e) {
      return [];
    }
  }

  function addActivity(actor, action, module) {
    const activities = getActivities();
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    activities.unshift({
      id: 'act-' + Date.now(),
      actor: actor || 'System',
      action,
      module: module || 'General',
      timestamp
    });
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities.slice(0, 15)));
  }

  function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.setAttribute('data-testid', 'toast-container');
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const isError = type === 'error';
    const isInfo = type === 'info';
    const bgClass = isError
      ? 'bg-red-600 text-white'
      : isInfo
      ? 'bg-slate-800 text-white'
      : 'bg-emerald-600 text-white';

    toast.id = 'toast-' + Date.now();
    toast.setAttribute('data-testid', 'toast-notification');
    toast.setAttribute('role', 'status');
    toast.className = `tf-toast-enter px-4 py-3 rounded-lg shadow-lg text-sm font-medium flex items-center justify-between gap-3 ${bgClass}`;
    toast.innerHTML = `
      <span data-testid="toast-message">${escapeHtml(message)}</span>
      <button type="button" class="text-white/80 hover:text-white text-xs font-bold ml-2" aria-label="Close notification">&times;</button>
    `;

    toast.querySelector('button').addEventListener('click', () => {
      toast.remove();
    });

    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 3200);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Initialize seed data immediately on script load
  ensureSeedData();

  window.TaskFlowStorage = {
    getEmployees,
    saveEmployees,
    getTasks,
    saveTasks,
    getActivities,
    addActivity,
    resetDemoData,
    showToast,
    escapeHtml
  };
})(window);
