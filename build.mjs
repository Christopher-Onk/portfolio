// Génère dist/ (français à la racine, anglais dans /en). Aucune dépendance.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { contact, en, fr, siteUrl } from './src/content.mjs';
import { cvEn, cvFr } from './src/cv.mjs';

// « --web » ajoute la politique de sécurité, incompatible avec l'ouverture par double-clic.
const web = process.argv.includes('--web');

const csp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'";

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '’').replace(/ ([;:!?])/g, '\u00a0$1');
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Logos officiels. Un nom absent de cette liste (protocole, méthode) s'affiche en texte seul.
const logos = {
  HTML: 'html', CSS: 'css', JavaScript: 'javascript', TypeScript: 'typescript', JEE: 'java', PHP: 'php', Python: 'python',
  React: 'react', 'React.js': 'react', 'Next.js': 'nextjs', 'Node.js': 'nodejs', Laravel: 'laravel', Astro: 'astro', PWA: 'pwa',
  Docker: 'docker', Kubernetes: 'kubernetes', Git: 'git', Supabase: 'supabase',
  PostgreSQL: 'postgresql', MySQL: 'mysql', MongoDB: 'mongodb', 'Power BI': 'powerbi',
  Windows: 'windows', 'Windows Server': 'windows', Linux: 'linux', 'Active Directory': 'microsoft',
  'Office 365': 'microsoft365', 'Microsoft Office 365': 'microsoft365', Ubiquiti: 'ubiquiti', SAP: 'sap', ChatGPT: 'openai', Claude: 'claude',
};
const tech = (names, root) =>
  `<ul class="tech">${names.split(', ').map((n) => `<li>${logos[n] ? `<img src="${root}assets/logos/${logos[n]}.svg" width="20" height="20" alt="" decoding="async">` : ''}${esc(n)}</li>`).join('')}</ul>`;

const picture = (p, root, sizes) =>
  `<img src="${root}assets/${p.id}.webp" srcset="${root}assets/${p.id}-800.webp 800w, ${root}assets/${p.id}.webp ${p.w}w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy" decoding="async">`;

const project = (p, t, root, big) => `
      <article class="case ${big ? 'case-big' : 'case-small'}">
        <figure class="shot shot-${p.id}">
          ${picture(p, root, big ? '(min-width: 60rem) 58vw, 92vw' : '(min-width: 60rem) 44vw, 92vw')}
          ${p.note ? `<figcaption>${esc(p.note)}</figcaption>` : ''}
        </figure>
        <div class="case-text">
          <h3>${esc(p.name)}</h3>
          <p class="sector">${esc(p.sector)}</p>
          <p>${esc(p.problem)}</p>
          <p>${esc(p.answer)}</p>
          ${p.points ? `<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          <div class="stack"><span>${esc(t.work.built)}</span>${tech(p.stack, root)}</div>
          ${p.link ? `<p><a class="link" href="${attr(p.link.href)}" rel="noopener" target="_blank">${esc(p.link.label)}<span class="sr"> ${esc(t.newTab)}</span></a></p>` : ''}
        </div>
      </article>`;

function page(t) {
  const root = t.lang === 'fr' ? '' : '../';
  const otherHref = t.lang === 'fr' ? 'en/index.html' : '../index.html';
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.contact.message)}`;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Karl Christopher Obanga Ngolissa',
    jobTitle: t.path.jobs[0].role,
    address: { '@type': 'PostalAddress', addressLocality: 'Libreville', addressCountry: 'GA' },
    knowsLanguage: ['fr', 'en', 'es'],
    ...(siteUrl && { url: siteUrl, image: `${siteUrl}/assets/partage.jpg` }),
  };
  const pageUrl = siteUrl + (t.lang === 'fr' ? '/' : '/en/');
  const share = siteUrl
    ? `<link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="fr" href="${siteUrl}/">
  <link rel="alternate" hreflang="en" href="${siteUrl}/en/">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="${siteUrl}/assets/partage.jpg">
  <meta name="twitter:card" content="summary_large_image">`
    : '';

  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${web ? `<meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="referrer" content="strict-origin-when-cross-origin">` : ''}
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="theme-color" content="#352b36">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${esc(t.title)}">
  <meta property="og:description" content="${esc(t.description)}">
  ${share}
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="${root}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}style.css">
  <script src="${root}script.js" defer></script>
  <script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <a class="skip" href="#contenu">${esc(t.skip)}</a>
  <header class="top">
    <a class="name" href="${t.lang === 'fr' ? 'index.html' : '../en/index.html'}">Karl Christopher <span>Obanga Ngolissa</span></a>
    <a class="lang" href="${otherHref}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a>
  </header>

  <main id="contenu" tabindex="-1">
  <div class="hero">
    <picture class="hero-photo">
      <source media="(min-width: 60rem)" srcset="${root}assets/hero.webp">
      <img src="${root}assets/portrait.webp" width="900" height="1150" alt="${esc(t.hero.alt)}" fetchpriority="high">
    </picture>
    <div class="hero-text">
      <h1><span class="narrow">${esc(t.hero.line1)}</span> <span class="large">${esc(t.hero.line2)}</span></h1>
      <p>${esc(t.hero.text)}</p>
      <div class="actions">
        <a class="btn btn-yellow" href="#realisations">${esc(t.hero.primary)}</a>
        <a class="btn btn-line" href="#contact">${esc(t.hero.secondary)}</a>
      </div>
    </div>
  </div>

    <nav class="bar" aria-label="${esc(t.nav.label)}">
      <a href="#realisations">${esc(t.nav.work)}</a>
      <a href="#savoir-faire">${esc(t.nav.skills)}</a>
      <a href="#parcours">${esc(t.nav.path)}</a>
      <a href="#contact">${esc(t.nav.contact)}</a>
    </nav>

    <section class="work" id="realisations">
      <div class="intro">
        <h2>${esc(t.work.title)}</h2>
        <p>${esc(t.work.intro)}</p>
      </div>${t.work.items.slice(0, 3).map((p) => project(p, t, root, true)).join('')}
      <div class="pair">${t.work.items.slice(3).map((p) => project(p, t, root, false)).join('')}
      </div>
    </section>

    <section class="company" aria-labelledby="axiora">
      <img src="${root}assets/axiora.svg" width="546" height="194" alt="" loading="lazy">
      <div>
        <h2 id="axiora">${esc(t.company.title)}</h2>
        <p>${esc(t.company.text)}</p>
        <ul>${t.company.offers.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="skills" id="savoir-faire">
      <div class="intro">
        <h2>${esc(t.skills.title)}</h2>
        <p>${esc(t.skills.intro)}</p>
      </div>
      <ol class="layers">
        ${t.skills.layers.map((l, i) => `<li class="layer l${i + 1}">
          <h3>${esc(l.name)}</h3>
          <p>${esc(l.text)}</p>
          <div class="tools">${tech(l.tools, root)}</div>
        </li>`).join('\n        ')}
      </ol>
    </section>

    <section class="path" id="parcours">
      <h2>${esc(t.path.title)}</h2>
      <div class="path-grid">
        <div>
          <h3 class="sub">${esc(t.path.jobsTitle)}</h3>
          ${t.path.jobs.map((j) => `<article class="job">
            <p class="when">${esc(j.when)}</p>
            <div>
              <h4>${esc(j.role)}</h4>
              <p class="where">${esc(j.where)}</p>
              <p>${esc(j.text)}</p>
            </div>
          </article>`).join('\n          ')}
        </div>
        <div>
          <h3 class="sub">${esc(t.path.eduTitle)}</h3>
          <ul class="edu">
            ${t.path.edu.map((e) => `<li><strong>${esc(e.name)}</strong>${e.where ? `<span>${esc(e.where)}</span>` : ''}${e.href ? `<a class="link" href="${attr(e.href)}" target="_blank" rel="noopener">${esc(t.path.verify)}<span class="sr"> ${esc(e.name)} ${esc(t.newTab)}</span></a>` : ''}</li>`).join('\n            ')}
          </ul>
          <h3 class="sub">${esc(t.path.langTitle)}</h3>
          <p>${esc(t.path.langs)}</p>
        </div>
      </div>
    </section>

  <section class="contact" id="contact">
    <h2>${esc(t.contact.title)}</h2>
    <div class="contact-grid">
      <div>
        <p class="lead">${esc(t.contact.text)}</p>
        <div class="actions">
          <a class="btn btn-yellow" href="${attr(wa)}" target="_blank" rel="noopener">${esc(t.contact.whatsapp)}<span class="sr"> ${esc(t.newTab)}</span></a>
          <a class="btn btn-line" href="cv/index.html">${esc(t.contact.cv)}</a>
        </div>
      </div>
      <address>
        <a class="mail" href="mailto:${contact.email}">${contact.email}</a>
        <button type="button" class="copy" data-copy="${contact.email}" data-done="${esc(t.contact.copied)}" data-fail="${esc(t.contact.copyFail)}" hidden>${esc(t.contact.copy)}</button>
        <a href="tel:${contact.phone}">${contact.phoneLabel}</a>
        <span>${esc(t.contact.place)}</span>
      </address>
    </div>
    <p class="sr" role="status" aria-live="polite"></p>
  </section>
  </main>
</body>
</html>
`.replace(/^\s*\n/gm, '');
}

function cvPage(t, c) {
  const root = t.lang === 'fr' ? '../' : '../../';
  const other = t.lang === 'fr' ? '../en/cv/index.html' : '../../cv/index.html';
  const block = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${web ? `<meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="referrer" content="strict-origin-when-cross-origin">` : ''}
  <title>${esc(c.title)}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="theme-color" content="#141b34">
  <link rel="canonical" href="${siteUrl}${t.lang === 'fr' ? '/cv/' : '/en/cv/'}">
  <link rel="alternate" hreflang="fr" href="${siteUrl}/cv/">
  <link rel="alternate" hreflang="en" href="${siteUrl}/en/cv/">
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="${root}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}style.css">
</head>
<body class="cv-body" data-print="${esc(c.print)}">
  <nav class="cv-nav" aria-label="${esc(t.nav.label)}">
    <a href="../index.html">${esc(c.back)}</a>
    <a href="${other}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a>
  </nav>
  <main class="cv">
    <header>
      <h1>Karl Christopher Obanga Ngolissa</h1>
      <p class="cv-roles">${c.roles.map(esc).join(' | ')}</p>
      <ul class="cv-contact"><li><a href="tel:${contact.phone}">${contact.phoneLabel}</a></li><li><a href="mailto:${contact.email}">${contact.email}</a></li><li>${esc(c.place)}</li></ul>
    </header>
    <div class="cv-main">
      ${block(c.profileTitle, c.profile.map((p) => `<p>${esc(p)}</p>`).join(''))}
      ${block(c.jobsTitle, c.jobs.map((j) => `<article><h3>${esc(j.role)}</h3><p class="cv-where">${esc(j.where)}<br>${esc(j.when)}</p><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join(''))}
    </div>
    <div class="cv-side">
      ${block(c.eduTitle, `<ul class="cv-edu">${c.edu.map(([a, b]) => `<li><strong>${esc(a)}</strong>${b ? `<span>${esc(b)}</span>` : ''}</li>`).join('')}</ul>`)}
      ${block(c.skillsTitle, c.skills.map((s) => `<h3>${esc(s.name)}</h3>${tech(s.tech, root)}${s.text ? `<p>${esc(s.text)}</p>` : ''}`).join(''))}
      ${block(c.langTitle, `<ul>${c.langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`)}
      ${block(c.qualTitle, `<p>${esc(c.qual)}</p>`)}
      ${block(c.hobbyTitle, `<p>${esc(c.hobby)}</p>`)}
    </div>
  </main>
</body>
</html>
`.replace(/^\s*\n/gm, '');
}

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/cv', { recursive: true });
mkdirSync('dist/en/cv', { recursive: true });
cpSync('src/assets', 'dist/assets', { recursive: true });
cpSync('src/fonts', 'dist/fonts', { recursive: true });
cpSync('src/style.css', 'dist/style.css');
cpSync('src/script.js', 'dist/script.js');
writeFileSync('dist/index.html', page(fr));
writeFileSync('dist/en/index.html', page(en));
writeFileSync('dist/cv/index.html', cvPage(fr, cvFr));
writeFileSync('dist/en/cv/index.html', cvPage(en, cvEn));
if (web) writeFileSync('dist/.nojekyll', '');
console.log('Site généré dans dist/');
