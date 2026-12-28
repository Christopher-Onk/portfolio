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

// Referme le menu du téléphone après un choix ou avec Échap.
const burger = document.querySelector('.burger');
burger.addEventListener('click', (e) => { if (e.target.closest('nav a')) burger.open = false; });
burger.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && burger.open) { burger.open = false; burger.firstElementChild.focus(); }
});

// Signale dans les menus la section en cours de lecture.
const links = [...document.querySelectorAll('header nav a')];
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      for (const a of links.filter((a) => a.hash === `#${target.id}`)) {
        if (isIntersecting) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    }
  },
  { rootMargin: '-45% 0px -55% 0px' },
);
for (const section of document.querySelectorAll('main > section')) observer.observe(section);
