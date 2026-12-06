/**
 * TaskFlow - Selenium Edge-Case Sandbox
 */
(function (window) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const session = window.TaskFlowAuth.requireAuth();
    if (!session) return;

    window.TaskFlowAuth.renderNavbar('sandbox');

    // 1. JS Alerts
    const alertResult = document.getElementById('alert-result');

    document.getElementById('trigger-alert-btn').addEventListener('click', () => {
      window.alert('Ini adalah pesan JavaScript Alert dari TaskFlow Sandbox!');
      alertResult.textContent = 'Alert berhasil ditutup (OK).';
    });

    document.getElementById('trigger-confirm-btn').addEventListener('click', () => {
      const ok = window.confirm('Apakah Anda ingin melanjutkan aksi konfirmasi ini?');
      alertResult.textContent = ok ? 'Confirm: Anda memilih OK (True).' : 'Confirm: Anda memilih Cancel (False).';
    });

    document.getElementById('trigger-prompt-btn').addEventListener('click', () => {
      const val = window.prompt('Masukkan nama QA Engineer:', 'Siti Rahmawati');
      if (val === null) {
        alertResult.textContent = 'Prompt dibatalkan (Cancel).';
      } else {
        alertResult.textContent = `Prompt input: "${val}"`;
      }
    });

    // 2. Delayed Hidden Element (2s)
    const revealBtn = document.getElementById('reveal-element-btn');
    const revealSpinner = document.getElementById('reveal-spinner');
    const revealBtnText = document.getElementById('reveal-btn-text');
    const hiddenBox = document.getElementById('delayed-hidden-box');
    const resetHiddenBtn = document.getElementById('reset-hidden-btn');
    let revealTimer = null;

    revealBtn.addEventListener('click', () => {
      if (revealTimer) clearTimeout(revealTimer);
      hiddenBox.classList.add('hidden');
      revealBtn.disabled = true;
      revealSpinner.classList.remove('hidden');
      revealBtnText.textContent = 'Memuat...';

      revealTimer = setTimeout(() => {
        hiddenBox.classList.remove('hidden');
        revealBtn.disabled = false;
        revealSpinner.classList.add('hidden');
        revealBtnText.textContent = 'Tampilkan Elemen (2s)';
      }, 2000);
    });

    resetHiddenBtn.addEventListener('click', () => {
      if (revealTimer) clearTimeout(revealTimer);
      hiddenBox.classList.add('hidden');
      revealBtn.disabled = false;
      revealSpinner.classList.add('hidden');
      revealBtnText.textContent = 'Tampilkan Elemen (2s)';
    });

    // 3. Hover Dropdown Menu
    const hoverResult = document.getElementById('hover-result');
    document.querySelectorAll('[data-hover-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-hover-choice');
        hoverResult.textContent = `Anda mengklik menu: ${choice}`;
      });
    });

    // 4. Single Iframe Mini Form via srcdoc
    const iframe = document.getElementById('sandbox-iframe');
    iframe.srcdoc = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: system-ui, sans-serif; margin: 0; padding: 14px; background: #f8fafc; color: #0f172a; }
          label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: #334155; }
          input { width: 100%; box-sizing: border-box; padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; margin-bottom: 10px; }
          button { background: #2563eb; color: #fff; border: none; padding: 7px 14px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }
          button:hover { background: #1d4ed8; }
          .result { margin-top: 10px; font-size: 12px; color: #047857; font-weight: 600; }
        </style>
      </head>
      <body>
        <form id="iframe-form" data-testid="iframe-form">
          <label for="iframe-note-input">Catatan di dalam Iframe:</label>
          <input type="text" id="iframe-note-input" data-testid="iframe-note-input" placeholder="Ketik pesan di dalam iframe..." required />
          <button type="submit" id="iframe-submit-btn" data-testid="iframe-submit-btn">Kirim dari Iframe</button>
        </form>
        <div id="iframe-result" data-testid="iframe-result" class="result"></div>
        <script>
          document.getElementById('iframe-form').addEventListener('submit', function (e) {
            e.preventDefault();
            var val = document.getElementById('iframe-note-input').value.trim();
            document.getElementById('iframe-result').textContent = 'Terkirim dari Iframe: ' + val;
          });
        <\/script>
      </body>
      </html>
    `;
  });
})(window);
