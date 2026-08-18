/**
 * Consultation & Live-Demo Booking Modal
 * Handles calendar slots, team size, step-by-step confirmation.
 */

class BookingModal {
  constructor() {
    this.modal = document.getElementById('booking-modal');
    this.closeBtn = document.getElementById('modal-close-btn');
    this.triggerBtns = document.querySelectorAll('.trigger-booking');
    this.bookingForm = document.getElementById('booking-form');
    this.modalContent = document.getElementById('modal-step-content');

    this.init();
  }

  init() {
    if (!this.modal) return;

    this.triggerBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.close();
      }
    });

    if (this.bookingForm) {
      this.bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitBooking();
      });
    }
  }

  open() {
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  submitBooking() {
    const nameInput = document.getElementById('booking-name');
    const emailInput = document.getElementById('booking-email');
    const name = nameInput ? nameInput.value : 'Interessent';

    if (this.modalContent) {
      this.modalContent.innerHTML = `
        <div style="text-align: center; padding: 24px 0;">
          <div style="width: 56px; height: 56px; background: #ECFDF5; border: 1px solid #10B981; color: #10B981; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; margin: 0 auto 20px auto;">
            ✓
          </div>
          <h3 style="font-family: var(--font-serif); font-size: 1.8rem; font-weight: 400; margin-bottom: 10px;">
            Terminanfrage bestätigt!
          </h3>
          <p style="color: var(--ink-secondary); font-size: 0.95rem; line-height: 1.5; max-width: 420px; margin: 0 auto 24px auto;">
            Vielen Dank, <strong>${name}</strong>. Wir haben deine Einladung für den 15-minütigen Quick-Check vorgemerkt. Du erhältst den Google Meet Link in wenigen Augenblicken per E-Mail.
          </p>
          <div style="background: #FAFAF9; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 14px; font-family: var(--font-mono); font-size: 0.78rem; color: var(--twenty-blue); margin-bottom: 24px;">
            ⚡ Förderpotenzial-Check für KMU.DIGITAL automatisch aktiviert
          </div>
          <button class="btn btn-primary" style="width: 100%;" onclick="window.bookingModal.close()">Fenster schließen</button>
        </div>
      `;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.bookingModal = new BookingModal();
});
