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

// Icônes de l'interface, au trait.
const paths = { arrow: 'M7 17 17 7M9 7h8v8', menu: 'M4 7h16M4 12h16M4 17h16' };
const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${paths[n]}"/></svg>`;

// Signature : une prise RJ45, silhouette du logo et du cadre du portrait.
const mark = '<svg class="mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path class="jack" d="M2 29V13h5V8h5V3h8v5h5v5h5v16z"/><path class="pins" d="M7 29v-7M11.5 29v-7M16 29v-7M20.5 29v-7M25 29v-7"/></svg>';

// Rendus 3D du câble : décoratifs, produits par outils/cable3d.py.
const cable = (root, name, w, h, cls) => `<img class="${cls}" src="${root}assets/cable/${name}.webp" width="${w}" height="${h}" alt="" decoding="async">`;

const project = (p, t, root) => `
        <article class="project">
          <div class="shot">${picture(p, root, '(min-width: 64rem) 42rem, 92vw')}</div>
          <div class="project-text">
            <p class="sector">${esc(p.sector)}</p>
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.problem)}</p>
            <p>${esc(p.answer)}</p>
            ${p.points ? `<ul class="points">${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
            ${tech(p.stack, root)}
            ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
            ${p.link ? `<a class="link" href="${attr(p.link.href)}" rel="noopener" target="_blank">${esc(p.link.label)}<span class="sr"> ${esc(t.newTab)}</span></a>` : ''}
          </div>
        </article>`;

function page(t) {
  const root = t.lang === 'fr' ? '' : '../';
  const otherHref = t.lang === 'fr' ? 'en/index.html' : '../index.html';
  const menu = [['savoir-faire', 'skills'], ['realisations', 'work'], ['parcours', 'path'], ['axiora', 'company'], ['contact', 'contact']]
    .map(([id, k]) => `<a href="#${id}">${esc(t.nav[k])}</a>`).join('');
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
  <meta name="theme-color" content="#ffffff">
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
    <a class="brand" href="index.html">${mark}Karl Christopher</a>
    <nav class="nav" aria-label="${esc(t.nav.label)}">${menu}</nav>
    <a class="lang" href="${otherHref}" lang="${t.other.lang}" hreflang="${t.other.lang}"><span>${t.other.short}</span><span class="sr"> ${t.other.label}</span></a>
    <details class="burger">
      <summary aria-label="${esc(t.nav.menu)}">${icon('menu')}</summary>
      <nav aria-label="${esc(t.nav.label)}">${menu}</nav>
    </details>
  </header>

  <main id="contenu" tabindex="-1">
    <section class="hero">
      <div class="hero-text">
        <h1><span class="name">Karl Christopher Obanga Ngolissa</span> <span class="role">${esc(t.hero.role)}</span> <span class="motto"><span class="narrow">${esc(t.hero.line1)}</span> <span class="large">${esc(t.hero.line2)}</span></span></h1>
        <p class="lead">${esc(t.hero.text)}</p>
        <div class="actions">
          <a class="btn btn-fill" href="#realisations">${esc(t.hero.primary)}</a>
          <a class="btn btn-line" href="cv/index.html">${esc(t.hero.cv)}</a>
        </div>
      </div>
      <div class="plug">
        <div class="portrait"><img src="${root}assets/portrait.webp" srcset="${root}assets/portrait-560.webp 560w, ${root}assets/portrait.webp 900w" sizes="(min-width: 64rem) 24rem, 80vw" width="900" height="1010" alt="${esc(t.hero.alt)}" fetchpriority="high"></div>
        ${cable(root, 'faisceau', 416, 270, 'wires')}
      </div>
    </section>

    <section class="layers" id="savoir-faire">
      <div class="head"><h2>${esc(t.skills.title)}</h2><p>${esc(t.skills.text)}</p></div>
      ${t.skills.groups.map((g) => `<div class="layer"><div><h3>${esc(g.name)}</h3><p>${esc(g.text)}</p></div>${tech(g.tech, root)}</div>`).join('\n      ')}
      <p class="outlet">${cable(root, 'fiche', 270, 140, 'fiche')}<a class="btn" href="#realisations">${esc(t.skills.next)}</a></p>
    </section>

    <section class="work" id="realisations">
      <div class="head"><h2>${esc(t.work.title)}</h2><p>${esc(t.work.intro)}</p></div>
      <div class="projects">${t.work.items.map((p) => project(p, t, root)).join('')}
      </div>
    </section>

    <section class="path" id="parcours">
      <h2>${esc(t.path.title)}</h2>
      <div class="row">
        <h3>${esc(t.path.jobsTitle)}</h3>
        <div>
          ${t.path.jobs.map((j) => `<article class="job">
            <h4>${esc(j.role)}</h4>
            <p class="where">${esc(j.where)}<br>${esc(j.when)}</p>
            <p>${esc(j.text)}</p>
          </article>`).join('\n          ')}
        </div>
      </div>
      <div class="row">
        <h3>${esc(t.path.eduTitle)}</h3>
        <ul class="edu">
          ${t.path.edu.map((e) => `<li><strong>${esc(e.name)}</strong>${e.where ? `<span>${esc(e.where)}</span>` : ''}${e.href ? `<a class="link" href="${attr(e.href)}" target="_blank" rel="noopener">${esc(t.path.verify)}<span class="sr"> ${esc(e.name)} ${esc(t.newTab)}</span></a>` : ''}</li>`).join('\n          ')}
        </ul>
      </div>
      <div class="row">
        <h3>${esc(t.path.langTitle)}</h3>
        <p>${esc(t.path.langs)}</p>
      </div>
    </section>

    <section class="company" id="axiora">
      <img src="${root}assets/axiora.svg" width="546" height="194" alt="" loading="lazy">
      <div>
        <h2>${esc(t.company.title)}</h2>
        <p>${esc(t.company.text)}</p>
        <ul class="offers">${t.company.offers.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="contact" id="contact">
      <div>
        <h2>${esc(t.contact.title)}</h2>
        <p>${esc(t.contact.text)}</p>
        <a class="btn btn-light" href="${attr(wa)}" target="_blank" rel="noopener">${esc(t.contact.whatsapp)}<span class="sr"> ${esc(t.newTab)}</span></a>
      </div>
      <address>
        <p><span>${esc(t.contact.mail)}</span><a href="mailto:${contact.email}">${contact.email}</a><button type="button" class="copy" data-copy="${contact.email}" data-done="${esc(t.contact.copied)}" data-fail="${esc(t.contact.copyFail)}" hidden>${esc(t.contact.copy)}</button></p>
        <p><span>${esc(t.contact.phone)}</span><a href="tel:${contact.phone}">${contact.phoneLabel}</a></p>
        <p><span>GitHub</span><a href="${contact.github}" target="_blank" rel="me noopener">Christopher-Onk<span class="sr"> ${esc(t.newTab)}</span></a></p>
        <p><span>${esc(t.contact.based)}</span>${esc(t.contact.place)}</p>
      </address>
      <p class="sr" role="status" aria-live="polite"></p>
    </section>
  </main>
  <footer><p>© ${new Date().getFullYear()} Karl Christopher Obanga Ngolissa. ${esc(t.contact.rights)}</p><p>${esc(t.contact.made)}</p></footer>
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
  <meta name="theme-color" content="#14181f">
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
