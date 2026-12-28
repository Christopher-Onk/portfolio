// Contenu du CV affiché sur le site (pages cv/ et en/cv/). Il n'y a volontairement aucun fichier à télécharger.
// Ne jamais écrire ici le numéro PNPE : ce dépôt est public.

const duties = {
  fr: {
    access: "Administration des comptes utilisateurs et des droits d'accès ; migration des machines dans le domaine (Active Directory).",
    security: 'Sensibilisation quotidienne des utilisateurs à la sécurité informatique : phishing, mots de passe, sauvegarde des données, bonnes pratiques.',
    sap: "Création des demandes d'achat (PR) et réservations de matériel du département informatique sur SAP.",
    backup: 'Gestion des sauvegardes ; contribution à la sécurisation et à la disponibilité des systèmes et des données.',
    office: 'Installation et support des logiciels et applications : Microsoft Office 365.',
  },
  en: {
    access: 'Administration of user accounts and access rights; joining machines to the Active Directory domain.',
    security: 'Daily user awareness of IT security: phishing, passwords, data backup, good practice.',
    sap: 'Purchase requests (PR) and equipment reservations for the IT department in SAP.',
    backup: 'Backup management; contribution to the security and availability of systems and data.',
    office: 'Installation and support of software and applications: Microsoft Office 365.',
  },
};

export const cvFr = {
  title: 'CV de Karl Christopher Obanga Ngolissa',
  back: 'Retour au portfolio',
  print: 'Ce CV se consulte en ligne : https://christopher-onk.github.io/portfolio/cv/',
  roles: ['Ingénieur IT Support', 'Assistant Informatique', 'Administrateur Système'],
  place: 'Libreville, Gabon',
  eduTitle: 'Formation',
  edu: [
    ["Niveau d'étude : Master 2, Systèmes d'Information et de Décision"],
    ['2024 : Certificat en Intelligence Artificielle', 'Google'],
    ['2024 : Certificat en FinTech', 'Université HKUST'],
    ['2021 : Licence Professionnelle, Informatique de Gestion', 'UCAO, Dakar (Sénégal)'],
    ['2017 : Baccalauréat', "Lycée de l'Excellence, Franceville (Gabon)"],
    ['2013 : BEPC', 'Lycée Jean Stanislas Migolet, Koula-Moutou (Gabon)'],
  ],
  skillsTitle: 'Compétences techniques',
  skills: [
    { name: 'Support & Réseau', tech: 'Windows Server, Linux, Active Directory, Ubiquiti, SAP', text: "Administration réseau, diagnostic et résolution d'incidents, support aux utilisateurs, maintenance matérielle et logicielle, gestion du parc informatique." },
    { name: 'Développement Web', tech: 'HTML, CSS, JavaScript, JEE, PHP, Python, React.js, Next.js, SQL' },
    { name: 'Intelligence Artificielle, Automatisation & Data', tech: 'ChatGPT, Claude', text: 'Machine Learning, Deep Learning, NLP, prompt engineering, automatisation des processus métiers, optimisation des workflows, tableaux de bord interactifs, analyse de données.' },
    { name: 'Bases de données', tech: 'MySQL, PostgreSQL, MongoDB' },
    { name: 'Outils & Frameworks', tech: 'Git, Docker, Laravel, React, Node.js' },
    { name: 'Bureautique', tech: 'Microsoft Office 365, Power BI' },
  ],
  langTitle: 'Langues',
  langs: ['Français : natif', 'Anglais : intermédiaire', 'Espagnol : intermédiaire'],
  qualTitle: 'Qualités',
  qual: "Rigueur, sens du service, réactivité, gestion du stress, communication, esprit d'équipe, capacité d'adaptation.",
  hobbyTitle: "Centres d'intérêt",
  hobby: 'Sport, lecture, musique.',
  profileTitle: 'Profil professionnel',
  profile: [
    "Ingénieur IT Support spécialisé en systèmes d'information, assistance utilisateurs, administration systèmes et réseaux et maintenance des infrastructures informatiques. Expérimenté en gestion de parc informatique, support technique à distance et de proximité ainsi qu'en résolution d'incidents matériels, logiciels et réseau. Compétences complémentaires en développement web et mobile, gestion de bases de données, technologies e-business, systèmes décisionnels, Intelligence Artificielle, Automatisation et Data.",
    'Reconnu pour ma réactivité, ma rigueur et mon sens du service, je contribue à la disponibilité des infrastructures et à la continuité des activités informatiques.',
  ],
  jobsTitle: 'Expérience professionnelle',
  jobs: [
    {
      role: 'Ingénieur IT Support | Assistant Informatique | Administrateur Système',
      where: 'Human Resource Service Gabon (HSD), CDD', when: '13/02/2026 – En cours',
      points: [
        'Support technique aux utilisateurs sur site et à distance ; diagnostic et résolution des incidents matériels, logiciels et réseau.',
        duties.fr.access,
        'Maintenance préventive et corrective du parc informatique et des imprimantes réseau ; configuration et déploiement des postes Windows.',
        "Suivi et documentation des incidents techniques ; contribution à l'amélioration continue des services IT.",
        'Gestion des SIM flotte (création, reconfiguration, réduction des coûts) ; supervision des installations CCTV et des travaux réseau (fibre optique, rack informatique, câblage, antennes Ubiquiti).',
        duties.fr.security, duties.fr.sap, duties.fr.backup, duties.fr.office,
      ],
    },
    {
      role: 'Stagiaire IT Support | Assistant Informatique | Technicien Informatique',
      where: 'Owendo Mineral Port, groupe Arise', when: '24/02/2025 – 24/02/2026 (1 an)',
      points: [
        'Assistance technique de premier niveau aux utilisateurs ; installation, configuration et maintenance des postes informatiques.',
        'Migration des machines dans le domaine (Active Directory) ; dépannage des équipements informatiques et périphériques.',
        'Participation à la gestion du parc informatique et support des outils Microsoft Office 365.',
        'Assistance à la configuration réseau (TCP/IP, Wi-Fi, imprimantes) ; participation aux opérations de maintenance préventive.',
        'Gestion des SIM flotte (création, reconfiguration, nettoyage, réduction des coûts) ; contribution à la sécurisation et à la disponibilité des systèmes informatiques.',
        duties.fr.sap, duties.fr.security, duties.fr.backup, duties.fr.office,
      ],
    },
  ],
};

export const cvEn = {
  title: 'CV of Karl Christopher Obanga Ngolissa',
  back: 'Back to the portfolio',
  print: 'This CV is available online: https://christopher-onk.github.io/portfolio/en/cv/',
  roles: ['IT Support Engineer', 'IT Assistant', 'System Administrator'],
  place: 'Libreville, Gabon',
  eduTitle: 'Education',
  edu: [
    ['Education level: Master 2, Information and Decision Systems'],
    ['2024: Certificate in Artificial Intelligence', 'Google'],
    ['2024: Certificate in FinTech', 'HKUST'],
    ["2021: Professional Bachelor's Degree, Business Computing", 'UCAO, Dakar (Senegal)'],
    ['2017: Baccalauréat (High School Diploma)', "Lycée de l'Excellence, Franceville (Gabon)"],
    ['2013: BEPC (Lower Secondary Certificate)', 'Lycée Jean Stanislas Migolet, Koula-Moutou (Gabon)'],
  ],
  skillsTitle: 'Technical skills',
  skills: [
    { ...cvFr.skills[0], name: 'Support & Networking', text: 'Network administration, incident diagnosis and resolution, user support, hardware and software maintenance, IT asset management.' },
    { ...cvFr.skills[1], name: 'Web Development' },
    { ...cvFr.skills[2], name: 'Artificial Intelligence, Automation & Data', text: 'Machine Learning, Deep Learning, NLP, prompt engineering, business process automation, workflow optimisation, interactive dashboards, data analysis.' },
    { ...cvFr.skills[3], name: 'Databases' },
    { ...cvFr.skills[4], name: 'Tools & Frameworks' },
    { ...cvFr.skills[5], name: 'Office Software' },
  ],
  langTitle: 'Languages',
  langs: ['French: native', 'English: intermediate', 'Spanish: intermediate'],
  qualTitle: 'Key strengths',
  qual: 'Rigour, service orientation, responsiveness, stress management, communication, team spirit, adaptability.',
  hobbyTitle: 'Interests',
  hobby: 'Sports, reading, music.',
  profileTitle: 'Professional profile',
  profile: [
    'IT Support Engineer specialising in information systems, user support, systems and network administration, and IT infrastructure maintenance. Experienced in IT asset management, on-site and remote technical support, and the resolution of hardware, software and network incidents. Also skilled in web and mobile development, database management, e-business technologies, decision support systems, Artificial Intelligence, Automation and Data.',
    'Recognised for my responsiveness, rigour and service orientation, I contribute to the availability of infrastructure and the continuity of IT operations.',
  ],
  jobsTitle: 'Professional experience',
  jobs: [
    {
      role: 'IT Support Engineer | IT Assistant | System Administrator',
      where: 'Human Resource Service Gabon (HSD), fixed-term contract', when: '13 Feb 2026 – Present',
      points: [
        'On-site and remote technical support for users; diagnosis and resolution of hardware, software and network incidents.',
        duties.en.access,
        'Preventive and corrective maintenance of IT equipment and network printers; configuration and deployment of Windows workstations.',
        'Tracking and documentation of technical incidents; contribution to the continuous improvement of IT services.',
        'Management of the corporate SIM card fleet (creation, reconfiguration, cost reduction); supervision of CCTV installations and network works (fibre optics, server racks, cabling, Ubiquiti antennas).',
        duties.en.security, duties.en.sap, duties.en.backup, duties.en.office,
      ],
    },
    {
      role: 'IT Support Intern | IT Assistant | IT Technician',
      where: 'Owendo Mineral Port, Arise Group', when: '24 Feb 2025 – 24 Feb 2026 (1 year)',
      points: [
        'First-level technical support for users; installation, configuration and maintenance of workstations.',
        'Joining machines to the Active Directory domain; troubleshooting of IT equipment and peripherals.',
        'Participation in IT asset management and support for Microsoft Office 365 tools.',
        'Assistance with network configuration (TCP/IP, Wi-Fi, printers); participation in preventive maintenance operations.',
        'Management of the corporate SIM card fleet (creation, reconfiguration, clean-up, cost reduction); contribution to the security and availability of IT systems.',
        duties.en.sap, duties.en.security, duties.en.backup, duties.en.office,
      ],
    },
  ],
};
