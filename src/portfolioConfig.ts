/**
 * PORTFOLIO CONFIGURATION
 * -----------------------
 * Edit all personal information, academic details, skill levels, project URLs,
 * CV file path, and achievements in this single centralized configuration block.
 */

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string; // Editable
  gradeOrStatus: string; // Editable
  summary: string;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  levelLabel: string; // Editable — avoid inventing arbitrary percentages
  focusNote: string;
}

export interface SkillGroup {
  id: 'mathematics' | 'programming' | 'technology';
  title: string;
  subtitle: string;
  accentHex: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  fullOverview: string;
  technologies: string[];
  features: string[];
  liveDemoUrl: string | null; // Replace null with actual URL when deployed
  aiStudioUrl?: string | null; // Optional Google AI Studio app URL
  githubUrl: string | null; // Replace null with actual repository URL
  isExpandableAiMl?: boolean;
  aiMlModules?: {
    title: string;
    focus: string;
    description: string;
    mathBasis: string;
    tools: string[];
  }[];
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  formulaHint: string;
  accent: 'blue' | 'purple' | 'cyan';
}

export interface AchievementItem {
  id: string;
  category:
    | 'Academic Certificates'
    | 'Workshops'
    | 'Training Programs'
    | 'University Achievements'
    | 'Competitions';
  title: string;
  issuer: string;
  year: string; // Editable
  details: string;
  credentialStatus: string; // Editable
}

export const PORTFOLIO_CONFIG = {
  personal: {
    fullName: 'Muhammad Akram',
    degree: 'BS Mathematics',
    university: 'Bahauddin Zakariya University (BZU)',
    location: 'Multan, Pakistan',
    email: 'ak1384688@gmail.com',
    professionalTitle:
      'Mathematics Student | AI Enthusiast | Future Software Developer',
    heroGreeting: "Hello, I'm Muhammad Akram",
    heroDescription:
      'I am a Mathematics student at Bahauddin Zakariya University, passionate about mathematics, artificial intelligence, and modern technology. I enjoy transforming academic concepts into practical digital solutions.',
    // Original uploaded profile photograph — preserved identically without alteration
    profilePhotoUrl:
      '/assets/aistudio/file_00000000a3808211ba98ce593196100b_93d89ed7.png',
    profilePhotoAlt:
      'Muhammad Akram — BS Mathematics student at Bahauddin Zakariya University',
    // Set to your real PDF/document path (e.g. '/assets/Muhammad_Akram_CV.pdf') when uploaded
    cvUrl: null as string | null,
    cvLastUpdated: 'Configurable in portfolioConfig.ts',
    // Optional GitHub profile link (set to your actual GitHub URL, e.g. 'https://github.com/username')
    githubUrl: null as string | null,
  },

  interestsSummary: [
    'Mathematics',
    'Artificial Intelligence',
    'Machine Learning',
    'Web Development',
    'Database Management Systems',
    'Mathematical Modeling',
  ],

  about: {
    heading: 'Bridging Pure Mathematics & Modern Computing',
    lead: 'Studying BS Mathematics at Bahauddin Zakariya University (Multan) has trained my mind to approach complex systems through axioms, structure, and rigorous proof.',
    cards: [
      {
        title: 'Academic Foundation',
        detail:
          'Grounded in Real Analysis, Calculus, Linear Algebra, and Mathematical Modeling at Bahauddin Zakariya University (BZU), building the theoretical backbone required for modern computational science.',
      },
      {
        title: 'Analytical Problem Solving',
        detail:
          'I dissect real-world problems by identifying governing variables, constraints, and edge cases—translating abstract mathematical relationships into clean algorithms and relational schemas.',
      },
      {
        title: 'AI & Software Craft',
        detail:
          'Passionate about Artificial Intelligence, Machine Learning, Database Management Systems, and interactive web engineering that turn theoretical equations into intuitive digital tools.',
      },
    ],
  },

  education: [
    {
      id: 'bzu-bs-math',
      degree: 'BS Mathematics',
      institution: 'Bahauddin Zakariya University (BZU)',
      location: 'Multan, Pakistan',
      period: 'Editable: Start Year – Present',
      gradeOrStatus: 'Editable: Current Semester / CGPA',
      summary:
        'Undergraduate degree program focusing on pure and applied mathematics, analytical reasoning, and computational problem solving.',
      highlights: [
        'Real Analysis & Calculus',
        'Linear Algebra & Differential Equations',
        'Statistics & Mathematical Modeling',
        'Computational Mathematics & Programming',
      ],
    },
    {
      id: 'intermediate-edu',
      degree: 'Intermediate (Previous Education)',
      institution: 'Editable: College / Institution Name',
      location: 'Pakistan (Editable)',
      period: 'Editable: Completion Years',
      gradeOrStatus: 'Editable: Grade / Marks',
      summary:
        'Pre-university intermediate studies establishing core foundations in quantitative reasoning, algebra, calculus, and analytical sciences.',
      highlights: [
        'Higher Secondary Mathematics',
        'Foundational Quantitative Sciences',
        'Editable Academic Coursework Details',
      ],
    },
  ] as EducationItem[],

  skillGroups: [
    {
      id: 'mathematics',
      title: 'Mathematics',
      subtitle: 'Theoretical & Analytical Core',
      accentHex: '#287BFF',
      skills: [
        {
          name: 'Real Analysis',
          levelLabel: 'Editable Level · Core Major',
          focusNote: 'Sequences, limits, continuity, and rigorous proof techniques.',
        },
        {
          name: 'Calculus',
          levelLabel: 'Editable Level · Core Major',
          focusNote: 'Multivariable differentiation, integration, and rate modeling.',
        },
        {
          name: 'Linear Algebra',
          levelLabel: 'Editable Level · Core Major',
          focusNote: 'Vector spaces, matrices, eigenvalues, and ML transformations.',
        },
        {
          name: 'Statistics',
          levelLabel: 'Editable Level · Core Major',
          focusNote: 'Probability distributions, inference, and empirical evaluation.',
        },
        {
          name: 'Mathematical Modeling',
          levelLabel: 'Editable Level · Applied Focus',
          focusNote: 'Formulating tariff, growth, and physical systems mathematically.',
        },
      ],
    },
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Languages & Web Engineering',
      accentHex: '#00D9FF',
      skills: [
        {
          name: 'Python',
          levelLabel: 'Editable Level · Scientific & AI',
          focusNote: 'Algorithmic logic, numerical computation, and ML experimentation.',
        },
        {
          name: 'HTML',
          levelLabel: 'Editable Level · Semantic Web',
          focusNote: 'Accessible document architecture and structured web layouts.',
        },
        {
          name: 'CSS',
          levelLabel: 'Editable Level · Modern UI',
          focusNote: 'Responsive layouts, 3D transforms, and glassmorphism styling.',
        },
        {
          name: 'JavaScript',
          levelLabel: 'Editable Level · Interactive Web',
          focusNote: 'DOM logic, mathematical visualization, and client-side apps.',
        },
        {
          name: 'SQL',
          levelLabel: 'Editable Level · Relational Data',
          focusNote: 'Normalized schemas, joins, constraints, and academic queries.',
        },
      ],
    },
    {
      id: 'technology',
      title: 'Technology',
      subtitle: 'Systems & Intelligence Domains',
      accentHex: '#8B5CF6',
      skills: [
        {
          name: 'Artificial Intelligence',
          levelLabel: 'Editable Level · Research Interest',
          focusNote: 'Intelligent reasoning systems and computational problem solving.',
        },
        {
          name: 'Machine Learning',
          levelLabel: 'Editable Level · Applied Math',
          focusNote: 'Gradient optimization, regression, and pattern modeling.',
        },
        {
          name: 'Database Management Systems',
          levelLabel: 'Editable Level · Systems Design',
          focusNote: 'Entity-relationship modeling and institutional data integrity.',
        },
        {
          name: 'Data Analysis',
          levelLabel: 'Editable Level · Quantitative',
          focusNote: 'Structured interpretation of numeric datasets and trends.',
        },
        {
          name: 'Web Development',
          levelLabel: 'Editable Level · Full-Stack Interest',
          focusNote: 'Interactive academic tools and responsive browser applications.',
        },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'school-management-system',
      title: 'School Management System',
      category: 'Database Management & Academic Software',
      image: '/src/assets/images/project_school_management_1797401359403.jpg',
      imageAlt:
        'Isometric relational database schema and attendance dashboard visualization for School Management System',
      shortDescription:
        'A database-driven academic management system for managing students, teachers, attendance, examinations, results, fees, and parents.',
      fullOverview:
        'Designed around normalized relational database principles, this system centralizes institutional academic records so administrators, faculty, students, and parents operate on a consistent single source of truth.',
      technologies: ['SQL', 'DBMS', 'HTML5', 'CSS3', 'JavaScript', 'ER Modeling'],
      features: [
        'Student Management',
        'Teacher Management',
        'Attendance',
        'Examination and Results',
        'Fee Management',
        'Parent Portal',
        'Database Design',
      ],
      liveDemoUrl: null,
      aiStudioUrl: null,
      githubUrl: null,
    },
    {
      id: 'finite-group-explorer',
      title: 'Finite Group Explorer',
      category: 'Mathematics – Abstract Algebra',
      image: '/src/assets/images/project_finite_group_explorer_1797402662505.jpg',
      imageAlt:
        '3D Cayley table matrix, Cayley graph, and subgroup orbits visualization for Finite Group Explorer',
      shortDescription:
        'An interactive Abstract Algebra application for exploring finite groups, Cayley tables, cyclic and dihedral symmetries, element orders, and subgroup structures.',
      fullOverview:
        'Built to make Abstract Algebra tangible and visual, Finite Group Explorer computes group operation tables, verifies group axioms, identifies cyclic generators and inverses, and reveals subgroup lattices for finite algebraic structures.',
      technologies: [
        'Abstract Algebra',
        'Group Theory',
        'Cayley Tables',
        'JavaScript',
        'HTML5',
        'CSS3',
      ],
      features: [
        'Cayley Operation Table Explorer',
        'Cyclic & Dihedral Group Analysis',
        'Subgroup & Orbit Structure',
        'Element Order & Inverse Lookup',
        'Identity & Associativity Verification',
        'Interactive Mathematical Visualization',
      ],
      liveDemoUrl: 'https://finite-group-explorer.ai.studio',
      aiStudioUrl: null,
      githubUrl: null,
    },
    {
      id: 'mepco-bill-estimator',
      title: 'Smart Electricity Bill Estimator – MEPCO',
      category: 'Mathematics – Real Analysis',
      image: '/src/assets/images/project_mepco_estimator_1797401358522.jpg',
      imageAlt:
        'Smart electricity tariff slab curve visualization and consumption model for MEPCO Bill Estimator',
      shortDescription:
        'An academic web application that estimates electricity bills using mathematical calculations, tariff slabs, and mathematical modeling.',
      fullOverview:
        'Applies piecewise mathematical modeling and Real Analysis concepts (step functions and boundary transitions across kWh tariff slabs) to compute transparent, verifiable electricity cost estimates with visual curve feedback.',
      technologies: [
        'Real Analysis',
        'Mathematical Modeling',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Canvas Visualization',
      ],
      features: [
        'Electricity Consumption Input',
        'Tariff Calculations',
        'Bill Estimation',
        'Mathematical Modeling',
        'Graph Visualization',
        'Real Analysis Concepts',
        'Testing System',
      ],
      liveDemoUrl: 'https://smart-electricity-bill-estimator-mepco.ai.studio',
      aiStudioUrl:
        'https://ai.studio/apps/e4eea18b-6aed-4d65-a804-ebd42826e143',
      githubUrl: null,
    },
  ] as ProjectItem[],

  interests: [
    {
      id: 'real-analysis',
      title: 'Real Analysis',
      description:
        'Rigorous study of real numbers, sequences, limits, continuity, and convergence properties.',
      formulaHint: '∀ε > 0, ∃δ > 0',
      accent: 'blue',
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      description:
        'Building intelligent computational systems grounded in formal logic and algorithmic reasoning.',
      formulaHint: 'arg max P(y | x)',
      accent: 'purple',
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      description:
        'Applying optimization, calculus, and statistics to learn meaningful patterns from data.',
      formulaHint: 'w ← w − η∇L(w)',
      accent: 'cyan',
    },
    {
      id: 'mathematical-modeling',
      title: 'Mathematical Modeling',
      description:
        'Translating real-world phenomena—such as tariff slabs and growth rates—into predictive equations.',
      formulaHint: 'dy/dt = k·y(t)',
      accent: 'blue',
    },
    {
      id: 'database-systems',
      title: 'Database Systems',
      description:
        'Designing normalized relational schemas, integrity constraints, and efficient SQL architectures.',
      formulaHint: 'σ_cond(R ⋈ S)',
      accent: 'purple',
    },
    {
      id: 'web-development',
      title: 'Web Development',
      description:
        'Crafting fast, responsive, 3D-enhanced interfaces that make mathematical tools accessible online.',
      formulaHint: 'DOM × WebGL',
      accent: 'cyan',
    },
  ] as InterestItem[],

  achievements: [
    {
      id: 'ach-certificates',
      category: 'Academic Certificates',
      title: 'Academic Certificates (Editable Entry)',
      issuer: 'Institution / Issuing Body — Edit in portfolioConfig.ts',
      year: 'Editable Year',
      details:
        'Dedicated space for verified academic certificates earned during BS Mathematics and technical coursework.',
      credentialStatus: 'Editable Placeholder',
    },
    {
      id: 'ach-workshops',
      category: 'Workshops',
      title: 'Mathematics & Technology Workshops (Editable Entry)',
      issuer: 'University / Department — Edit in portfolioConfig.ts',
      year: 'Editable Year',
      details:
        'Record seminars, AI/ML introductory workshops, or mathematical computing sessions attended.',
      credentialStatus: 'Editable Placeholder',
    },
    {
      id: 'ach-training',
      category: 'Training Programs',
      title: 'Programming & Database Training (Editable Entry)',
      issuer: 'Training Provider — Edit in portfolioConfig.ts',
      year: 'Editable Year',
      details:
        'Add verified Python, SQL, or Web Development training programs completed.',
      credentialStatus: 'Editable Placeholder',
    },
    {
      id: 'ach-university',
      category: 'University Achievements',
      title: 'BZU Academic Milestones (Editable Entry)',
      issuer: 'Bahauddin Zakariya University, Multan',
      year: 'Editable Year',
      details:
        'Space for departmental honors, academic presentations, or BS Mathematics project recognitions.',
      credentialStatus: 'Editable Placeholder',
    },
    {
      id: 'ach-competitions',
      category: 'Competitions',
      title: 'Competitions & Quizzes (Editable Entry)',
      issuer: 'Competition Organizer — Edit in portfolioConfig.ts',
      year: 'Editable Year',
      details:
        'Space for mathematics olympiads, coding challenges, or inter-university academic competitions.',
      credentialStatus: 'Editable Placeholder',
    },
  ] as AchievementItem[],

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'math-lab', label: 'Mathematics Lab' },
    { id: 'interests', label: 'Interests' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],
};
