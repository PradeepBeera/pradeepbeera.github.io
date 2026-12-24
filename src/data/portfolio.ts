/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONTENT CONFIGURATION
 * ============================================================================
 * Edit this single file to update your profile, links, experience, skills,
 * projects, BusyFree Creative Works showcase, education, certifications,
 * leadership, and Beyond the Code lab items — no need to touch UI components.
 *
 * AUTHENTICITY NOTE:
 * - Replace placeholder URLs marked with `TODO` / empty strings once ready.
 * - Drop a real portrait at `public/images/pradeep.jpg` and set `avatarUrl`
 *   to `/images/pradeep.jpg` if you want to display your photograph.
 * - Drop your PDF resume at `public/resume/Pradeep_Beera_Resume.pdf` and set
 *   `resumeUrl` accordingly.
 */

export interface SocialLinks {
  email: string
  location: string
  github: string
  linkedin: string
  busyfree: string
  /** Direct inbox submission endpoint (FormSubmit AJAX, Formspree, etc.) */
  contactFormEndpoint: string
}

export interface Dimension {
  index: string
  title: string
  description: string
}

export interface ExperienceItem {
  id: string
  company: string
  roles: {
    title: string
    period: string
    badge?: string
    summary: string
    highlights: string[]
  }[]
  location?: string
  note?: string
  isCurrent?: boolean
}

export interface SkillGroup {
  id: string
  label: string
  caption: string
  items: {
    name: string
    context: 'Core' | 'Applied' | 'Fundamentals' | 'Workflow'
  }[]
}

export type ProjectCategory =
  | 'All'
  | 'AI / CV'
  | 'NLP / ML'
  | 'Full Stack'
  | 'Web App'
  | 'Internship'
  | 'Creative'

export type AuthenticityLabel =
  | 'Academic Project'
  | 'Training Project'
  | 'Internship Exposure'
  | 'Independent Initiative'
  | 'Concept / Sample'

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  period: string
  category: Exclude<ProjectCategory, 'All'>
  authenticity: AuthenticityLabel
  organization?: string
  technologies: string[]
  summary: string
  overview: string
  problem: string
  approach: string[]
  learnings: string[]
  architectureNodes: string[]
  githubUrl?: string
  secondaryGithubUrl?: string
  liveUrl?: string
  imageUrl?: string // Drop image in public/images/projects/ and reference here
  artworkVariant:
    | 'deepfake'
    | 'resume'
    | 'events'
    | 'revplay'
    | 'waste'
    | 'cozy'
    | 'busyfree'
  featured?: boolean
  disclosureNote?: string
}

export interface RepoIndexItem {
  name: string
  url: string
  tag: string
  note: string
}

export interface BusyFreeSample {
  id: string
  title: string
  type: string
  label: AuthenticityLabel
  summary: string
  deliverables: string[]
  artworkVariant: 'aura' | 'brew' | 'regional'
  imageUrl?: string // Drop real asset in public/images/busyfree/
}

export interface CertificationItem {
  title: string
  issuer: string
  detail?: string
}

export interface LeadershipItem {
  role: string
  organization: string
  detail: string
}

export interface LabItem {
  id: string
  title: string
  category:
    | 'AI Workflows'
    | 'UI/UX Experiments'
    | 'Web Explorations'
    | 'Digital Branding'
    | 'Content Production'
  status: 'Placeholder Slot' | 'Concept Study' | 'Workflow Study'
  description: string
  tools: string[]
  artworkVariant: 'grid' | 'prompt' | 'type' | 'motion' | 'frame' | 'layout'
  imageUrl?: string
}

export const PORTFOLIO = {
  profile: {
    firstName: 'Pradeep',
    lastName: 'Beera',
    fullName: 'Pradeep Beera',
    monogram: 'PB',
    positioning: 'Software Developer · AI & LLM Analyst · Creative Technologist',
    brandStatement: 'Technology, AI & Creativity.',
    heroHeadlineLead: 'Technology meets',
    heroHeadlineItalicOne: 'imagination.',
    heroHeadlineSecond: 'Ideas become',
    heroHeadlineItalicTwo: 'experiences.',
    heroSupporting:
      'Software and AI professional building practical web products, evaluating LLM outputs, and crafting clean digital experiences.',
    location: 'Hyderabad, India',
    coordinates: '',
    // Portrait stored at public/images/pradeep.jpg
    avatarUrl: './images/pradeep.jpg',
    // Resume PDF stored at public/resume/Pradeep_Beera_Resume.pdf
    resumeUrl: './resume/Pradeep_Beera_Resume.pdf',
    availabilityNote: '',
  },

  social: {
    email: 'pradeepbeera87@gmail.com',
    location: 'Hyderabad, Telangana, India',
    github: 'https://github.com/PradeepBeera',
    linkedin: 'https://www.linkedin.com/in/pradeep-beera-491a63287/',
    busyfree: 'https://www.linkedin.com/in/busyfree-creative-works-4b72a529a/',
    // Swap with a Formspree or Web3Forms URL anytime if preferred
    contactFormEndpoint: 'https://formsubmit.co/ajax/pradeepbeera87@gmail.com',
  } satisfies SocialLinks,

  dimensions: [
    {
      index: '01',
      title: 'Software Development',
      description: 'Practical web applications and responsive interfaces.',
    },
    {
      index: '02',
      title: 'AI & LLM Systems',
      description: 'Response evaluation, annotation, and multimodal workflows.',
    },
    {
      index: '03',
      title: 'Creative Technology',
      description: 'UI/UX design, content, and AI-assisted digital work.',
    },
  ] satisfies Dimension[],

  about: {
    eyebrow: 'About',
    headline: 'Engineering clarity, shaped by design.',
    paragraphs: [
      'Computer Science graduate working across software development, AI/LLM evaluation, and digital design.',
      'From building web applications and testing interfaces to evaluating generative AI responses, I enjoy solving practical problems with clean execution.',
      'Outside full-time work, I run independent creative explorations through BusyFree Creative Works.',
    ],
    journeyStages: [
      {
        year: '2020 – 2024',
        title: 'B.Tech CSE Foundations',
        detail:
          'Kamala Institute of Technology and Science. Core focus on Java, Python, SQL, and web development.',
      },
      {
        year: '2024 – 2025',
        title: 'Creative & Web Delivery',
        detail:
          'Ozibook Tech Solutions — Canva, Figma, WordPress, Wix, and responsive UI/UX implementation.',
      },
      {
        year: '2026',
        title: 'AI/LLM Evaluation Practice',
        detail:
          'Innodata — evaluated LLM outputs, pairwise comparisons, and multimodal data quality.',
      },
      {
        year: 'Present',
        title: 'Enterprise Tech & Side Work',
        detail:
          'Programmer Analyst at Cognizant, alongside independent creative work via BusyFree.',
      },
    ],
  },

  experience: [
    {
      id: 'cognizant',
      company: 'Cognizant',
      location: 'India',
      isCurrent: true,
      roles: [
        {
          title: 'Programmer Analyst',
          period: 'Current',
          badge: 'Current Role',
          summary: 'Enterprise technology role as a Programmer Analyst.',
          highlights: [
            'Current full-time enterprise technology experience.',
            'Project allocations and internal details are omitted per employer confidentiality.',
          ],
        },
      ],
      note: 'Kept high-level pending employer disclosure review.',
    },
    {
      id: 'innodata',
      company: 'Innodata',
      location: 'India',
      roles: [
        {
          title: 'Analyst – AI/LLM Practice',
          period: '2026 · Previous',
          summary: 'Evaluated generative AI outputs across text, image, and multimodal tasks.',
          highlights: [
            'LLM response quality assessment and pairwise comparison.',
            'Image/multimodal evaluation, annotation, and data quality checks.',
            'Transcription, segmentation, and structured evaluation workflows.',
          ],
        },
      ],
    },
    {
      id: 'infosys',
      company: 'Infosys Limited',
      location: 'India',
      roles: [
        {
          title: 'Software Development Engineering Intern',
          period: 'Internship',
          badge: 'E Smart Waste Management',
          summary: 'SDLC internship exposure centered on the E Smart Waste Management project.',
          highlights: [
            'Design, coding, testing, and deployment fundamentals.',
            'Frontend interfaces, backend API concepts, and agile teamwork.',
          ],
        },
      ],
    },
    {
      id: 'ozibook',
      company: 'Ozibook Tech Solutions',
      location: 'India',
      roles: [
        {
          title: 'Web Developer & UI/UX Designer (Intern)',
          period: 'Apr – Oct 2025',
          summary: 'Built responsive web pages and translated Figma designs into live sites.',
          highlights: [
            'HTML, CSS, JavaScript, WordPress, Wix, and Figma-to-Wix builds.',
            'Cross-device testing, debugging, and UX refinements.',
          ],
        },
        {
          title: 'Creative Assistant',
          period: 'May 2024 – Apr 2025',
          summary: 'Supported creative production, Notion workflows, and WordPress updates.',
          highlights: [
            'Digital content in Canva, Figma, and Adobe tools.',
            'AI-assisted workflows and basic on-page SEO updates.',
          ],
        },
      ],
    },
  ] as ExperienceItem[],

  skillGroups: [
    {
      id: 'programming',
      label: 'Programming',
      caption: 'Languages used across coursework, training, and web builds.',
      items: [
        { name: 'Java', context: 'Core' },
        { name: 'Python', context: 'Core' },
        { name: 'SQL', context: 'Applied' },
        { name: 'C', context: 'Fundamentals' },
      ],
    },
    {
      id: 'web',
      label: 'Web Development',
      caption: 'From semantic frontends and CMS builds to backend frameworks.',
      items: [
        { name: 'HTML', context: 'Core' },
        { name: 'CSS', context: 'Core' },
        { name: 'JavaScript', context: 'Applied' },
        { name: 'WordPress', context: 'Applied' },
        { name: 'Wix', context: 'Applied' },
        { name: 'Django', context: 'Fundamentals' },
        { name: 'Spring Boot', context: 'Fundamentals' },
        { name: 'Next.js', context: 'Fundamentals' },
        { name: 'Tailwind CSS', context: 'Applied' },
      ],
    },
    {
      id: 'ai',
      label: 'AI & ML',
      caption: 'Hands-on AI/LLM evaluation workflows paired with ML/CV foundations.',
      items: [
        { name: 'LLM Response Evaluation', context: 'Core' },
        { name: 'Pairwise Comparison', context: 'Core' },
        { name: 'AI Data Annotation', context: 'Core' },
        { name: 'Image Evaluation', context: 'Applied' },
        { name: 'Transcription & Segmentation', context: 'Applied' },
        { name: 'NLP Fundamentals', context: 'Fundamentals' },
        { name: 'Computer Vision Fundamentals', context: 'Fundamentals' },
        { name: 'Video Frame Analysis', context: 'Fundamentals' },
        { name: 'Object Tracking', context: 'Fundamentals' },
        { name: 'LiDAR & Spatial Computing', context: 'Fundamentals' },
      ],
    },
    {
      id: 'design',
      label: 'Design & Content',
      caption: 'Visual thinking and user-focused interface design.',
      items: [
        { name: 'Figma', context: 'Core' },
        { name: 'Canva', context: 'Core' },
        { name: 'UI/UX Design', context: 'Applied' },
        { name: 'Responsive Design', context: 'Applied' },
        { name: 'Graphic Design', context: 'Applied' },
        { name: 'Content Design', context: 'Applied' },
        { name: 'Adobe Photoshop', context: 'Fundamentals' },
        { name: 'Adobe Illustrator', context: 'Fundamentals' },
        { name: 'Uizard.io', context: 'Workflow' },
      ],
    },
    {
      id: 'tools',
      label: 'Tools & Workflow',
      caption: 'Everyday development, notebook, documentation, and AI productivity tools.',
      items: [
        { name: 'Git', context: 'Applied' },
        { name: 'GitHub', context: 'Applied' },
        { name: 'VS Code', context: 'Core' },
        { name: 'Eclipse', context: 'Applied' },
        { name: 'Notion', context: 'Workflow' },
        { name: 'Jupyter Notebook', context: 'Applied' },
        { name: 'Google Colab', context: 'Applied' },
        { name: 'Excel', context: 'Applied' },
        { name: 'ChatGPT & Notion AI', context: 'Workflow' },
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'revplay',
      index: '01',
      title: 'RevPlay',
      subtitle: 'Java Full Stack database-driven application',
      period: 'Training Project',
      category: 'Full Stack',
      authenticity: 'Training Project',
      technologies: ['Java', 'Spring Boot', 'OOP', 'SQL', 'HTML', 'CSS', 'JavaScript'],
      summary:
        'A full-stack training project focused on building a structured, database-driven application using Java, Spring Boot, SQL, and web fundamentals.',
      overview:
        'Developed as part of Java full-stack training to connect object-oriented backend architecture with relational database storage and browser-based UI interactions.',
      problem:
        'Bridging backend Java logic, relational SQL schemas, and responsive frontend screens into a single maintainable project flow.',
      approach: [
        'Organized application logic around Java OOP concepts and Spring Boot layering.',
        'Connected relational database operations using SQL.',
        'Built frontend views using HTML, CSS, and JavaScript to interact with backend flows.',
      ],
      learnings: [
        'End-to-end flow between UI requests, backend controllers, and database tables.',
        'Debugging integration gaps across frontend and backend layers.',
      ],
      architectureNodes: ['Web UI', 'Spring Boot', 'Java Logic', 'SQL Database'],
      githubUrl: 'https://github.com/PradeepBeera/P2_RevPlay_Pradeep',
      secondaryGithubUrl: 'https://github.com/PradeepBeera/RevPlay',
      artworkVariant: 'revplay',
      featured: true,
      disclosureNote:
        'Only verified technologies and repository links from your GitHub screenshot are shown; no unverified features have been invented.',
    },
    {
      id: 'event-management',
      index: '02',
      title: 'Event Management Web Application',
      subtitle: 'Django web app & cross-device UI/UX testing study',
      period: 'Jan – May 2023 · UI Testing Nov 2023',
      category: 'Web App',
      authenticity: 'Academic Project',
      technologies: ['Django', 'SQLite', 'Python', 'HTML/CSS', 'UI/UX Testing'],
      summary:
        'A web application supporting event-related management workflows, later paired with focused responsive layout and UI/UX flow testing.',
      overview:
        'Built using Django and SQLite to understand MVC/MVT web architecture, database modeling, and form-driven event workflows. Later reviewed visually across devices to reduce registration friction.',
      problem:
        'Coordinating event details and user flows cleanly across desktop and mobile viewports without confusing registration steps.',
      approach: [
        'Structured models, views, and templates using Django and SQLite.',
        'Tested visual layouts and responsiveness across devices and browsers.',
        'Documented UI/UX friction points to improve clarity in event registration flows.',
      ],
      learnings: [
        'Clean URL routing and relational modeling in Django.',
        'How systematic UI/UX testing uncovers subtle usability barriers.',
      ],
      architectureNodes: ['Browser UI', 'Django Views', 'Templates', 'SQLite DB'],
      githubUrl: 'https://github.com/PradeepBeera/Event-mangement',
      artworkVariant: 'events',
      featured: true,
    },
    {
      id: 'e-smart-waste-management',
      index: '03',
      title: 'E Smart Waste Management',
      subtitle: 'Software development exposure during Infosys internship',
      period: 'Internship Project',
      category: 'Internship',
      authenticity: 'Internship Exposure',
      organization: 'Infosys',
      technologies: ['SDLC', 'Frontend', 'Backend APIs', 'Agile Collaboration'],
      summary:
        'An internship software project focused on smart waste management, exposing me to collaborative design, coding, testing, and deployment concepts.',
      overview:
        'Gained structured software engineering internship exposure centered on smart waste management workflows within an agile-style environment.',
      problem:
        'Understanding how urban waste workflows can be supported digitally through reliable software architecture and collaborative delivery.',
      approach: [
        'Participated across core SDLC stages including design discussion, coding, and testing.',
        'Focused on reusable code organization and responsive user-facing thinking.',
      ],
      learnings: [
        'Working within team coding standards and iterative review cycles.',
        'Communicating progress and edge cases clearly in technical discussions.',
      ],
      architectureNodes: ['Requirements', 'Design & UI', 'API Concepts', 'Testing'],
      artworkVariant: 'waste',
      featured: true,
      disclosureNote:
        'Kept strictly to verified public scope — no internal employer specifics disclosed.',
    },
    {
      id: 'cozy-corner',
      index: '04',
      title: 'Cozy Corner',
      subtitle: 'Interior design web concept built with Java full stack',
      period: 'Jan – Mar 2024',
      category: 'Full Stack',
      authenticity: 'Academic Project',
      technologies: ['Java', 'Full Stack', 'HTML/CSS', 'JavaScript', 'UI/UX'],
      summary:
        'An interior designing web application exploring customizable visual spaces and user-friendly preview interactions.',
      overview:
        'Created to blend engineering and visual taste — allowing users to explore interior design choices and preview styling preferences inside a structured web interface.',
      problem:
        'Visualizing interior aesthetic choices in a clean, approachable browser experience while keeping UI interactions responsive.',
      approach: [
        'Combined Java full-stack fundamentals with clean layout hierarchy.',
        'Integrated flows for selecting and previewing interior styling options.',
        'Iterated on bug fixes and layout refinements to improve usability.',
      ],
      learnings: [
        'Balancing visual media presentation with functional full-stack structure.',
        'Collaborating through bug reporting and incremental polish.',
      ],
      architectureNodes: ['Design Choices', 'UI Preview', 'Java Backend', 'Issue Fixes'],
      artworkVariant: 'cozy',
      disclosureNote:
        'Referenced from your resume; paste its GitHub URL in src/data/portfolio.ts if public.',
    },
  ] as ProjectItem[],

  /**
   * Additional repositories visible in your uploaded GitHub screenshot.
   * Descriptions are intentionally factual placeholders so nothing is fabricated.
   * Edit notes or remove entries anytime.
   */
  githubIndex: [
    {
      name: 'PradeepBeera/CMS-new-project',
      url: 'https://github.com/PradeepBeera/CMS-new-project',
      tag: 'Repository',
      note: 'Public repository from your GitHub profile — add scope & tech stack once ready.',
    },
    {
      name: 'PradeepBeera/whatsapp-crm',
      url: 'https://github.com/PradeepBeera/whatsapp-crm',
      tag: 'Repository',
      note: 'Public repository from your GitHub profile — add scope & tech stack once ready.',
    },
    {
      name: 'PradeepBeera/antivirus-scanner',
      url: 'https://github.com/PradeepBeera/antivirus-scanner',
      tag: 'Repository',
      note: 'Public repository from your GitHub profile — add scope & tech stack once ready.',
    },
    {
      name: 'PradeepBeera/finzie-homepage',
      url: 'https://github.com/PradeepBeera/finzie-homepage',
      tag: 'Repository',
      note: 'Public repository from your GitHub profile — add scope & tech stack once ready.',
    },
  ] satisfies RepoIndexItem[],

  busyFree: {
    name: 'BusyFree Creative Works',
    eyebrow: 'Side Initiative',
    tagline: 'Less busywork. More impact.',
    positioning: 'AI-assisted creative & digital solutions',
    intro:
      'Independent creative work combining human direction with AI-assisted workflows for brands, local businesses, and organizations.',
    note: 'English & Telugu · Telangana & Andhra Pradesh.',
    meta: [
      { label: 'Region', value: 'Telangana & AP' },
      { label: 'Languages', value: 'English & Telugu' },
      { label: 'Type', value: 'Independent Initiative' },
      { label: 'Approach', value: 'Human-led + AI-assisted' },
    ],
    services: [
      'Video Editing & Reels',
      'Graphic Design',
      'Social Media Creatives',
      'Copywriting & Content',
      'Brand Strategy',
      'Ad Creatives & Thumbnails',
      'UI/UX Design',
      'WordPress, Wix & Shopify',
    ],
    samples: [
      {
        id: 'aura-boutique',
        title: 'Aura Boutique',
        type: 'Brand & Social Creative',
        label: 'Concept / Sample',
        summary: 'Editorial fashion-retail poster and social campaign direction.',
        deliverables: ['Identity', 'Poster Design'],
        artworkVariant: 'aura',
        imageUrl: './images/busyfree/aura-boutique.jpg',
      },
      {
        id: 'brew-bloom-cafe',
        title: 'Brew & Bloom Café',
        type: 'Digital Content Creative',
        label: 'Concept / Sample',
        summary: 'Warm café promotional creative and visual layout concept.',
        deliverables: ['Visuals', 'Social Post'],
        artworkVariant: 'brew',
        imageUrl: './images/busyfree/brew-bloom-cafe.jpg',
      },
      {
        id: 'regional-content-system',
        title: 'Telugu Digital Media Creative',
        type: 'Bilingual Campaign Design',
        label: 'Concept / Sample',
        summary: 'Telugu social media & reels management concept for public outreach.',
        deliverables: ['Telugu Copy', 'Campaign'],
        artworkVariant: 'regional',
        imageUrl: './images/busyfree/regional-telugu.jpg',
      },
    ] as BusyFreeSample[],
  },

  education: {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Kamala Institute of Technology and Science',
    period: 'August 2020 – July 2024',
    location: 'Telangana, India',
  },

  certifications: [
    {
      title: 'Generative AI Master Class',
      issuer: 'Outskill',
    },
    {
      title: 'Cyber Security Skilling Program',
      issuer: 'IIT Kanpur',
      detail: '8 Weeks',
    },
    {
      title: 'Java',
      issuer: 'Infosys Lex',
    },
    {
      title: 'Full Stack Internship',
      issuer: 'EY GDS',
    },
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco',
    },
    {
      title: 'Cybersecurity Analyst Simulation',
      issuer: 'Forage',
    },
    {
      title: 'Python Programming Workshop',
      issuer: 'Brainovision Solution India Pvt Ltd',
    },
  ] as CertificationItem[],

  leadership: [
    {
      role: 'Cybersecurity Volunteer',
      organization: 'Cyber Crime Department, India',
      detail: 'Supported community-focused cyber awareness initiatives.',
    },
    {
      role: 'Captain',
      organization: 'District Football Team · Sangareddy, Telangana',
      detail: 'Led team coordination, discipline, and competitive play.',
    },
    {
      role: 'Coordinator',
      organization: 'NSS Blood Donation Drive',
      detail: 'Helped organize campus participation and volunteer logistics.',
    },
    {
      role: 'Core Team Member',
      organization: 'Debate & Quiz Competitions',
      detail: 'Contributed for 1 year to event planning and student engagement.',
    },
    {
      role: 'Volunteer',
      organization: 'COVID-19 Municipal Support Program',
      detail: 'Participated in local community outreach and assistance.',
    },
  ] satisfies LeadershipItem[],

  lab: {
    eyebrow: 'Beyond the Code',
    headline: 'Experiments, workflows & creative curiosity.',
    subtitle:
      'An editorial space for ongoing studies across AI-assisted production, interface design, and digital branding. Slot real screenshots in public/images/lab/ as projects wrap.',
    categories: [
      'All',
      'AI Workflows',
      'UI/UX Experiments',
      'Web Explorations',
      'Digital Branding',
      'Content Production',
    ] as const,
    items: [
      {
        id: 'lab-llm-rubric',
        title: 'Structured LLM Evaluation Rubrics',
        category: 'AI Workflows',
        status: 'Workflow Study',
        description:
          'Personal notes on breaking subjective AI output comparisons into clear quality dimensions: helpfulness, accuracy, tone, and instruction adherence.',
        tools: ['LLM Evaluation', 'Notion', 'Markdown'],
        artworkVariant: 'prompt',
      },
      {
        id: 'lab-figma-wix',
        title: 'Figma-to-Responsive Web Patterns',
        category: 'UI/UX Experiments',
        status: 'Concept Study',
        description:
          'Exploring spacing systems, typographic hierarchy, and smooth responsive handoffs between Figma concepts and live CMS platforms.',
        tools: ['Figma', 'Wix', 'CSS Grid'],
        artworkVariant: 'grid',
      },
      {
        id: 'lab-editorial-type',
        title: 'Editorial Web Layout Explorations',
        category: 'Web Explorations',
        status: 'Placeholder Slot',
        description:
          'Reserved slot for upcoming interactive micro-site experiments, scroll choreography, and dark-mode typography studies.',
        tools: ['React', 'Tailwind CSS', 'Framer Motion'],
        artworkVariant: 'type',
      },
      {
        id: 'lab-bilingual-brand',
        title: 'Minimal Brand System Templates',
        category: 'Digital Branding',
        status: 'Placeholder Slot',
        description:
          'Reserved slot for future identity kits, color token explorations, and bilingual English/Telugu social guidelines.',
        tools: ['Canva', 'Figma', 'Brand Strategy'],
        artworkVariant: 'layout',
      },
      {
        id: 'lab-reels-pipeline',
        title: 'AI-Assisted Short-Form Production',
        category: 'Content Production',
        status: 'Workflow Study',
        description:
          'Streamlining ideation, scripting, and thumbnail iteration with AI while keeping final pacing and visual storytelling human-led.',
        tools: ['Content Planning', 'AI Tools', 'Video Editing'],
        artworkVariant: 'frame',
      },
      {
        id: 'lab-interaction-notes',
        title: 'Micro-Interaction & Motion Studies',
        category: 'UI/UX Experiments',
        status: 'Placeholder Slot',
        description:
          'Reserved slot for hover feedback, drawer transitions, and reduced-motion-friendly UI state prototypes.',
        tools: ['Motion', 'UX Design', 'Accessibility'],
        artworkVariant: 'motion',
      },
    ] as LabItem[],
  },
}
