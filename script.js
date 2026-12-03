(() => {
  const modal = document.getElementById('enquiryModal');
  const form = document.getElementById('enquiryForm');
  const status = document.getElementById('copyStatus');
  const closeButton = modal.querySelector('.close');
  let previousFocus;

  document.getElementById('year').textContent = new Date().getFullYear();

  function openModal(event) {
    event.preventDefault();
    previousFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    form.querySelector('input').focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    status.textContent = '';
    if (previousFocus) previousFocus.focus();
  }

  document.querySelectorAll('[data-enquire]').forEach((link) => link.addEventListener('click', openModal));
  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const fields = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch('/api/submit-enquiry', {
        method: 'POST',
        body: JSON.stringify(fields),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Enquiry could not be saved.');
      status.textContent = 'Your consultation request has been received. We’ll follow up soon.';
      form.reset();
    } catch (error) {
      status.textContent = error.message === 'Failed to fetch'
        ? 'We could not reach the enquiry service. Please try again in a moment.'
        : (error.message || 'We could not save your request. Please try again.');
    }
  });
})();
