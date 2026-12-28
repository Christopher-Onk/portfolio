// Copie de l'adresse e-mail. Sans JavaScript, le lien « mailto » suffit.
const button = document.querySelector('.copy');
const status = document.querySelector('[role="status"]');

if (button && navigator.clipboard) {
  const label = button.textContent;
  let timer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    let message = button.dataset.done;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      message = button.dataset.fail;
    }
    button.textContent = message;
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = label;
      status.textContent = '';
    }, 2500);
  });
}
