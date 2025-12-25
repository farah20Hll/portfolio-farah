export const projects = [
  {
    id: 'skolyx',
    title: 'Skolyx',
    category: 'SaaS • Éducation',
    description: 'Plateforme complète de gestion scolaire avec tableau de bord intuitif pour administrateurs, enseignants et étudiants.',
    year: '2024',
    role: 'Développeuse Full-Stack & Designer UI/UX',
    problem: 'Les écoles utilisent plusieurs systèmes déconnectés (Excel, registres papier), entraînant des erreurs de données et une perte de temps considérable.',
    solution: 'Une plateforme unifiée avec interface moderne qui réduit le temps administratif de 65% et améliore la collaboration.',
    process: [
      'Recherche utilisateur avec enseignants',
      'Wireframing et prototypage Figma',
      'Développement frontend avec React',
      'Backend avec Laravel et MySQL',
      'Tests utilisateurs et itérations'
    ],
    tools: ['Figma', 'React', 'Laravel', 'MySQL', 'Tailwind CSS'],
    tags: ['UX Research', 'UI Design', 'Full-Stack', 'SaaS'],
    githubUrl: 'https://github.com/farah20HII',
    liveUrl: 'https://gestion-ecole-v3tf.vercel.app',
    features: [
      'Tableau de bord personnalisé',
      'Gestion des étudiants et enseignants',
      'Planification automatique des cours',
      'Rapports et analytics',
      'Mobile responsive'
    ]
  },
  {
    id: 'medconnect',
    title: 'MedConnect',
    category: 'Santé • SaaS',
    description: 'Application web de prise de rendez-vous médicaux avec système de notifications et gestion de dossiers patients.',
    year: '2024',
    role: 'Frontend Developer & UI Designer',
    problem: 'Taux d\'absence élevé (30%), processus de réservation complexe, et gestion manuelle inefficace.',
    solution: 'Interface simplifiée réduisant le temps de réservation de 8 à 2.5 minutes, avec rappels automatiques.',
    process: [
      'Analyse concurrentielle',
      'User personas et user journeys',
      'Design system et prototypage',
      'Développement React',
      'Tests A/B et optimisation'
    ],
    tools: ['Figma', 'React', 'Laravel', 'MySQL', 'Bootstrap'],
    tags: ['UI Design', 'Healthcare', 'Booking System'],
    githubUrl: 'https://github.com/farah20HII',
    features: [
      'Recherche de médecins avec filtres',
      'Réservation en 3 étapes',
      'Tableau de bord médecin',
      'Portail patient',
      'Notifications SMS/Email'
    ]
  },
  {
    id: 'eshop',
    title: 'E-Shop',
    category: 'E-commerce • Retail',
    description: 'Site e-commerce moderne avec design responsive, panier dynamique et processus de paiement sécurisé.',
    year: '2023',
    role: 'Frontend Developer & UI Designer',
    problem: 'Site e-commerce existant avec taux d\'abandon élevé au panier et design non responsive.',
    solution: 'Redesign complet avec parcours utilisateur optimisé, augmentant la conversion de 40%.',
    process: [
      'Audit UX du site existant',
      'Redesign de l\'expérience panier',
      'Création d\'un design system',
      'Développement frontend',
      'Tests d\'utilisabilité'
    ],
    tools: ['Figma', 'HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP'],
    tags: ['E-commerce', 'UI Design', 'Responsive'],
    githubUrl: 'https://github.com/farah20HII',
    features: [
      'Design responsive mobile-first',
      'Filtres de recherche avancés',
      'Panier persistant',
      'Processus de paiement simplifié',
      'Dashboard admin'
    ]
  },
    {
    id: 'project-hive',
    title: 'Project Hive',
    category: 'SaaS • Collaboration',
    description: 'Plateforme de gestion de projet collaborative permettant aux équipes de gérer des tâches et projets en temps réel avec interface intuitive et API RESTful.',
    year: '2024',
    role: 'Développeuse Full-Stack & UX Designer',
    problem: 'Les équipes utilisaient des outils séparés pour la communication, gestion des tâches et suivi des projets, entraînant une perte d\'information et un manque de coordination.',
    solution: 'Une plateforme unifiée avec chat en temps réel, tableau Kanban, et suivi de progression qui augmente la productivité des équipes de 45%.',
    process: [
      'Design thinking workshop avec utilisateurs',
      'Prototypage des flux de collaboration',
      'Architecture microservices',
      'Développement frontend Vue.js',
      'Backend Node.js avec MongoDB',
      'Tests utilisateurs & itérations'
    ],
    tools: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Figma', 'Tailwind CSS'],
    tags: ['Vue.js', 'Node.js', 'MongoDB', 'Real-time', 'SaaS'],
    githubUrl: 'https://github.com/farah20HII',
    features: [
      'Tableau Kanban drag-and-drop',
      'Chat en temps réel avec Socket.io',
      'API RESTful complète',
      'Notifications push',
      'Rapports d\'avancement',
      'Interface dark/light mode'
    ]
  },
  
  {
    id: 'jumpy-cat',
    title: 'Jumpy Cat Game',
    category: 'Game • Frontend',
    description: 'Jeu 2D dans lequel un chat doit sauter par-dessus des obstacles. Développé avec JavaScript vanilla et Tailwind CSS pour les animations.',
    year: '2023',
    role: 'Frontend Developer & Game Designer',
    problem: 'Besoin d\'un projet ludique pour pratiquer les animations CSS et la logique JavaScript tout en créant une expérience engageante.',
    solution: 'Jeu avec physique réaliste, scores, niveaux de difficulté et design pixel-art entièrement codé avec JavaScript vanilla.',
    process: [
      'Conceptualisation du gameplay',
      'Design des sprites en CSS',
      'Programmation de la physique de saut',
      'Implémentation du système de score',
      'Optimisation des performances',
      'Tests de gameplay'
    ],
    tools: ['JavaScript', 'HTML5 Canvas', 'Tailwind CSS', 'CSS Animations', 'Git'],
    tags: ['Game Dev', 'JavaScript', 'CSS Animations', 'Frontend'],
    githubUrl: 'https://github.com/farah20HII',
    liveUrl: '#', // Tu pourras ajouter un lien direct au jeu
    features: [
      'Physique de saut réaliste',
      'Système de score avec high score',
      '3 niveaux de difficulté',
      'Animations fluides CSS',
      'Design responsive',
      'Contrôles clavier/tactile'
    ]
  }
];

export const skills = [
  {
    category: 'Design',
    items: [
      { name: 'UI/UX Design', level: 90 },
      { name: 'Wireframing & Prototyping', level: 85 },
      { name: 'Design Systems', level: 80 },
      { name: 'Figma', level: 95 },
      { name: 'User Research', level: 75 }
    ]
  },
  {
    category: 'Développement Frontend',
    items: [
      { name: 'React', level: 85 },
      { name: 'Vue.js', level: 80 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'Tailwind CSS', level: 90 }
    ]
  },
  {
    category: 'Développement Backend',
    items: [
      { name: 'PHP/Laravel', level: 85 },
      { name: 'Node.js', level: 75 },
      { name: 'MySQL', level: 80 },
      { name: 'REST APIs', level: 85 },
      { name: 'Git/GitHub', level: 90 }
    ]
  }
];