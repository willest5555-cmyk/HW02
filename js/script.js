document.addEventListener('DOMContentLoaded', () => {
  const modalButtons = document.querySelectorAll('[data-modal]');
  const overlays = document.querySelectorAll('.modal-overlay');
  const closeButtons = document.querySelectorAll('.modal-close');

  modalButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const modalId = button.dataset.modal;
      const overlay = document.getElementById(modalId);
      if (overlay) {
        overlay.classList.add('active');
      }
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      button.closest('.modal-overlay')?.classList.remove('active');
    });
  });

  overlays.forEach((overlay) => {
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });
});
