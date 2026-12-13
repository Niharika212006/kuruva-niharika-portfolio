export interface NavItem {
  id: string;
  label: string;
}

export interface ImpactMetric {
  id: string;
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  displayOverride?: string;
  label: string;
  context: string;
}

export interface FocusCard {
  id: string;
  title: string;
  description: string;
  icon: 'brain' | 'sparkles' | 'layers' | 'compass';
  accent: 'blue' | 'violet';
}

export interface PipelineStep {
  id: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  workMode: string;
  domain: string;
  summary: string;
  highlights: string[];
  stack: string[];
  workflow: PipelineStep[];
}

export interface ProjectScreenshot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  roleTag?: string;
}

export interface ArchitectureLayer {
  id: string;
  title: string;
  subtitle: string;
  accent?: 'blue' | 'violet' | 'emerald' | 'slate';
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  isPrimary?: boolean;
  statusBadge: string;
  collaborationNote?: string;
  disclaimer?: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  candidateContributions: string[];
  keyFeatures: string[];
  userRoles?: string[];
  techStack: string[];
  systemArchitecture: ArchitectureLayer[];
  secondaryArchitectureTitle?: string;
  secondaryArchitectureNote?: string;
  secondaryArchitecture?: ArchitectureLayer[];
  screenshots: ProjectScreenshot[];
  links: {
    liveDemo?: string;
    github?: string;
    certificateId?: string;
  };
  repoVerificationNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'code' | 'cpu' | 'sparkles' | 'server' | 'layout' | 'database' | 'network' | 'wrench';
  colSpan?: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  isPrimary?: boolean;
  coursework?: string[];
}

export interface AchievementCert {
  id: string;
  kind: 'hackathon' | 'certification' | 'achievement';
  title: string;
  issuer: string;
  date: string;
  highlight?: string;
  projectRef?: string;
  credentialId?: string;
  verifyUrl?: string;
  fileUrl?: string;
  fileType?: 'image' | 'pdf';
  summary: string;
}

export const portfolioData = {
  seo: {
    title: 'Kuruva Niharika | AI/ML Engineer & Full-Stack AI Developer',
    description:
      "Explore Kuruva Niharika's engineering portfolio featuring machine learning, generative AI, RAG-powered applications, healthcare technology and full-stack software development.",
  },
  candidate: {
    monogram: 'KN',
    fullName: 'Kuruva Niharika',
    professionalTitle: 'AI/ML Engineer & Full-Stack AI Developer',
    qualification:
      'B.Tech Computer Science and Engineering — Artificial Intelligence and Machine Learning',
    university: 'Kalasalingam Academy of Research and Education',
    expectedGraduation: 'May 2027',
    cgpa: '9.02/10',
    location: 'India',
    email: 'pillu.212006@gmail.com',
    github: 'https://github.com/Niharika212006',
    githubUsername: 'Niharika212006',
    linkedin: 'https://www.linkedin.com/in/k-niharika-/',
    resumeUrl: '/resume/Kuruva_Niharika_Resume.pdf',
    resumeFileName: 'Kuruva_Niharika_Resume.pdf',
    portraitUrl: '/images/niharika-portrait.jpg',
    portraitAlt: 'Portrait photograph of Kuruva Niharika',
  },
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],
  hero: {
    introLabel: "HELLO, I'M",
    heading: 'Kuruva Niharika',
    title: 'AI/ML Engineer & Full-Stack AI Developer',
    tagline: 'Engineering Intelligence. Building What Matters.',
    description:
      'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience developing end-to-end ML pipelines, RAG-powered applications and full-stack AI systems. I transform complex problems into practical, reliable and deployable technology solutions.',
    primaryCta: 'Explore My Work',
    secondaryCta: 'Download Resume',
    tertiaryCta: 'Get in Touch',
  },
  impactMetrics: [
    {
      id: 'cgpa',
      value: 9.02,
      decimals: 2,
      suffix: '/10',
      label: 'Academic CGPA',
      context: 'B.Tech CSE (AI & ML) · KARE',
    },
    {
      id: 'ml-accuracy',
      value: 92,
      suffix: '%',
      label: 'ML Validation Accuracy',
      context: 'Phytomaps Turf Health Model',
    },
    {
      id: 'spectral-samples',
      value: 100,
      suffix: 'K+',
      label: 'Spectral Samples Processed',
      context: 'Pixel-level Multispectral Pipeline',
    },
    {
      id: 'pytest-suite',
      value: 260,
      suffix: '+',
      label: 'Pytest Tests for CareAI',
      context: 'API, RBAC & Safety Verification',
    },
    {
      id: 'f1-score',
      value: 0.89,
      decimals: 2,
      label: 'ML Model F1-Score',
      context: 'Phytomaps Random Forest Classifier',
    },
    {
      id: 'hackathon',
      value: 5,
      displayOverride: '5th Place',
      label: 'Hackathon Finalist',
      context: 'Innovergence XXV 24-Hr Hackathon',
    },
  ] satisfies ImpactMetric[],
  about: {
    heading: 'Beyond Code. Driven by Curiosity.',
    paragraphs: [
      'I am a Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at Kalasalingam Academy of Research and Education.',
      'My interests lie at the intersection of artificial intelligence, machine learning and software engineering. I enjoy transforming complex problems into intelligent applications that move beyond experimentation and deliver practical value.',
      'Through my AI/ML engineering internship and independent and collaborative projects, I have gained hands-on experience in machine learning pipelines, retrieval-augmented generation, backend architecture, database systems and full-stack application deployment.',
      'I approach engineering with analytical thinking, adaptability and a continuous learning mindset, focusing on building technology that is functional, reliable and meaningful.',
    ],
    focusCards: [
      {
        id: 'ai-ml',
        title: 'Artificial Intelligence & Machine Learning',
        description:
          'Building reproducible Python ML pipelines across data preprocessing, feature engineering, model optimization, and rigorous evaluation.',
        icon: 'brain',
        accent: 'blue',
      },
      {
        id: 'genai-rag',
        title: 'Generative AI & RAG Systems',
        description:
          'Designing grounded retrieval-augmented generation workflows with chunking, embeddings, structured JSON prompting, and schema validation.',
        icon: 'sparkles',
        accent: 'violet',
      },
      {
        id: 'fullstack',
        title: 'Full-Stack Software Engineering',
        description:
          'Architecting type-safe React frontends, FastAPI REST backends, PostgreSQL schemas, JWT auth, and role-based access control.',
        icon: 'layers',
        accent: 'blue',
      },
      {
        id: 'product-dev',
        title: 'Problem-Solving & Product Development',
        description:
          'Translating ambiguous domain requirements into tested, deployed software products built for clarity, reliability, and usability.',
        icon: 'compass',
        accent: 'violet',
      },
    ] satisfies FocusCard[],
  },
  experience: {
    heading: 'Experience That Goes Beyond the Classroom.',
    items: [
      {
        id: 'phytomaps',
        company: 'Phytomaps',
        role: 'AI/ML Engineering Intern',
        duration: 'October 2025 – January 2026',
        workMode: 'Remote',
        domain: 'Multispectral Image Analysis and Turf Health Classification',
        summary:
          'Engineered an end-to-end machine learning pipeline converting raw multispectral imagery signals into automated golf turf health classifications without manual scoring.',
        highlights: [
          'Developed an end-to-end Python machine learning pipeline using over 100,000 pixel-level spectral samples.',
          'Derived vegetation indices and classified golf turf health using Pandas, NumPy and Scikit-learn.',
          'Applied feature engineering and hyperparameter tuning to optimize Random Forest classification.',
          'Achieved 92% validation accuracy and a 0.89 F1-score.',
          'Integrated the trained model into an automated prediction workflow.',
          'Converted raw spectral inputs into consistent turf health classification outputs without manual scoring.',
        ],
        stack: [
          'Python',
          'Pandas',
          'NumPy',
          'Scikit-learn',
          'Random Forest',
          'Feature Engineering',
          'Hyperparameter Tuning',
          'Model Evaluation',
        ],
        workflow: [
          {
            id: 'spectral-data',
            label: 'Spectral Data',
            detail: '100K+ pixel-level multispectral samples',
          },
          {
            id: 'data-processing',
            label: 'Data Processing',
            detail: 'Cleaning & normalization via Pandas / NumPy',
          },
          {
            id: 'vegetation-indices',
            label: 'Vegetation Indices',
            detail: 'Domain spectral ratio extraction',
          },
          {
            id: 'feature-engineering',
            label: 'Feature Engineering',
            detail: 'Signal selection & transformation',
          },
          {
            id: 'rf-classification',
            label: 'Random Forest Classification',
            detail: 'Hyperparameter-tuned ensemble training',
          },
          {
            id: 'model-evaluation',
            label: 'Model Evaluation',
            detail: '92% validation accuracy · 0.89 F1-score',
          },
          {
            id: 'automated-prediction',
            label: 'Automated Prediction',
            detail: 'Consistent turf health outputs',
          },
        ],
      },
    ] satisfies ExperienceItem[],
  },
  projectsSection: {
    heading: 'From Ideas to Intelligent Products.',
    supportingText:
      'A selection of projects demonstrating my ability to design, develop and deploy practical solutions across artificial intelligence, machine learning and software engineering.',
  },
  projects: [
    {
      id: 'careai',
      number: '01',
      slug: 'careai',
      title: 'CareAI — AI-Powered Healthcare SaaS Platform',
      shortTitle: 'CareAI',
      category: 'Generative AI · Healthcare Technology · Full-Stack Engineering',
      isPrimary: true,
      statusBadge: 'Primary Featured Project · Collaborative Academic Build',
      collaborationNote:
        'Developed as a collaborative academic healthcare technology project. Repository maintained under team collaboration.',
      disclaimer:
        'Academic healthcare technology project for workflow exploration only — not a certified medical device or HIPAA-certified clinical decision system.',
      description:
        'A multi-role healthcare SaaS platform designed to integrate clinical workflows, AI-assisted medical document analysis, prescription safety checks and role-scoped retrieval-augmented generation within a unified application.',
      problemStatement:
        'Healthcare workflows often involve fragmented information systems, disconnected user roles and time-consuming medical document processing. CareAI explores how centralized application architecture and grounded AI assistance can support more organized healthcare workflows.',
      proposedSolution:
        'Designed a unified 5-role platform pairing FastAPI, PostgreSQL, and SQLAlchemy 2.0 with a permission-scoped RAG pipeline powered by Google Gemini 1.5 Flash, deterministic clinical triage rules, and Pydantic-validated structured outputs.',
      candidateContributions: [
        'Built the role-scoped RAG pipeline including document chunking, batch embedding generation, and cosine-similarity retrieval.',
        'Integrated Google Gemini 1.5 Flash with deterministic clinical triage rules for grounded, multi-role medical Q&A.',
        'Engineered LLM-assisted medical document extraction using PyPDF, structured JSON prompting, and Pydantic schema validation to flag drug interactions and abnormal lab markers.',
        'Architected FastAPI REST APIs with SQLAlchemy 2.0, Alembic migrations, PostgreSQL, JWT authentication, and 5-role RBAC, verified by 260+ Pytest tests and deployed across Vercel and Render.',
      ],
      keyFeatures: [
        'Five-role healthcare access system (Patient, Doctor, Administrator, Laboratory Technician, Pharmacy Staff)',
        'Role-scoped RAG architecture enforcing permission boundaries before context retrieval',
        'Document chunking, batch embedding generation & cosine-similarity retrieval',
        'Google Gemini 1.5 Flash integration with deterministic clinical triage rules',
        'Medical document extraction using PyPDF with structured JSON prompting & Pydantic validation',
        'Prescription safety checks and abnormal laboratory marker identification',
        'JWT authentication, Role-Based Access Control, PostgreSQL, SQLAlchemy ORM & Alembic migrations',
        'Verified with 260+ Pytest tests and deployed on Vercel & Render',
      ],
      userRoles: [
        'Patient',
        'Doctor',
        'Administrator',
        'Laboratory Technician',
        'Pharmacy Staff',
      ],
      techStack: [
        'React.js',
        'Python',
        'FastAPI',
        'PostgreSQL',
        'Google Gemini',
        'RAG',
        'SQLAlchemy',
        'Alembic',
        'Pydantic',
        'Pytest',
        'JWT',
        'Vercel',
        'Render',
      ],
      systemArchitecture: [
        { id: 'react', title: 'React Frontend', subtitle: 'Role-specific portals', accent: 'blue' },
        { id: 'fastapi', title: 'FastAPI REST API', subtitle: 'Typed async endpoints', accent: 'blue' },
        { id: 'rbac', title: 'Authentication & RBAC', subtitle: 'JWT + 5-role scoping', accent: 'violet' },
        { id: 'services', title: 'Application Services', subtitle: 'Triage & safety rules', accent: 'violet' },
        { id: 'data-rag', title: 'PostgreSQL / Role-Scoped RAG', subtitle: 'Embeddings & records', accent: 'emerald' },
        { id: 'gemini', title: 'Google Gemini', subtitle: '1.5 Flash inference', accent: 'blue' },
        { id: 'validation', title: 'Structured Response Validation', subtitle: 'Pydantic JSON schemas', accent: 'emerald' },
        { id: 'ui', title: 'User Interface', subtitle: 'Grounded clinical output', accent: 'slate' },
      ],
      secondaryArchitectureTitle: 'Role-Scoped RAG Workflow',
      secondaryArchitectureNote:
        'Document retrieval is strictly filtered by the authenticated user role and record ownership permissions prior to context assembly and Gemini inference.',
      secondaryArchitecture: [
        { id: 'rag-query', title: 'User Query', subtitle: 'Authenticated prompt', accent: 'blue' },
        { id: 'rag-auth', title: 'Role Authorization', subtitle: '5-role permission filter', accent: 'violet' },
        { id: 'rag-retrieve', title: 'Relevant Document Retrieval', subtitle: 'Cosine-similarity search', accent: 'emerald' },
        { id: 'rag-context', title: 'Context Assembly', subtitle: 'Scoped clinical chunks', accent: 'blue' },
        { id: 'rag-gemini', title: 'Gemini Inference', subtitle: 'Grounded prompt + rules', accent: 'violet' },
        { id: 'rag-validate', title: 'Response Validation', subtitle: 'Pydantic schema check', accent: 'emerald' },
        { id: 'rag-final', title: 'Final Response', subtitle: 'Returned to portal', accent: 'slate' },
      ],
      screenshots: [
        {
          id: 'careai-assistant',
          src: '/images/projects/careai-assistant.jpg',
          alt: 'CareAI Health Assistant patient portal showing grounded prescription summary Q&A',
          caption: 'Patient Portal · Role-Scoped CareAI Health Assistant',
          roleTag: 'Patient Portal',
        },
        {
          id: 'careai-doctor',
          src: '/images/projects/careai-doctor-prescription.png',
          alt: 'CareAI Clinical Prescription Authoring Studio with pre-flight AI safety audit',
          caption: 'Doctor Workspace · Clinical Prescription Authoring Studio',
          roleTag: 'Doctor',
        },
        {
          id: 'careai-pharmacy-console',
          src: '/images/projects/careai-pharmacy-console.png',
          alt: 'CareAI Pharmacy Staff Dispensary Console tracking prescription statuses and safety alerts',
          caption: 'Pharmacy Staff · Dispensary Overview Console',
          roleTag: 'Pharmacy Staff',
        },
        {
          id: 'careai-lab',
          src: '/images/projects/careai-lab-console.jpg',
          alt: 'CareAI Laboratory Technician Operational Console showing active diagnostic requisitions',
          caption: 'Lab Technician · Diagnostic Requisitions Console',
          roleTag: 'Lab Technician',
        },
        {
          id: 'careai-pharmacy-queue',
          src: '/images/projects/careai-pharmacy-queue.png',
          alt: 'CareAI Pharmacy Dispensary work queue displaying AI safety insights column',
          caption: 'Pharmacy Queue · AI Safety Insights & Fulfillment',
          roleTag: 'Pharmacy Queue',
        },
        {
          id: 'careai-notifications',
          src: '/images/projects/careai-notifications.png',
          alt: 'CareAI Notification Center displaying consultation and prescription status alerts',
          caption: 'Notification Center · Real-Time Workflow Alerts',
          roleTag: 'Notifications',
        },
      ],
      links: {
        liveDemo: 'https://care-ai-beryl.vercel.app/',
        github: 'https://github.com/vinaysimhareddy/Care-Ai',
      },
    },
    {
      id: 'resume-analyzer',
      number: '02',
      slug: 'ai-resume-analyzer',
      title: 'AI-Powered Resume Analyzer & Job Match System',
      shortTitle: 'AI Resume Analyzer',
      category: 'Generative AI · HR Technology · Full-Stack Development',
      statusBadge: 'Deployed Full-Stack AI App',
      disclaimer:
        'Note: The ATS match score is an application-generated analytical estimate produced by the system’s LLM evaluation pipeline, not an official score from commercial applicant tracking systems.',
      description:
        'An intelligent resume evaluation platform that analyzes candidate resumes, identifies relevant skills, evaluates job-description alignment and generates personalized improvement recommendations.',
      problemStatement:
        'Candidates often lack structured visibility into how well their resumes align with target job descriptions, which domain keywords are missing, and how to translate raw feedback into actionable edits.',
      proposedSolution:
        'Built an end-to-end document ingestion and LLM evaluation pipeline that extracts text from PDF and DOCX resumes, compares extracted signals against a target role and job description via Groq LLM, and exports structured PDF feedback reports.',
      candidateContributions: [
        'Developed the full-stack React.js and FastAPI application supporting PDF and .docx resume parsing via PDF text extraction and Mammoth.',
        'Integrated Groq LLM to evaluate job-description alignment, generate an application-estimated match score, and surface missing ATS keywords and skill gaps.',
        'Implemented downloadable PDF feedback report export and deployed the frontend and backend on Vercel and Render.',
      ],
      keyFeatures: [
        'PDF and DOCX resume parsing (PDF Extraction + Mammoth)',
        'Structured candidate information, skill, and experience extraction',
        'Job-description matching & application-estimated ATS-oriented evaluation',
        'Missing keyword identification and skill gap analysis',
        'AI-powered improvement recommendations via Groq LLM',
        'Downloadable PDF feedback reports',
        'Responsive web application deployed on Vercel and Render',
      ],
      techStack: [
        'React.js',
        'FastAPI',
        'Python',
        'Groq LLM',
        'Mammoth',
        'PDF Extraction',
        'Vercel',
        'Render',
      ],
      systemArchitecture: [
        { id: 'ra-upload', title: 'Resume Upload', subtitle: 'PDF / DOCX / text input', accent: 'blue' },
        { id: 'ra-parse', title: 'Document Parsing', subtitle: 'PDF text & Mammoth', accent: 'blue' },
        { id: 'ra-extract', title: 'Structured Extraction', subtitle: 'Skills & experience signals', accent: 'violet' },
        { id: 'ra-jd', title: 'Job Description Analysis', subtitle: 'Target role requirements', accent: 'violet' },
        { id: 'ra-groq', title: 'Groq LLM Evaluation', subtitle: 'Estimated match & gaps', accent: 'emerald' },
        { id: 'ra-feedback', title: 'Personalized Feedback', subtitle: 'Actionable suggestions', accent: 'blue' },
        { id: 'ra-pdf', title: 'PDF Report', subtitle: 'Downloadable export', accent: 'slate' },
      ],
      screenshots: [
        {
          id: 'resume-analyzer-live',
          src: '/images/projects/resume-analyzer-live.png',
          alt: 'Live deployed AI Resume Analyzer interface showing target role, job description, and resume input fields',
          caption: 'Live Application · Resume & Job Description Analysis Interface',
        },
      ],
      links: {
        liveDemo: 'https://ai-resume-analyzer-seven-amber-32.vercel.app',
        github: 'https://github.com/Niharika212006/ai-resume-analyzer',
      },
    },
    {
      id: 'college-events',
      number: '03',
      slug: 'college-event-management',
      title: 'College Event Management System',
      shortTitle: 'College Event Management',
      category: 'Web Development · Campus Technology',
      statusBadge: 'Repository Scaffold · Verified Source Inspection',
      repoVerificationNote:
        'Verified from repository inspection (main branch): Currently initialized as a Vue 3 + TypeScript + Vite frontend scaffold with a GitHub Pages deployment workflow; campus event workflows are planned rather than implemented yet.',
      description:
        'A campus web application repository initialized with Vue 3, TypeScript, and Vite to serve as the foundation for organizing and presenting college event information.',
      problemStatement:
        'Campus event updates and student participation workflows are often scattered across informal messaging channels rather than hosted in a dedicated web portal.',
      proposedSolution:
        'Initialized a modular TypeScript frontend foundation using Vue 3 and Vite with an automated GitHub Actions build-and-deploy pipeline targeting GitHub Pages.',
      candidateContributions: [
        'Configured the Vue 3 + TypeScript + Vite project structure (package name: collegeevent).',
        'Set up strict TypeScript build checks (vue-tsc -b) and automated GitHub Pages CI/CD deployment via GitHub Actions.',
      ],
      keyFeatures: [
        'Vue 3 Single-File Component architecture (<script setup lang="ts">)',
        'TypeScript compilation & type-checking via vue-tsc',
        'Vite build toolchain configuration',
        'GitHub Actions automated deployment workflow for GitHub Pages',
      ],
      techStack: ['Vue 3', 'TypeScript', 'Vite', 'GitHub Actions'],
      systemArchitecture: [
        { id: 'ce-ui', title: 'Vue 3 + TypeScript UI', subtitle: 'SFC component foundation', accent: 'blue' },
        { id: 'ce-build', title: 'Vite & vue-tsc Build', subtitle: 'Type-checked bundle', accent: 'violet' },
        { id: 'ce-ci', title: 'GitHub Actions CI', subtitle: 'Automated artifact upload', accent: 'emerald' },
        { id: 'ce-pages', title: 'GitHub Pages Target', subtitle: 'Static web delivery', accent: 'slate' },
      ],
      screenshots: [],
      links: {
        github: 'https://github.com/Niharika212006/college-event-management-web',
      },
    },
    {
      id: 'realestatechain',
      number: '04',
      slug: 'realestatechain',
      title: 'RealEstateChain — Tokenized Land Ownership System',
      shortTitle: 'RealEstateChain',
      category: 'Blockchain Innovation · Hackathon Project',
      statusBadge: '5th Place Finalist · Innovergence XXV 24-Hour Hackathon',
      description:
        'A 24-hour hackathon project exploring tokenized land ownership to improve transparency in property records and ownership transfers.',
      problemStatement:
        'Traditional land registry and property transfer records can suffer from opacity, verification friction, and fragmented paper trails.',
      proposedSolution:
        'Collaboratively prototyped RealEstateChain during the 24-hour Innovergence XXV hackathon (organized by Microsoft Learn Student Chapter KARE) to demonstrate transparent tokenized property records and transfer workflows.',
      candidateContributions: [
        'Identified the real-world land ownership transparency problem and scoped a rapid 24-hour hackathon prototype with teammates.',
        'Co-developed the product concept and prototype architecture, earning 5th Place Finalist recognition at Innovergence XXV.',
      ],
      keyFeatures: [
        'Real-world property transparency problem identification',
        'Tokenized land ownership record & transfer concept',
        'Rapid 24-hour collaborative product prototyping',
        '5th Place Finalist — Innovergence XXV (MLSC KARE)',
      ],
      techStack: ['HTML/CSS', 'JavaScript', 'Rapid Prototyping', 'Product Ideation'],
      systemArchitecture: [
        { id: 're-id', title: 'Problem Identification', subtitle: 'Opaque property records', accent: 'blue' },
        { id: 're-model', title: 'Tokenized Ownership Model', subtitle: 'Transparent record state', accent: 'violet' },
        { id: 're-flow', title: 'Ownership Transfer Flow', subtitle: 'Verifiable handoff concept', accent: 'emerald' },
        { id: 're-pitch', title: 'Hackathon Prototype', subtitle: '5th Place Finalist Demo', accent: 'slate' },
      ],
      screenshots: [],
      links: {
        github: 'https://github.com/Niharika212006/realestatechain-tokenized-land-ownership-system',
        certificateId: 'innovergence-xxv',
      },
    },
  ] satisfies ProjectItem[],
  skills: {
    heading: 'My Engineering Toolkit.',
    categories: [
      {
        id: 'ai-ml',
        title: 'Artificial Intelligence & Machine Learning',
        icon: 'cpu',
        colSpan: 'md:col-span-2 lg:col-span-2',
        items: [
          'Scikit-learn',
          'TensorFlow',
          'PyTorch',
          'Pandas',
          'NumPy',
          'OpenCV',
          'Matplotlib',
          'Seaborn',
          'Random Forest',
          'Feature Engineering',
          'Hyperparameter Tuning',
          'Model Evaluation',
        ],
      },
      {
        id: 'genai',
        title: 'Generative AI',
        icon: 'sparkles',
        colSpan: 'md:col-span-1 lg:col-span-1',
        items: [
          'Retrieval-Augmented Generation (RAG)',
          'Prompt Engineering',
          'Gemini API',
          'Groq API',
          'LLM Integration',
        ],
      },
      {
        id: 'backend',
        title: 'Backend Engineering',
        icon: 'server',
        colSpan: 'md:col-span-2 lg:col-span-2',
        items: [
          'FastAPI',
          'Spring Boot',
          'REST APIs',
          'SQLAlchemy',
          'Pydantic',
          'Alembic',
          'OAuth2',
          'JWT Authentication',
          'Role-Based Access Control',
        ],
      },
      {
        id: 'languages',
        title: 'Programming Languages',
        icon: 'code',
        colSpan: 'md:col-span-1 lg:col-span-1',
        items: ['Python', 'Java', 'SQL', 'JavaScript', 'HTML', 'CSS'],
      },
      {
        id: 'frontend',
        title: 'Frontend Engineering',
        icon: 'layout',
        colSpan: 'md:col-span-1 lg:col-span-1',
        items: ['React.js', 'JavaScript', 'HTML', 'CSS'],
      },
      {
        id: 'databases',
        title: 'Databases',
        icon: 'database',
        colSpan: 'md:col-span-1 lg:col-span-1',
        items: ['PostgreSQL', 'MySQL'],
      },
      {
        id: 'cs-fundamentals',
        title: 'Computer Science Fundamentals',
        icon: 'network',
        colSpan: 'md:col-span-2 lg:col-span-2',
        items: [
          'Data Structures and Algorithms',
          'Object-Oriented Programming',
          'Database Management Systems',
          'Operating Systems',
          'Computer Networks',
        ],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        icon: 'wrench',
        colSpan: 'md:col-span-2 lg:col-span-2',
        items: ['Git', 'GitHub', 'Pytest', 'Google Colab', 'Vercel', 'Render'],
      },
    ] satisfies SkillCategory[],
  },
  education: {
    heading: 'The Foundation of My Engineering Journey.',
    items: [
      {
        id: 'btech',
        degree: 'B.Tech — Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
        institution: 'Kalasalingam Academy of Research and Education',
        location: 'Madurai, Tamil Nadu',
        period: '2023 – May 2027 (Expected)',
        scoreLabel: 'CGPA',
        scoreValue: '9.02 / 10',
        isPrimary: true,
        coursework: [
          'Data Structures and Algorithms',
          'Machine Learning',
          'DBMS',
          'Operating Systems',
          'Computer Networks',
          'Object-Oriented Programming',
        ],
      },
      {
        id: 'intermediate',
        degree: 'Intermediate Education (MPC — Mathematics, Physics & Chemistry)',
        institution: 'Sri Bhavishya College',
        period: '2023',
        scoreLabel: 'Percentage',
        scoreValue: '94%',
      },
      {
        id: 'ssc',
        degree: 'Secondary School Certificate (SSC)',
        institution: 'Tagore Vidyaniketan School',
        period: '2021',
        scoreLabel: 'Percentage',
        scoreValue: '98%',
      },
    ] satisfies EducationItem[],
  },
  achievements: {
    heading: 'Milestones Along the Way.',
    items: [
      {
        id: 'academic-cgpa',
        kind: 'achievement',
        title: 'Academic Excellence',
        issuer: 'Kalasalingam Academy of Research and Education',
        date: '2023–2027',
        highlight: '9.02 / 10 CGPA',
        summary:
          'Maintaining a 9.02/10 CGPA while pursuing B.Tech in Computer Science and Engineering with an Artificial Intelligence and Machine Learning specialization.',
      },
      {
        id: 'phytomaps-ml-impact',
        kind: 'achievement',
        title: 'Machine Learning Internship Impact',
        issuer: 'Phytomaps',
        date: 'October 2025–January 2026',
        highlight: '92% Accuracy · 0.89 F1',
        summary:
          'Built a Random Forest classification pipeline across 100K+ spectral samples, reaching 92% validation accuracy and a 0.89 F1-score.',
      },
      {
        id: 'careai-testing-milestone',
        kind: 'achievement',
        title: 'Engineering Quality Milestone',
        issuer: 'CareAI SaaS',
        date: '2026',
        highlight: '260+ Pytest Tests',
        summary:
          'Expanded the CareAI test suite to 260+ reported Pytest tests covering API workflows, role-based access control, and safety behavior.',
      },
      {
        id: 'innovergence-xxv',
        kind: 'hackathon',
        title: '5th Place Finalist — Innovergence XXV 24-Hour Hackathon',
        issuer: 'Microsoft Learn Student Chapter · Kalasalingam Academy of Research and Education',
        date: 'October 2025',
        highlight: '5th Place Finalist',
        projectRef: 'Project: RealEstateChain',
        fileUrl: '/certificates/innovergence-xxv-hackathon.jpg',
        fileType: 'image',
        summary:
          'Recognized as a 5th Place Finalist during the 24-hour Innovergence XXV hackathon (11–12 October 2025) for building RealEstateChain, a tokenized land ownership concept.',
      },
      {
        id: 'wipro-java-fullstack',
        kind: 'certification',
        title: 'Java Full Stack',
        issuer: 'Wipro TalentNext (Digital Skills Readiness Program)',
        date: 'October 2026',
        credentialId: 'TNext-SE-2026-J_261140177',
        fileUrl: '/certificates/wipro-talentnext-java-fullstack.pdf',
        fileType: 'pdf',
        summary:
          'Completed the TalentNext Digital Skills Readiness Program course on Java Full Stack (Spring Boot, JDBC, SQL/MySQL) from July to October 2026.',
      },
      {
        id: 'google-cloud-genai',
        kind: 'certification',
        title: 'Generative AI Foundations',
        issuer: 'Google Cloud (Gen AI Academy · H2S)',
        date: 'July 2025',
        credentialId: '2025H2S04GENAI-A900078',
        fileUrl: '/certificates/google-cloud-genai-academy.jpg',
        fileType: 'image',
        summary:
          'Completed Google Cloud Gen AI Academy covering Vertex AI, Gemini APIs, Imagen, Streamlit, and Multimodal RAG.',
      },
      {
        id: 'codechef-dbms',
        kind: 'certification',
        title: 'Database Management Systems',
        issuer: 'CodeChef',
        date: 'April 2025',
        credentialId: 'b6151cd',
        verifyUrl: 'https://www.codechef.com/certificates/verify',
        fileUrl: '/certificates/codechef-dbms.jpg',
        fileType: 'image',
        summary:
          'Completed lessons and projects in Database Management Systems (212CSE2305) by CodeChef.',
      },
      {
        id: 'codechef-daa',
        kind: 'certification',
        title: 'Design and Analysis of Algorithms',
        issuer: 'CodeChef',
        date: 'October 2025',
        credentialId: '1a78795',
        verifyUrl: 'https://www.codechef.com/certificates/verify',
        fileUrl: '/certificates/codechef-daa.jpg',
        fileType: 'image',
        summary:
          'Completed all lessons and projects in Design and Analysis of Algorithms by CodeChef.',
      },
    ] satisfies AchievementCert[],
  },
  contact: {
    heading: "Let's Build Something Meaningful.",
    supportingText:
      "I'm interested in opportunities where artificial intelligence, machine learning and software engineering come together to solve meaningful real-world problems. Whether it's a professional opportunity, technical collaboration or an innovative idea, I'd love to connect.",
  },
  footer: {
    name: 'Kuruva Niharika',
    tagline: 'Engineering intelligence. Building with purpose.',
  },
};
