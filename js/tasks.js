/**
 * TaskFlow - Tasks Management (1.5s Explicit Wait Delay, Status Dropdown, File Attachment)
 */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const session = window.TaskFlowAuth.requireAuth();
    if (!session) return;

    window.TaskFlowAuth.renderNavbar('tasks');

    const form = document.getElementById('task-form');
    const titleInput = document.getElementById('task-title-input');
    const assigneeSelect = document.getElementById('task-assignee-select');
    const prioritySelect = document.getElementById('task-priority-select');
    const statusSelect = document.getElementById('task-status-select');
    const attachmentInput = document.getElementById('task-attachment-input');
    const selectedFileName = document.getElementById('selected-file-name');

    const submitBtn = document.getElementById('submit-task-btn');
    const submitSpinner = document.getElementById('submit-task-spinner');
    const submitLabel = document.getElementById('submit-task-label');

    const tasksTbody = document.getElementById('tasks-tbody');
    const tasksCountBadge = document.getElementById('tasks-count-badge');

    function populateAssignees() {
      const employees = window.TaskFlowStorage.getEmployees();
      const esc = window.TaskFlowStorage.escapeHtml;
      if (!employees.length) {
        assigneeSelect.innerHTML = '<option value="Unassigned">Unassigned</option>';
        return;
      }
      assigneeSelect.innerHTML = employees
        .map((emp) => `<option value="${esc(emp.name)}">${esc(emp.name)} (${esc(emp.department)})</option>`)
        .join('');
    }

    function getPriorityBadge(priority) {
      if (priority === 'High') {
        return '<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">High</span>';
      }
      if (priority === 'Low') {
        return '<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">Low</span>';
      }
      return '<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">Medium</span>';
    }

    function renderTasks() {
      const tasks = window.TaskFlowStorage.getTasks();
      tasksCountBadge.textContent = `${tasks.length} Tasks`;

      if (!tasks.length) {
        tasksTbody.innerHTML = `
          <tr>
            <td colspan="5" data-testid="tasks-empty-state" class="px-6 py-10 text-center text-slate-400">
              Belum ada tugas. Tambahkan tugas baru melalui form di samping.
            </td>
          </tr>
        `;
        return;
      }

      const esc = window.TaskFlowStorage.escapeHtml;
      tasksTbody.innerHTML = tasks
        .map((task) => {
          const attachmentHtml = task.attachment
            ? `<div class="mt-1 inline-flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded" data-testid="task-attachment-${esc(task.id)}">&#128206; ${esc(task.attachment)}</div>`
            : '';

          return `
            <tr id="task-row-${esc(task.id)}" data-testid="task-row-${esc(task.id)}">
              <td class="px-5 py-3.5">
                <div class="font-semibold text-slate-900" data-testid="task-title-${esc(task.id)}">${esc(task.title)}</div>
                ${attachmentHtml}
              </td>
              <td class="px-5 py-3.5 text-slate-700 whitespace-nowrap">${esc(task.assignee)}</td>
              <td class="px-5 py-3.5 whitespace-nowrap">${getPriorityBadge(task.priority)}</td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <select
                  id="status-select-${esc(task.id)}"
                  data-testid="status-select-${esc(task.id)}"
                  data-task-id="${esc(task.id)}"
                  aria-label="Status for ${esc(task.title)}"
                  class="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="To Do" ${task.status === 'To Do' ? 'selected' : ''}>To Do</option>
                  <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                  <option value="Done" ${task.status === 'Done' ? 'selected' : ''}>Done</option>
                </select>
              </td>
              <td class="px-5 py-3.5 text-right whitespace-nowrap">
                <button
                  type="button"
                  id="delete-task-${esc(task.id)}"
                  data-testid="delete-task-${esc(task.id)}"
                  data-delete-id="${esc(task.id)}"
                  class="px-2.5 py-1 rounded-md border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Hapus
                </button>
              </td>
            </tr>
          `;
        })
        .join('');
    }

    attachmentInput.addEventListener('change', () => {
      const file = attachmentInput.files && attachmentInput.files[0];
      if (file) {
        selectedFileName.textContent = `File terpilih: ${file.name}`;
        selectedFileName.classList.remove('text-slate-500');
        selectedFileName.classList.add('text-blue-600', 'font-medium');
      } else {
        selectedFileName.textContent = 'Belum ada file dipilih.';
        selectedFileName.classList.add('text-slate-500');
        selectedFileName.classList.remove('text-blue-600', 'font-medium');
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = titleInput.value.trim();
      if (!title) return;

      // Simulate 1.5s loading delay for Explicit Wait practice
      submitBtn.disabled = true;
      submitSpinner.classList.remove('hidden');
      submitLabel.textContent = 'Menyimpan...';

      const file = attachmentInput.files && attachmentInput.files[0];
      const newTask = {
        id: 'task-' + Date.now(),
        title,
        assignee: assigneeSelect.value,
        priority: prioritySelect.value,
        status: statusSelect.value,
        attachment: file ? file.name : '',
        createdAt: new Date().toISOString()
      };

      setTimeout(() => {
        const tasks = window.TaskFlowStorage.getTasks();
        tasks.unshift(newTask);
        window.TaskFlowStorage.saveTasks(tasks);
        window.TaskFlowStorage.addActivity(session.name, `Created task "${newTask.title}"`, 'Tasks');

        form.reset();
        selectedFileName.textContent = 'Belum ada file dipilih.';
        selectedFileName.classList.add('text-slate-500');
        selectedFileName.classList.remove('text-blue-600', 'font-medium');

        submitBtn.disabled = false;
        submitSpinner.classList.add('hidden');
        submitLabel.textContent = 'Submit Tugas';

        renderTasks();
        window.TaskFlowStorage.showToast(`Tugas "${newTask.title}" berhasil ditambahkan.`);
      }, 1500);
    });

    tasksTbody.addEventListener('change', (e) => {
      const select = e.target.closest('select[data-task-id]');
      if (!select) return;

      const taskId = select.getAttribute('data-task-id');
      const newStatus = select.value;
      const tasks = window.TaskFlowStorage.getTasks();
      const target = tasks.find((t) => t.id === taskId);
      if (!target) return;

      target.status = newStatus;
      window.TaskFlowStorage.saveTasks(tasks);
      window.TaskFlowStorage.addActivity(session.name, `Changed "${target.title}" status to ${newStatus}`, 'Tasks');
      window.TaskFlowStorage.showToast(`Status tugas diubah menjadi "${newStatus}".`);
    });

    tasksTbody.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-delete-id]');
      if (!btn) return;

      const taskId = btn.getAttribute('data-delete-id');
      const tasks = window.TaskFlowStorage.getTasks();
      const target = tasks.find((t) => t.id === taskId);
      if (!target) return;

      const updated = tasks.filter((t) => t.id !== taskId);
      window.TaskFlowStorage.saveTasks(updated);
      window.TaskFlowStorage.addActivity(session.name, `Deleted task "${target.title}"`, 'Tasks');
      window.TaskFlowStorage.showToast(`Tugas "${target.title}" dihapus.`, 'info');
      renderTasks();
    });

    populateAssignees();
    renderTasks();
  });
})(window);
