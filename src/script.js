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

// Signale dans le menu la section en cours de lecture.
const links = new Map(
  [...document.querySelectorAll('.bar a')].map((a) => [document.querySelector(a.hash), a]),
);
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) links.get(target).setAttribute('aria-current', 'true');
      else links.get(target).removeAttribute('aria-current');
    }
  },
  { rootMargin: '-45% 0px -55% 0px' },
);
for (const section of links.keys()) observer.observe(section);
