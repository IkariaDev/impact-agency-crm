/**
 * Human-in-the-Loop (HITL) Interactive Review Switcher
 * Demonstrates safe, controlled AI draft approval with real-time feedback.
 */

class HITLController {
  constructor() {
    this.toggleBtn = document.getElementById('hitl-toggle-btn');
    this.statusText = document.getElementById('hitl-status-text');
    this.previewBox = document.getElementById('hitl-preview-box');
    this.isApproved = false;

    this.init();
  }

  init() {
    if (!this.toggleBtn) return;

    this.toggleBtn.addEventListener('click', () => {
      this.toggleApproval();
    });
  }

  toggleApproval() {
    this.isApproved = !this.isApproved;

    if (this.isApproved) {
      this.toggleBtn.classList.add('approved');
      this.statusText.textContent = 'Von Mensch freigegeben';
      this.statusText.style.color = '#047857';

      if (this.previewBox) {
        this.previewBox.style.borderColor = 'rgba(16, 185, 129, 0.4)';
        this.previewBox.style.background = '#ECFDF5';
        this.previewBox.innerHTML = `
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <span style="font-family: var(--font-mono); font-size: 0.72rem; color: #047857; font-weight: 600;">✓ STATUS: ZUR VERSENDUNG FREIGEGEBEN</span>
            <span style="font-size: 0.7rem; color: #047857;">Freigabe durch: GF / Sales Lead</span>
          </div>
          <p style="font-size: 0.78rem; color: #065F46; line-height: 1.4;">
            Angebot & personalisierte E-Mail wurden per Twenty SMTP an Kunden gesendet. Historie lückenlos synchronisiert.
          </p>
        `;
      }
    } else {
      this.toggleBtn.classList.remove('approved');
      this.statusText.textContent = 'Entwurf bereit';
      this.statusText.style.color = 'var(--ink-secondary)';

      if (this.previewBox) {
        this.previewBox.style.borderColor = 'var(--border-subtle)';
        this.previewBox.style.background = '#FFFFFF';
        this.previewBox.innerHTML = `
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--twenty-blue); font-weight: 600;">⚡ KI-ENTWURF (WARTET AUF REVIEW)</span>
            <span style="font-size: 0.7rem; color: var(--ink-muted);">0 E-Mails ohne Freigabe</span>
          </div>
          <p style="font-size: 0.78rem; color: var(--ink-secondary); line-height: 1.4;">
            „Sehr geehrter Herr Gruber, vielen Dank für Ihre Anfrage. Gerne richten wir Ihr Twenty CRM mit EU-Hosting ein...“
          </p>
        `;
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.hitlController = new HITLController();
});
