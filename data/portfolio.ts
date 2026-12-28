/**
 * Every fact on the site lives here. Sections only lay it out.
 *
 * Sources: the previous version of this site, the project READMEs on
 * github.com/rahil1801, and the public Credly badge pages.
 */

export const site = {
  brand: 'NIBRAS',
  name: 'Rahil Alam',
  url: 'https://nibras-rahil.vercel.app',
  tagline: 'Building Digital Experiences That Illuminate Ideas.',
  intro:
    "I'm Rahil Alam, a Full Stack Developer and AI Enthusiast building scalable applications, intelligent systems, and creative digital experiences.",
  resume: 'https://drive.google.com/file/d/1DZdzEs9LnutoHOI0Bl87lZTOADHOL56q/view?usp=sharing',
  email: 'rahilalam80@gmail.com',
  phone: '+91 9301582948',
  phoneHref: 'tel:+919301582948',
  location: 'Madhya Pradesh, India',
} as const

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export const socials = [
  { label: 'GitHub', href: 'https://github.com/rahil1801' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rahil-alam-541a9b198/' },
  { label: 'Medium', href: 'https://medium.com/@rahilalam80' },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~017de4d4fd56f7a391?mp_source=share' },
] as const

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  tech: string[]
  /** Light colour of the project's stage. */
  field: string
  /** Real screenshot, or a drawn diagram where no usable one exists. */
  image?: { src: string; alt: string; position?: string }
  diagram?: 'test-cases' | 'insurance' | 'blog'
  live?: string
  github?: string
  /** What it does, for the detail view. */
  details: string[]
}

export const projects: Project[] = [
  {
    slug: 'workflow-builder',
    title: 'AI-Powered Workflow Builder',
    category: 'Full stack and AI',
    description: 'A full-stack AI-powered platform enabling dynamic visual workflow creation and automation.',
    tech: ['MERN Stack', 'LLM Integration', 'React Flow', 'MongoDB'],
    field: '#2f62f0',
    image: {
      src: '/projects/flowspark.webp',
      alt: 'FlowSpark home screen with options to create a workflow, run it and inspect its history',
      position: 'left top',
    },
    live: 'https://flowspark-workflow.vercel.app/',
    github: 'https://github.com/rahil1801/flowspark-workflow-builder',
    details: [
      'Chains text-processing steps such as cleaning, summarizing, entity extraction and tone rewriting.',
      'Sends summarization, extraction and rewriting to an LLM, and keeps plain text cleaning local.',
      'Saves recent runs in MongoDB so each execution can be reviewed later.',
      'Checks the health of the backend, database and LLM connection.',
    ],
  },
  {
    slug: 'ai-operations-assistant',
    title: 'AI Operations Assistant',
    category: 'Agentic AI',
    description: 'An agentic AI system implementing structured reasoning pipelines with Groq LLaMA.',
    tech: ['Python', 'Groq LLaMA', 'Multi-Agent System', 'Streamlit'],
    field: '#d8323f',
    image: {
      src: '/projects/ai-operations.webp',
      alt: 'AI Operations Assistant in Streamlit, with provider settings on the left and a prompt box',
      position: 'left top',
    },
    live: 'https://aioperationsassistant.streamlit.app/',
    github: 'https://github.com/rahil1801/ai_ops_assistant',
    details: [
      'A planner agent turns a plain-language request into an ordered plan in JSON.',
      'An executor agent runs the plan against GitHub, weather, currency, news and Stack Overflow APIs.',
      'A verifier agent validates and finalizes the results before they reach the user.',
      'Keeps conversational memory, so follow-up questions work in context.',
    ],
  },
  {
    slug: 'ai-test-case-generator',
    title: 'AI Test Case Generator',
    category: 'Agentic AI',
    description:
      'An autonomous AI Agent using CrewAI to generate structured software test cases directly from requirements.',
    tech: ['Python', 'CrewAI', 'Gemini API', 'Agentic AI'],
    field: '#f0642f',
    diagram: 'test-cases',
    details: [
      'Takes written software requirements as its input.',
      'Runs autonomously as a CrewAI agent backed by the Gemini API.',
      'Returns structured test cases instead of free-form text.',
    ],
  },
  {
    slug: 'intent-based-chatbot',
    title: 'Intent-Based Chatbot',
    category: 'Machine learning',
    description:
      'An intelligent intent-classification chatbot using Python, NLP preprocessing, Keras, and NLTK.',
    tech: ['Python', 'NLP', 'Machine Learning', 'Streamlit'],
    field: '#8a4fd0',
    image: {
      src: '/projects/chatbot.webp',
      alt: 'Chatbot Assistant interface with a message box and conversation history panel',
      position: 'left top',
    },
    live: 'https://intent-based-chatbot-rahil1801.streamlit.app/',
    github: 'https://github.com/rahil1801/chatbot',
    details: [
      'Recognizes the intent behind a message and answers accordingly.',
      'Uses NLP preprocessing with NLTK and a neural network built in Keras.',
      'Learns from a dataset of intents, entities and example phrases.',
    ],
  },
  {
    slug: 'auctioneer',
    title: 'Online Auction Platform\u00a0– Auctioneer',
    category: 'Full stack',
    description:
      'A full-stack online auction platform supporting real-time bidding, authentication, and scalable communication.',
    tech: ['MERN Stack', 'Socket.io', 'JWT', 'Firebase', 'GitHub Actions'],
    field: '#c22a8c',
    image: {
      src: '/projects/auctioneer.webp',
      alt: 'Auctioneer landing page with the headline Discover Rare Treasures',
      position: 'center top',
    },
    live: 'https://auctioneer-client.vercel.app/',
    github: 'https://github.com/rahil1801/auctioneer',
    details: [
      'Bids sync live over WebSockets, with no page refresh.',
      'Auctions close themselves when time runs out and the highest bidder is assigned as the winner.',
      'Sign-in uses JWT in httpOnly cookies, or Google through Firebase.',
      'Sellers can create, edit and track their own auctions.',
    ],
  },
  {
    slug: 'medical-insurance-predictor',
    title: 'Medical Insurance Predictor',
    category: 'Machine learning',
    description: 'A machine learning model built using Logistic Regression to predict medical insurance costs.',
    tech: ['Python', 'Scikit-learn', 'Machine Learning', 'Streamlit'],
    field: '#12908a',
    diagram: 'insurance',
    github: 'https://github.com/rahil1801/MediPredict',
    details: [
      'Estimates insurance costs from personal health and demographic information.',
      'Built as a learning project, so its predictions are not meant for real decisions.',
    ],
  },
  {
    slug: 'blogging-application',
    title: 'Blogging Application',
    category: 'Full stack',
    description: 'A full-stack blogging application with secure authentication and content management.',
    tech: ['MERN Stack', 'Redux', 'MongoDB'],
    field: '#c98a16',
    // The previous demo domain (jeviknows.com) now shows a parked page, so it is not linked.
    diagram: 'blog',
    details: [
      'Covers writing, publishing and managing posts in one application.',
      'Protects accounts with secure authentication.',
      'Manages client state with Redux and stores content in MongoDB.',
    ],
  },
]

export const about = {
  statement:
    'I turn curiosity into working software, from real-time auction systems to AI-powered workflow builders.',
  paragraphs: [
    "I'm a passionate full stack web developer with a Bachelor's in Computer Science Engineering. With hands-on experience in the MERN stack and machine learning, I love creating innovative solutions that make a difference.",
    'My journey in tech has been driven by a desire to solve real-world problems through code. I keep learning as the field moves, and right now that means Agentic AI and Generative AI: systems that combine automation, creativity and reasoning.',
  ],
  facts: [
    { value: '8.15', label: 'CGPA out of 10' },
    { value: '5+', label: 'projects built' },
  ],
  notes: ['B.Tech in Computer Science', 'Based in Madhya Pradesh, India', 'Open to opportunities'],
}

export const experience = [
  {
    role: 'Production Technical Intern',
    company: 'Ardem Data Services Pvt. Ltd.',
    period: 'March 2026 – Present',
    current: true,
    meta: 'Remote',
    points: [
      'Managing end-to-end production workflows, with accurate data processing, quality validation and timely delivery.',
      'Coordinating with cross-functional technical teams to resolve client requests and improve processes.',
      'Handling client requests and non-accounting PO operations while following SOPs and defined SLAs.',
      'Maintaining documentation, reports and process records for audit readiness and performance tracking.',
    ],
    skills: ['Python', 'SQL', 'Excel', 'MS Office', 'Team Management', 'Communication'],
  },
  {
    role: 'Web Developer Intern',
    company: 'Edunet Foundation Ltd.',
    period: 'December 2024 – March 2025',
    current: false,
    meta: 'Project: Auctioneer – Online Auction Platform',
    points: [
      'Engineered a full-stack auction platform supporting 100+ concurrent users.',
      'Implemented real-time bidding using Socket.io.',
      'Integrated JWT authentication with httpOnly cookies and Firebase Google Authentication.',
      'Optimized RESTful APIs for scalability.',
      'Established CI/CD using GitHub Actions for automated builds and testing.',
    ],
    skills: ['MERN Stack', 'Socket.io', 'JWT', 'CI/CD', 'GitHub Actions', 'Firebase'],
  },
]

export const education = [
  {
    title: 'B.Tech in Computer Science Engineering',
    school: 'Hitkarini College of Engineering and Technology',
    place: 'Jabalpur, Madhya Pradesh',
    period: '2021 – 2025',
    result: 'CGPA 8.15/10',
    coursework: ['Algorithms', 'Operating Systems', 'DBMS', 'Web Development', 'Machine Learning'],
  },
  {
    title: 'Higher Secondary Certificate (12th)',
    school: 'Little Kingdom School',
    place: 'CBSE',
    period: '2020',
    result: '77.8%',
    coursework: [],
  },
]

export const expertise = [
  {
    title: 'Full Stack Development',
    description: 'Building responsive, scalable applications using modern frontend and backend technologies.',
    tech: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    glow: 'rgb(247 128 60 / 0.42)',
    icon: 'stack',
  },
  {
    title: 'AI & Machine Learning',
    description:
      'Building intelligent applications, integrating LLMs, and developing AI-powered automation systems.',
    tech: ['Python', 'NLP', 'Machine Learning', 'CrewAI', 'Groq', 'Gemini'],
    glow: 'rgb(166 108 192 / 0.48)',
    icon: 'agents',
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Working with cloud deployment, containerization, CI/CD, and application infrastructure.',
    tech: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Git'],
    glow: 'rgb(251 175 63 / 0.38)',
    icon: 'pipeline',
  },
] as const

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { group: 'Database', items: ['MongoDB', 'MySQL'] },
  { group: 'Programming', items: ['JavaScript', 'Python', 'C++'] },
  { group: 'AI and ML', items: ['Machine Learning', 'NLP', 'CrewAI', 'LLM Integration', 'Generative AI'] },
  { group: 'DevOps and Cloud', items: ['Docker', 'AWS', 'GitHub Actions', 'CI/CD', 'Git', 'Vercel'] },
]

export const certifications = [
  {
    title: 'Mastering Data Science – Analysis to Application',
    issuer: 'Udemy',
    date: 'September 2025',
    href: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-33639e95-03aa-4946-bc8b-9de986346020.pdf',
  },
  {
    title: 'React, NodeJS, Express & MongoDB – The Fullstack Guide',
    issuer: 'Udemy',
    date: 'July 2025',
    href: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-d081ad15-a1c9-42ec-875f-f595dc56cedc.pdf',
  },
  {
    title: 'Build Real World AI Applications with Gemini and Imagen Skill Badge',
    issuer: 'Google Cloud',
    date: 'July 2025',
    href: 'https://www.credly.com/badges/49b8392a-b637-4819-bc7a-8f1177c0f8a4/public_url',
  },
  {
    title: 'Prompt Design in Vertex AI Skill Badge',
    issuer: 'Google Cloud',
    date: 'July 2025',
    href: 'https://www.credly.com/badges/1c01d4bc-ee2d-4b05-9e94-7a4701ccaf80/public_url',
  },
  {
    title: 'Internship on Artificial Intelligence and Data Analytics',
    issuer: 'Edunet Foundation',
    date: 'January 2025',
    href: 'https://drive.google.com/file/d/1KTgdRPTj2XhQlfMJl-osM6KjipUg4ieI/view?usp=sharing',
  },
]

export const concepts = [
  {
    title: 'AI Website Builder',
    description: 'Generate complete websites from natural-language descriptions.',
  },
  {
    title: 'AI Test Case Generator',
    description:
      'Automatically generate structured software test cases, taking the CrewAI agent above from requirements to reading code as well.',
  },
  {
    title: 'AI-Powered Video Generator',
    description: 'Convert Manim scripts into animated educational videos.',
  },
  {
    title: 'AI Agent – Digital Twin',
    description:
      'An intelligent digital representation of myself that can answer questions about my skills, experience, and projects.',
  },
]

export const articles = [
  {
    category: 'Web Development',
    title: 'Building an Online Auction Platform with MERN Stack',
    description:
      'A comprehensive guide on engineering a real-time auction platform with WebSockets, robust authentication, and scalable design.',
    date: 'August 2025',
    href: 'https://medium.com/@rahilalam80/building-a-real-time-online-auction-platform-with-mern-stack-socket-io-0cd6ebfb6581',
  },
  {
    category: 'Artificial Intelligence',
    title: 'Building Real-World AI Applications with Gemini & Imagen on Google Vertex AI',
    description:
      'Building AI-powered applications using Google’s Vertex AI platform, integrating Gemini for natural language processing and multimodal capabilities.',
    date: 'July 2025',
    href: 'https://medium.com/@rahilalam80/building-real-world-ai-applications-with-gemini-imagen-on-google-vertex-ai-ef6b68d16552',
  },
  {
    category: 'Cloud Computing',
    title: 'My Experience Completing the Prompt Design in Vertex AI Skill Badge',
    description:
      'What I learned earning the Prompt Design in Vertex AI skill badge from Google Cloud.',
    date: 'July 2025',
    href: 'https://medium.com/@rahilalam80/my-experience-completing-the-prompt-design-in-vertex-ai-skill-badge-181a8a7ec9aa',
  },
]
