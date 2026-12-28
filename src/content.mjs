// Tous les textes du site. Modifier ici, puis lancer : npm run build
// Règle : uniquement des faits vérifiables (CV, certificats, projets réels).

export const contact = {
  email: 'christopherkarl16@gmail.com',
  phoneLabel: '+241 074 89 16 83',
  phone: '+24174891683',
  whatsapp: '24174891683',
  cv: 'assets/cv-karl-christopher-obanga-ngolissa.pdf',
};

// Adresse du site en ligne (sans barre finale). Elle active l'image de partage pour WhatsApp, LinkedIn, etc.
export const siteUrl = 'https://christopher-onk.github.io/portfolio';

const certs = {
  ai: 'https://coursera.org/verify/YCUWS1IGALSQ',
  fintech: 'https://coursera.org/verify/E745GAIWOJH0',
};

export const fr = {
  lang: 'fr',
  title: 'Karl Christopher Obanga Ngolissa, ingénieur IT et développeur web à Libreville',
  description:
    "Ingénieur IT support et développeur web à Libreville, Gabon. Réseaux, postes et comptes d'un site portuaire, et applications web conçues pour des métiers réels.",
  skip: 'Aller au contenu',
  newTab: '(nouvel onglet)',
  nav: { work: 'Réalisations', skills: 'Savoir-faire', path: 'Parcours', contact: 'Contact', label: 'Navigation principale' },
  other: { label: 'English', short: 'EN', lang: 'en' },
  hero: {
    line1: 'Du câble',
    line2: "à l'interface",
    text:
      "Je suis ingénieur IT et développeur web à Libreville. Je maintiens les réseaux et les postes d'un site portuaire, et je conçois des applications pour des métiers qui travaillent encore sur papier ou sur tableur.",
    primary: 'Voir les réalisations',
    secondary: 'Me contacter',
    alt: 'Portrait de Karl Christopher Obanga Ngolissa en costume bleu marine et chemise blanche',
  },
  work: {
    title: 'Cinq outils, cinq problèmes concrets',
    intro: "Un port, la route, une entreprise, un budget personnel. Chaque projet part d'une situation précise au Gabon.",
    built: 'Conçu avec',
    items: [
      {
        id: 'portops', name: 'PortOps Manpower', sector: 'Opérations portuaires', w: 1351, h: 800,
        problem: "Sur un port, il faut mobiliser les équipes à chaque escale, valider leurs prestations et connaître le coût réel.",
        answer: "J'ai conçu une application où les règles critiques (quantités, tarifs, périodes, statuts) sont garanties par la base de données elle-même. Elles tiennent même si l'on contourne l'écran.",
        points: ['Mobilisation par escale et par métier', "Circuit de validation et journal d'audit", 'Rapports exportables en Excel et en PDF', 'Connexion Google ou Microsoft, droits par rôle'],
        stack: 'Next.js, PostgreSQL, Docker, Kubernetes',
        alt: 'Écran des rapports de PortOps Manpower : effectifs par jour, répartition par métier et coûts en FCFA',
        note: 'Données de démonstration',
      },
      {
        id: 'nzilifimb', name: 'NZILIFIMB', sector: 'Sécurité routière', w: 1400, h: 815,
        problem: "Après un accident, citoyens, forces de l'ordre, assureurs, garages et hôpitaux suivent chacun leur propre dossier.",
        answer: "J'ai réuni tous ces acteurs autour d'un dossier unique, utilisable depuis un téléphone, y compris sans connexion.",
        points: ["Déclaration d'un incident depuis le téléphone", 'Un espace dédié à chaque acteur', "Alerte SOS pour les urgences", 'Dossiers numérotés par province'],
        stack: 'Next.js, Supabase, application installable',
        alt: "Page d'accueil de NZILIFIMB, avec l'application de déclaration d'incident sur téléphone",
      },
      {
        id: 'donia', name: 'Donia Finance', sector: 'Finances personnelles', w: 1400, h: 960,
        problem: "L'argent sort en espèces, par Airtel Money, par Moov Money ou par la banque. En fin de mois, difficile de dire où il est passé.",
        answer: "J'ai conçu une application où une dépense se note en quelques secondes, même sans réseau. Tout est d'abord enregistré sur le téléphone, puis sauvegardé au retour de la connexion.",
        points: ['Dépenses du mois classées par catégorie', 'Comparaison avec le mois précédent, au même jour', 'Transferts entre comptes, sans fausser les totaux', "Export des données et masquage des montants"],
        stack: 'React, TypeScript, PostgreSQL, application installable',
        alt: "Trois écrans de Donia Finance : saisie d'une dépense, bilan du mois par catégorie et liste des opérations",
        note: 'Données fictives',
      },
      {
        id: 'igno', name: 'Data Synergie IGNO', sector: 'Services numériques', w: 1400, h: 815,
        problem: "Une entreprise de Libreville propose des activités variées, difficiles à saisir d'un coup d'œil.",
        answer: "Un site vitrine rapide qui ordonne ses services et mène le visiteur jusqu'à la prise de contact.",
        stack: 'Astro, TypeScript',
        alt: "Page d'accueil du site de Data Synergie IGNO",
        link: { href: 'https://datasynergieigno.onrender.com/', label: 'Visiter le site' },
      },
      {
        id: 'lizeco', name: 'Liz Eco', sector: 'Finances personnelles', w: 1400, h: 812,
        problem: 'Chaque mois, un salaire à répartir entre charges, quotidien, épargne et projets, sans vision de ce qui reste.',
        answer: 'Une application en FCFA, pensée pour le téléphone, qui propose la répartition et suit les dépenses.',
        stack: 'Next.js, PostgreSQL',
        alt: 'Écran de connexion de Liz Eco : revenus, charges, dépenses, épargne, projets et dettes',
      },
    ],
  },
  company: {
    title: "Je fonde Axiora Digital",
    text: "Beaucoup de démarches au Gabon passent encore par le papier, des classeurs et des fichiers dispersés. J'ai lancé Axiora Digital, en cours de création à Libreville, pour les remplacer par des outils simples, qui marchent aussi quand le réseau est lent.",
    offers: ['Logiciels sur mesure', 'Sites internet', 'Applications installables', 'Agents IA', 'Automatisation'],
  },
  skills: {
    title: 'Je connais chaque couche entre la prise et l’écran',
    intro: "Quand une application est lente, la cause peut être un câble, un droit d'accès ou une requête. Je sais chercher aux trois endroits.",
    layers: [
      { name: 'Câble', text: 'Suivi des travaux de fibre optique, de baies informatiques, de câblage et de vidéosurveillance.', tools: 'Fibre, antennes Ubiquiti, CCTV' },
      { name: 'Réseau', text: 'Configuration et dépannage du réseau, du Wi-Fi et des imprimantes partagées.', tools: 'TCP/IP, DNS, DHCP' },
      { name: 'Postes et comptes', text: "Déploiement des postes, rattachement au domaine, droits d'accès, et sensibilisation des utilisateurs au phishing.", tools: 'Windows, Active Directory, Office 365' },
      { name: 'Données', text: 'Modélisation des bases, sauvegardes et tableaux de bord pour décider.', tools: 'PostgreSQL, MySQL, MongoDB, Power BI' },
      { name: 'Automatisation', text: "Suppression des saisies répétitives et intégration de l'intelligence artificielle dans les processus.", tools: 'Python, machine learning, IA générative' },
      { name: 'Application', text: 'Développement complet, du modèle de données à la mise en ligne.', tools: 'Next.js, React, Node.js, Laravel, Docker' },
      { name: 'Interface', text: "Des écrans clairs, conçus d'abord pour le téléphone et pour les connexions instables.", tools: 'HTML, CSS, JavaScript, PWA' },
    ],
  },
  path: {
    title: 'Parcours',
    jobsTitle: 'Expérience',
    jobs: [
      { when: "Depuis février 2026", role: 'Ingénieur IT support et administrateur réseau', where: 'Human Resource Service Gabon (HSD), en mission à Owendo Mineral Port', text: "Support sur site et à distance, comptes et droits d'accès, sauvegardes, supervision des travaux réseau et de la vidéosurveillance, gestion de la flotte de cartes SIM et réduction de ses coûts." },
      { when: 'Février 2025 à février 2026', role: 'Stagiaire IT support, un an', where: 'Owendo Mineral Port, groupe Arise', text: 'Assistance de premier niveau, installation des postes, migration vers le domaine Active Directory, configuration réseau et maintenance préventive.' },
    ],
    eduTitle: 'Formation',
    edu: [
      { name: "Niveau Master 2, systèmes d'information et de décision" },
      { name: 'Licence professionnelle, informatique de gestion', where: 'UCAO, Dakar, 2021' },
      { name: 'Google AI Essentials', where: 'Google, Coursera, 2024', href: certs.ai },
      { name: 'FinTech Foundations and Overview', where: 'Hong Kong University of Science and Technology, Coursera, 2024', href: certs.fintech },
    ],
    verify: 'Vérifier le certificat',
    langTitle: 'Langues',
    langs: 'Français (langue maternelle), anglais et espagnol (niveau intermédiaire).',
  },
  contact: {
    title: 'Parlons de votre projet ou de votre équipe',
    text: 'Un poste à pourvoir, un parc à remettre en ordre, une application à créer : dites-moi où ça bloque.',
    whatsapp: 'Écrire sur WhatsApp',
    message: "Bonjour Karl Christopher, j'ai vu votre portfolio et j'aimerais échanger avec vous.",
    copy: "Copier l'adresse",
    copied: 'Adresse copiée',
    copyFail: 'Copie impossible : sélectionnez l’adresse',
    cv: 'Télécharger le CV (PDF)',
    place: 'Libreville, Gabon',
  },
};

export const en = {
  lang: 'en',
  title: 'Karl Christopher Obanga Ngolissa, IT engineer and web developer in Libreville',
  description:
    'IT support engineer and web developer in Libreville, Gabon. Networks, workstations and accounts for a port site, and web applications designed for real jobs.',
  skip: 'Skip to content',
  newTab: '(new tab)',
  nav: { work: 'Work', skills: 'Skills', path: 'Background', contact: 'Contact', label: 'Main navigation' },
  other: { label: 'Français', short: 'FR', lang: 'fr' },
  hero: {
    line1: 'From cable',
    line2: 'to interface',
    text:
      'I am an IT engineer and web developer in Libreville, Gabon. I maintain the networks and workstations of a port site, and I design applications for teams that still run on paper or spreadsheets.',
    primary: 'See my work',
    secondary: 'Get in touch',
    alt: 'Portrait of Karl Christopher Obanga Ngolissa in a navy suit and white shirt',
  },
  work: {
    title: 'Five tools for five concrete problems',
    intro: 'A port, the road, a company, a personal budget. Each project starts from a specific situation in Gabon.',
    built: 'Built with',
    items: [
      {
        ...fr.work.items[0], sector: 'Port operations',
        problem: 'A port has to assign crews to every vessel call, approve their work and know what it really cost.',
        answer: 'I designed an application where the critical rules (quantities, rates, periods, statuses) are enforced by the database itself. They hold even if someone bypasses the screen.',
        points: ['Crew assignment by vessel call and trade', 'Approval workflow and audit log', 'Reports exported to Excel and PDF', 'Google or Microsoft sign-in, role-based access'],
        alt: 'PortOps Manpower reports screen: daily headcount, breakdown by trade and costs in CFA francs',
        note: 'Demonstration data, interface in French',
      },
      {
        ...fr.work.items[1], sector: 'Road safety',
        problem: 'After an accident, citizens, police, insurers, garages and hospitals each keep their own file.',
        answer: 'I brought them all together around a single case file that works from a phone, even offline.',
        points: ['Incident reporting from a phone', 'A dedicated space for each party', 'SOS alert for emergencies', 'Case files numbered by province'],
        stack: 'Next.js, Supabase, installable web app',
        alt: 'NZILIFIMB home page, with the incident reporting app shown on a phone',
      },
      {
        ...fr.work.items[2], sector: 'Personal finance',
        problem: 'Money goes out in cash, through Airtel Money, Moov Money or the bank. By the end of the month, it is hard to say where it went.',
        answer: 'I designed an application where an expense is logged in seconds, even offline. Everything is saved on the phone first, then backed up when the connection returns.',
        points: ['Monthly spending sorted by category', 'Comparison with the previous month, to the same day', 'Transfers between accounts that never skew totals', 'Data export and hidden amounts'],
        stack: 'React, TypeScript, PostgreSQL, installable web app',
        alt: 'Three Donia Finance screens: adding an expense, monthly summary by category and list of transactions',
        note: 'Fictional data, interface in French',
      },
      {
        ...fr.work.items[3], sector: 'Digital services',
        problem: 'A Libreville company offers a wide range of services that are hard to grasp at a glance.',
        answer: 'A fast website that puts its services in order and leads visitors to get in touch.',
        alt: 'Data Synergie IGNO home page',
        link: { href: 'https://datasynergieigno.onrender.com/', label: 'Visit the website' },
      },
      {
        ...fr.work.items[4], sector: 'Personal finance',
        problem: 'Every month, one salary to split between bills, daily life, savings and plans, with no view of what is left.',
        answer: 'A phone-first application in CFA francs that suggests the split and tracks spending.',
        alt: 'Liz Eco sign-in screen: income, bills, spending, savings, projects and debts',
      },
    ],
  },
  company: {
    title: 'I am founding Axiora Digital',
    text: 'In Gabon, many processes still run on paper, binders and scattered files. I started Axiora Digital, now being set up in Libreville, to replace them with simple tools that keep working when the network is slow.',
    offers: ['Custom software', 'Websites', 'Installable apps', 'AI agents', 'Automation'],
  },
  skills: {
    title: 'I know every layer between the socket and the screen',
    intro: 'When an application is slow, the cause may be a cable, an access right or a query. I know how to look in all three places.',
    layers: [
      { name: 'Cable', text: 'Oversight of fibre optic, server rack, cabling and video surveillance works.', tools: 'Fibre, Ubiquiti antennas, CCTV' },
      { name: 'Network', text: 'Configuration and troubleshooting of networks, Wi-Fi and shared printers.', tools: 'TCP/IP, DNS, DHCP' },
      { name: 'Devices and accounts', text: 'Workstation deployment, domain enrolment, access rights, and phishing awareness for users.', tools: 'Windows, Active Directory, Office 365' },
      { name: 'Data', text: 'Database design, backups and dashboards that support decisions.', tools: 'PostgreSQL, MySQL, MongoDB, Power BI' },
      { name: 'Automation', text: 'Removing repetitive data entry and bringing artificial intelligence into business processes.', tools: 'Python, machine learning, generative AI' },
      { name: 'Application', text: 'Full development, from the data model to going live.', tools: 'Next.js, React, Node.js, Laravel, Docker' },
      { name: 'Interface', text: 'Clear screens, designed first for phones and unstable connections.', tools: 'HTML, CSS, JavaScript, PWA' },
    ],
  },
  path: {
    title: 'Background',
    jobsTitle: 'Experience',
    jobs: [
      { when: 'Since February 2026', role: 'IT support engineer and network administrator', where: 'Human Resource Service Gabon (HSD), on assignment at Owendo Mineral Port', text: 'On-site and remote support, accounts and access rights, backups, oversight of network and video surveillance works, management of the SIM card fleet and reduction of its costs.' },
      { when: 'February 2025 to February 2026', role: 'IT support intern, one year', where: 'Owendo Mineral Port, Arise Group', text: 'First-level support, workstation installation, migration to the Active Directory domain, network configuration and preventive maintenance.' },
    ],
    eduTitle: 'Education',
    edu: [
      { name: 'Master 2 level, information and decision systems' },
      { name: "Professional bachelor's degree, business computing", where: 'UCAO, Dakar, 2021' },
      { name: 'Google AI Essentials', where: 'Google, Coursera, 2024', href: certs.ai },
      { name: 'FinTech Foundations and Overview', where: 'Hong Kong University of Science and Technology, Coursera, 2024', href: certs.fintech },
    ],
    verify: 'Verify the certificate',
    langTitle: 'Languages',
    langs: 'French (native), English and Spanish (intermediate).',
  },
  contact: {
    title: 'Let’s talk about your project or your team',
    text: 'A position to fill, an IT estate to put back in order, an application to create: tell me where it hurts.',
    whatsapp: 'Message me on WhatsApp',
    message: 'Hello Karl Christopher, I saw your portfolio and would like to talk with you.',
    copy: 'Copy address',
    copied: 'Address copied',
    copyFail: 'Copy failed: please select the address',
    cv: 'Download my CV (PDF, in French)',
    place: 'Libreville, Gabon',
  },
};
