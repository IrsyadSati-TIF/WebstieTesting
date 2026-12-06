/**
 * TaskFlow - Legacy XPath Challenge Interactions
 * Note: Intentionally avoids setting id, name, or data-testid inside <main>.
 */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const session = window.TaskFlowAuth.requireAuth();
    if (!session) return;

    window.TaskFlowAuth.renderNavbar('legacy');

    // 1. Random dynamic class on "Simpan Laporan" button
    const randomSuffix = Math.random().toString(36).substring(2, 7);
    const submitBtn = document.querySelector('.legacy-random-submit-btn');
    const feedbackBox = document.querySelector('.legacy-report-feedback');
    const mainEl = document.querySelector('main');

    if (submitBtn) {
      submitBtn.classList.add(`btn-${randomSuffix}`);
      submitBtn.addEventListener('click', function () {
        const inputs = mainEl.querySelectorAll('section:nth-of-type(1) input[type="text"]');
        const projectCode = inputs[0] ? inputs[0].value.trim() : '';
        const budget = inputs[1] ? inputs[1].value.trim() : '';

        if (!projectCode || !budget) {
          feedbackBox.textContent = 'Mohon isi Kode Proyek dan Anggaran terlebih dahulu.';
          feedbackBox.classList.remove('hidden', 'text-emerald-700');
          feedbackBox.classList.add('text-red-600');
          return;
        }

        feedbackBox.textContent = `Laporan proyek "${projectCode}" dengan anggaran "${budget}" berhasil disimpan!`;
        feedbackBox.classList.remove('hidden', 'text-red-600');
        feedbackBox.classList.add('text-emerald-700');
      });
    }

    // 2. Approve button in nested reimbursement table
    const approveButtons = document.querySelectorAll('.legacy-approve-btn');
    approveButtons.forEach((btn) => {
      btn.addEventListener('click', function () {
        const row = btn.closest('tr');
        if (!row) return;
        const statusCell = row.querySelectorAll('td')[3];
        if (statusCell) {
          statusCell.innerHTML =
            '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Approved</span>';
        }
        btn.disabled = true;
        btn.textContent = 'Approved';
        btn.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
        btn.classList.add('bg-slate-300', 'text-slate-600', 'cursor-not-allowed');
      });
    });

    // 3. Package selection cards
    const pkgFeedback = document.querySelector('.legacy-package-feedback');
    const pkgButtons = document.querySelectorAll('.legacy-select-pkg-btn');
    pkgButtons.forEach((btn) => {
      btn.addEventListener('click', function () {
        const card = btn.closest('.legacy-package-card');
        if (!card) return;
        const title = card.querySelector('h3') ? card.querySelector('h3').textContent.trim() : '';

        document.querySelectorAll('.legacy-package-card').forEach((c) => {
          c.classList.remove('ring-2', 'ring-blue-600', 'border-blue-600');
        });
        card.classList.add('ring-2', 'ring-blue-600', 'border-blue-600');

        if (pkgFeedback) {
          pkgFeedback.textContent = `Anda memilih: ${title}`;
          pkgFeedback.classList.remove('hidden');
        }
      });
    });

    // 4. Dynamic attribute prefix/suffix on notification box
    const statusBox = document.querySelector('.legacy-dynamic-status-box');
    const tokenLabel = document.querySelector('.legacy-token-label');
    if (statusBox) {
      const randomDigits = Math.floor(10000 + Math.random() * 90000);
      const dynamicVal = `pending_${randomDigits}`;
      statusBox.setAttribute('data-status', dynamicVal);
      if (tokenLabel) {
        tokenLabel.textContent = `attr: data-status="${dynamicVal}"`;
      }
    }
  });
})(window);
