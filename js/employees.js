/**
 * TaskFlow - Employees CRUD, Search, Filter & Pagination
 */
(function (window) {
  'use strict';

  const PAGE_SIZE = 5;
  let currentPage = 1;
  let searchQuery = '';
  let departmentFilter = 'All';

  document.addEventListener('DOMContentLoaded', function () {
    const session = window.TaskFlowAuth.requireAuth();
    if (!session) return;

    window.TaskFlowAuth.renderNavbar('employees');

    const tbody = document.getElementById('employees-tbody');
    const searchInput = document.getElementById('employee-search-input');
    const deptSelect = document.getElementById('department-filter');
    const prevBtn = document.getElementById('prev-page-btn');
    const nextBtn = document.getElementById('next-page-btn');
    const pageLabel = document.getElementById('current-page-label');
    const paginationInfo = document.getElementById('pagination-info');

    const modal = document.getElementById('employee-modal');
    const modalTitle = document.getElementById('modal-title');
    const addBtn = document.getElementById('add-employee-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cancelModalBtn = document.getElementById('cancel-modal-btn');
    const form = document.getElementById('employee-form');

    const idInput = document.getElementById('employee-id-input');
    const nameInput = document.getElementById('employee-name-input');
    const emailInput = document.getElementById('employee-email-input');
    const formDeptSelect = document.getElementById('employee-dept-select');
    const joinDateInput = document.getElementById('employee-joindate-input');
    const roleFulltime = document.getElementById('role-fulltime');
    const roleContract = document.getElementById('role-contract');
    const activeCheckbox = document.getElementById('employee-active-checkbox');

    function getFilteredEmployees() {
      const all = window.TaskFlowStorage.getEmployees();
      return all.filter((emp) => {
        const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          !q ||
          emp.name.toLowerCase().includes(q) ||
          emp.email.toLowerCase().includes(q);
        return matchesDept && matchesSearch;
      });
    }

    function renderTable() {
      const filtered = getFilteredEmployees();
      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = totalPages;

      const startIndex = (currentPage - 1) * PAGE_SIZE;
      const pageItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);

      pageLabel.textContent = `Page ${currentPage} / ${totalPages}`;
      prevBtn.disabled = currentPage <= 1;
      nextBtn.disabled = currentPage >= totalPages;

      if (totalItems === 0) {
        paginationInfo.textContent = 'Menampilkan 0 dari 0 data';
        tbody.innerHTML = `
          <tr>
            <td colspan="6" data-testid="employees-empty-state" class="px-6 py-10 text-center text-slate-400">
              Tidak ada data karyawan yang sesuai filter.
            </td>
          </tr>
        `;
        return;
      }

      const endItem = Math.min(startIndex + PAGE_SIZE, totalItems);
      paginationInfo.textContent = `Menampilkan ${startIndex + 1}-${endItem} dari ${totalItems} data`;

      const esc = window.TaskFlowStorage.escapeHtml;
      tbody.innerHTML = pageItems
        .map((emp) => {
          const statusBadge = emp.active
            ? '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Aktif</span>'
            : '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">Non-aktif</span>';

          return `
            <tr id="row-${esc(emp.id)}" data-testid="employee-row-${esc(emp.id)}">
              <td class="px-5 py-3.5">
                <div class="font-semibold text-slate-900" data-testid="employee-name-${esc(emp.id)}">${esc(emp.name)}</div>
                <div class="text-xs text-slate-500" data-testid="employee-email-${esc(emp.id)}">${esc(emp.email)}</div>
              </td>
              <td class="px-5 py-3.5 text-slate-700 whitespace-nowrap">${esc(emp.department)}</td>
              <td class="px-5 py-3.5 text-slate-700 whitespace-nowrap">${esc(emp.role)}</td>
              <td class="px-5 py-3.5 whitespace-nowrap">${statusBadge}</td>
              <td class="px-5 py-3.5 text-slate-500 whitespace-nowrap">${esc(emp.joinDate)}</td>
              <td class="px-5 py-3.5 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  id="edit-btn-${esc(emp.id)}"
                  data-testid="edit-employee-${esc(emp.id)}"
                  data-action="edit"
                  data-id="${esc(emp.id)}"
                  class="px-2.5 py-1 rounded-md border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Edit
                </button>
                <button
                  type="button"
                  id="delete-btn-${esc(emp.id)}"
                  data-testid="delete-employee-${esc(emp.id)}"
                  data-action="delete"
                  data-id="${esc(emp.id)}"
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

    function openModal(employee) {
      if (employee) {
        modalTitle.textContent = 'Edit Karyawan';
        idInput.value = employee.id;
        nameInput.value = employee.name;
        emailInput.value = employee.email;
        formDeptSelect.value = employee.department;
        joinDateInput.value = employee.joinDate;
        roleFulltime.checked = employee.role === 'Full-time';
        roleContract.checked = employee.role === 'Contract';
        activeCheckbox.checked = Boolean(employee.active);
      } else {
        modalTitle.textContent = 'Tambah Karyawan';
        form.reset();
        idInput.value = '';
        formDeptSelect.value = 'Engineering';
        roleFulltime.checked = true;
        activeCheckbox.checked = true;
        joinDateInput.value = new Date().toISOString().split('T')[0];
      }
      modal.classList.remove('hidden');
      nameInput.focus();
    }

    function closeModal() {
      modal.classList.add('hidden');
    }

    addBtn.addEventListener('click', () => openModal(null));
    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);

    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      currentPage = 1;
      renderTable();
    });

    deptSelect.addEventListener('change', (e) => {
      departmentFilter = e.target.value;
      currentPage = 1;
      renderTable();
    });

    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
      }
    });

    nextBtn.addEventListener('click', () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredEmployees().length / PAGE_SIZE));
      if (currentPage < totalPages) {
        currentPage++;
        renderTable();
      }
    });

    tbody.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');
      const employees = window.TaskFlowStorage.getEmployees();
      const target = employees.find((emp) => emp.id === id);
      if (!target) return;

      if (action === 'edit') {
        openModal(target);
      } else if (action === 'delete') {
        const confirmed = window.confirm(`Apakah Anda yakin ingin menghapus karyawan "${target.name}"?`);
        if (confirmed) {
          const updated = employees.filter((emp) => emp.id !== id);
          window.TaskFlowStorage.saveEmployees(updated);
          window.TaskFlowStorage.addActivity(session.name, `Deleted employee "${target.name}"`, 'Employees');
          window.TaskFlowStorage.showToast(`Karyawan "${target.name}" berhasil dihapus.`);
          renderTable();
        }
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const existingId = idInput.value;
      const role = roleContract.checked ? 'Contract' : 'Full-time';

      const payload = {
        id: existingId || 'emp-' + Date.now(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        department: formDeptSelect.value,
        role,
        active: activeCheckbox.checked,
        joinDate: joinDateInput.value
      };

      const employees = window.TaskFlowStorage.getEmployees();
      if (existingId) {
        const idx = employees.findIndex((emp) => emp.id === existingId);
        if (idx !== -1) {
          employees[idx] = payload;
        }
        window.TaskFlowStorage.saveEmployees(employees);
        window.TaskFlowStorage.addActivity(session.name, `Updated employee "${payload.name}"`, 'Employees');
        window.TaskFlowStorage.showToast(`Data karyawan "${payload.name}" berhasil diperbarui.`);
      } else {
        employees.unshift(payload);
        window.TaskFlowStorage.saveEmployees(employees);
        window.TaskFlowStorage.addActivity(session.name, `Added new employee "${payload.name}"`, 'Employees');
        window.TaskFlowStorage.showToast(`Karyawan "${payload.name}" berhasil ditambahkan.`);
      }

      closeModal();
      renderTable();
    });

    renderTable();
  });
})(window);
