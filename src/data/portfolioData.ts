export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  role: string;
  description: string;
  technologies: string[];
  coverImage: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  credential: string;
  detail: string;
  periodLabel: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  certificateUrl: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  issuer: string;
  title: string;
}

export interface PortfolioData {
  brandWordmark: string;
  hero: {
    label: string;
    headline: string;
    name: string;
    role: string;
    introduction: string;
    primaryCta: string;
    secondaryCta: string;
    visualImage: string;
    visualAlt: string;
  };
  about: {
    sectionTitle: string;
    lead: string;
    bioParagraphOne: string;
    bioParagraphTwo: string;
    philosophyTitle: string;
    philosophyStatement: string;
    focusAreas: string[];
  };
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  experience: ExperienceItem;
  certifications: CertificationItem[];
  resume: {
    sectionTitle: string;
    subtitle: string;
    summaryLine: string;
    pdfPath: string;
    downloadLabel: string;
  };
  contact: {
    headline: string;
    email: string;
    emailNote: string;
    linkedinUrl: string;
    githubUrl: string;
    locationLabel: string;
  };
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  brandWordmark: 'RAKSHAN HC',
  hero: {
    label: 'COMPUTER SCIENCE / AI & ML',
    headline: 'DESIGNING. BUILDING. THINKING BEYOND.',
    name: 'RAKSHAN HC',
    role: 'Developer & AI/ML Enthusiast',
    introduction:
      'B.Tech Computer Science (AI & ML) student focused on clean software engineering, resilient cloud architectures, and practical intelligent systems.',
    primaryCta: 'View Projects',
    secondaryCta: 'Download Resume',
    visualImage: '/src/assets/images/hero_noir_geometry_1796387452560.jpg',
    visualAlt: 'Matte black basalt and brushed bronze architectural kinetic sculpture',
  },
  about: {
    sectionTitle: 'About',
    lead: 'Engineering practical software at the intersection of artificial intelligence, cloud infrastructure, and deliberate interface craft.',
    bioParagraphOne:
      'I am Rakshan HC, currently pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence & Machine Learning at REVA University. My academic foundation spans core systems programming, full-stack web development, and applied machine learning.',
    bioParagraphTwo:
      'Through hands-on cloud computing internships and independent engineering builds, I focus on transforming theoretical models into dependable, human-usable tools—bridging cloud architecture, backend APIs, and responsive frontend experiences.',
    philosophyTitle: 'Personal Philosophy',
    philosophyStatement:
      'Technology earns its permanence through clarity and utility. Whether architecting a serverless pipeline, training a domain classifier, or composing a user interface, every layer should eliminate unnecessary friction and solve a tangible problem with precision.',
    focusAreas: [
      'Software Development',
      'Cloud Computing & Serverless',
      'Applied Artificial Intelligence',
      'Practical Innovation',
    ],
  },
  education: [
    {
      id: 'edu-reva',
      index: '01',
      institution: 'REVA University',
      credential: 'B.Tech in Computer Science & Engineering (AI & ML)',
      detail:
        'Undergraduate engineering degree specializing in Artificial Intelligence, Machine Learning, software architecture, and cloud systems.',
      periodLabel: 'Undergraduate',
    },
    {
      id: 'edu-polytechnic',
      index: '02',
      institution: 'Government Polytechnic, Holenarasipura',
      credential: 'Diploma',
      detail:
        'Technical diploma establishing foundational engineering discipline, programming fundamentals, and applied problem solving.',
      periodLabel: 'Technical Diploma',
    },
    {
      id: 'edu-school',
      index: '03',
      institution: 'Morarji Desai Residential School',
      credential: 'SSLC',
      detail:
        'Secondary School Leaving Certificate marking early academic grounding in mathematics, science, and structured analytical thinking.',
      periodLabel: 'Secondary Education',
    },
  ],
  skills: [
    {
      id: 'skill-programming',
      index: '01',
      category: 'Programming',
      items: ['C', 'Python', 'JavaScript'],
    },
    {
      id: 'skill-frontend',
      index: '02',
      category: 'Frontend',
      items: ['HTML', 'CSS', 'React'],
    },
    {
      id: 'skill-cloud',
      index: '03',
      category: 'Cloud',
      items: ['AWS', 'Serverless Architecture'],
    },
    {
      id: 'skill-aiml',
      index: '04',
      category: 'AI / ML',
      items: ['Machine Learning', 'AI Integration'],
    },
    {
      id: 'skill-tools',
      index: '05',
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code'],
    },
    {
      id: 'skill-design',
      index: '06',
      category: 'Design',
      items: ['Adobe Photoshop'],
    },
  ],
  projects: [
    {
      id: 'proj-chatbot',
      index: '01',
      title: 'AI Cloud Chatbot',
      role: 'Cloud & AI Application Developer',
      description:
        'Conversational assistant architected on cloud services to interpret user queries, manage contextual dialogue flows, and deliver low-latency responses through an integrated web interface.',
      technologies: ['Python', 'AWS', 'Serverless Architecture', 'AI Integration'],
      coverImage: '/src/assets/images/project_ai_chatbot_1796387453729.jpg',
      githubUrl: '',
      liveDemoUrl: '',
      featured: true,
    },
    {
      id: 'proj-sentiment',
      index: '02',
      title: 'Sentiment Analyzer API',
      role: 'Backend & ML Engineer',
      description:
        'RESTful natural language processing service designed to classify text polarity and surface structured sentiment payloads for downstream applications.',
      technologies: ['Python', 'Machine Learning', 'NLP', 'REST API'],
      coverImage: '/src/assets/images/project_sentiment_api_1796387453561.jpg',
      githubUrl: '',
      liveDemoUrl: '',
      featured: false,
    },
    {
      id: 'proj-voice',
      index: '03',
      title: 'Voice Command Processing System',
      role: 'Systems & Speech Processing Developer',
      description:
        'Audio-to-intent pipeline converting spoken instructions into structured system actions through speech recognition and deterministic command routing.',
      technologies: ['Python', 'Speech Recognition', 'AI Integration'],
      coverImage: '/src/assets/images/project_voice_command_1796387454218.jpg',
      githubUrl: '',
      liveDemoUrl: '',
      featured: false,
    },
    {
      id: 'proj-exam',
      index: '04',
      title: 'Online Examination System',
      role: 'Full-Stack Web Developer',
      description:
        'Structured web assessment platform supporting timed evaluations, question delivery, and automated scoring workflows with clean interface ergonomics.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
      coverImage: '/src/assets/images/project_exam_system_1796387454265.jpg',
      githubUrl: '',
      liveDemoUrl: '',
      featured: false,
    },
    {
      id: 'proj-crop',
      index: '05',
      title: 'Soil-Based Crop Recommender',
      role: 'Machine Learning Developer',
      description:
        'Data-driven agricultural decision support model evaluating soil nutrient and environmental parameters to recommend optimal crop selections.',
      technologies: ['Python', 'Machine Learning', 'Data Analysis'],
      coverImage: '/src/assets/images/project_crop_recommender_1796387454928.jpg',
      githubUrl: '',
      liveDemoUrl: '',
      featured: false,
    },
  ],
  experience: {
    id: 'exp-eswara',
    role: 'Cloud Computing Internship',
    company: 'e-SwaRa Technologies',
    location: 'Hassan, Karnataka',
    summary:
      'Completed an industry internship focused on cloud computing fundamentals, serverless deployment workflows, and practical application development.',
    highlights: [
      'Worked on cloud infrastructure concepts, provisioning workflows, and scalable deployment architectures.',
      'Contributed to application development tasks integrating backend logic with cloud-hosted services.',
      'Collaborated within an engineering environment emphasizing maintainable code and operational reliability.',
    ],
    certificateUrl: '',
  },
  certifications: [
    {
      id: 'cert-infosys',
      index: '01',
      issuer: 'Infosys Springboard',
      title: 'Introduction to Cloud Computing',
    },
    {
      id: 'cert-cisco-os',
      index: '02',
      issuer: 'Cisco',
      title: 'Operating Systems Basics',
    },
    {
      id: 'cert-cisco-js',
      index: '03',
      issuer: 'Cisco',
      title: 'JavaScript Essentials 1',
    },
    {
      id: 'cert-cisco-net',
      index: '04',
      issuer: 'Cisco',
      title: 'Networking Basics',
    },
    {
      id: 'cert-cisco-py',
      index: '05',
      issuer: 'Cisco',
      title: 'Python Essentials 1',
    },
  ],
  resume: {
    sectionTitle: 'Curriculum Vitae',
    subtitle: 'Structured overview of education, technical stack, projects, internship, and certifications.',
    summaryLine: 'RAKSHAN HC — B.Tech CSE (AI & ML) · REVA University · Cloud & Software Development',
    pdfPath: '/resume.pdf',
    downloadLabel: 'Download Resume',
  },
  contact: {
    headline: "HAVE A PROJECT IN MIND? LET'S CONNECT.",
    email: 'your.email@example.com',
    emailNote: 'Editable professional email placeholder',
    linkedinUrl: 'https://www.linkedin.com/in/rakshan-h-c-719a2739a/',
    githubUrl: 'https://github.com/Rakshanhc',
    locationLabel: 'Karnataka, India',
  },
};
