const button = document.querySelector('[data-copy-email]');

if (button && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
  const status = button.nextElementSibling;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copyEmail);
      status.textContent = button.dataset.copied;
    } catch {
      status.textContent = button.dataset.failed;
    }
  });
}
