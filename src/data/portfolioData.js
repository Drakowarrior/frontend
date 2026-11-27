import { SITE_CONFIG } from '../config/siteConfig';

export const PERSONAL_INFO = {
  name: "Karan Garg",
  title: "Applied AI / Machine Learning Engineer",
  eyebrow: "APPLIED AI • MACHINE LEARNING ENGINEER",
  tagline: "BUILDING INTELLIGENT SYSTEMS FOR THE REAL WORLD.",
  bio: "Applied AI and Machine Learning enthusiast with hands-on experience building AI-powered applications, deep learning models, and Bioinformatics research tools.",
  objective: "Applied AI and Machine Learning enthusiast with hands-on experience building AI-powered applications, deep learning models, and Bioinformatics research tools. Skilled in Python, PyTorch, NLP, Generative AI, and developing intelligent systems that transform complex data into actionable insights. Interested in building practical, scalable, and reliable AI solutions.",
  email: SITE_CONFIG.email,
  phone: SITE_CONFIG.phone,
  github: SITE_CONFIG.githubUrl,
  linkedin: SITE_CONFIG.linkedinUrl,
  resumeUrl: SITE_CONFIG.resumeUrl,
  location: SITE_CONFIG.location,
  roles: [
    "Applied AI Engineer",
    "Machine Learning Engineer",
    "Bioinformatics Developer",
    "Full-Stack AI Builder"
  ]
};

export const IDENTITY_STATEMENT = {
  lines: [
    "I don't just build websites.",
    "I build systems that think,",
    "interfaces that communicate,",
    "and products that solve problems."
  ],
  quoteAuthor: "Karan Garg",
  quoteRole: "Applied AI / Machine Learning Engineer"
};

export const CURRENT_FOCUS = [
  { label: "AI-Powered Applications", tag: "LLM Orchestration" },
  { label: "Bioinformatics Research Tools", tag: "NCBI & ClinVar" },
  { label: "Deep Learning & NLP", tag: "PyTorch & Transformers" },
  { label: "RAG & Vector Search", tag: "Semantic Retrieval" },
  { label: "Full-Stack AI Platforms", tag: "FastAPI + React" }
];

export const FEATURED_PROJECTS = [
  {
    id: "sarva-ai",
    slug: "sarva-ai",
    number: "01",
    title: "SARVA AI",
    subtitle: "FULL-STACK AI ASSISTANT",
    category: "Full-Stack AI Platform",
    featured: true,
    stack: ["Python", "FastAPI", "React.js", "Groq API", "MongoDB Atlas", "JWT", "REST APIs", "Vercel", "Render"],
    summary: "Developed and deployed a full-stack AI assistant integrating Groq-hosted large language models through FastAPI endpoints to process user prompts and return AI-generated responses to a React-based chat interface.",
    description: "SARVA AI is a full-stack AI assistant designed to integrate Groq-hosted large language models via FastAPI endpoints for high-throughput prompt processing and real-time responses. It features configurable backend model parameters and output-token constraints, multi-session context management backed by MongoDB Atlas, cryptographic JWT authorization, and an end-to-end cloud deployment across Vercel and Render.",
    problem: "Modern AI applications require low-latency inference, dynamic backend-managed token limits, and secure, isolated multi-session conversation histories without risking data collisions or uncontrolled API costs.",
    solution: "Architected an asynchronous FastAPI backend integrated with Groq LLM inference, JWT authorization guards, MongoDB Atlas persistent session clustering, and a responsive React.js chat interface deployed across Vercel and Render.",
    metrics: [
      { label: "Inference Engine", value: "Groq LPU", desc: "Ultra-fast Large Language Model response generation with sub-second token delivery" },
      { label: "Token Governance", value: "Dynamic", desc: "Backend-managed context limits and adjustable token constraints" },
      { label: "Data Persistence", value: "MongoDB Atlas", desc: "Multi-session conversation history and thread isolation" },
      { label: "Security Pipeline", value: "JWT Auth", desc: "Cryptographic token verification and protected REST endpoints" }
    ],
    highlights: [
      "Groq-hosted large language models integrated through asynchronous FastAPI endpoints to process user prompts",
      "Backend-managed LLM configuration and output-token limits for customizable model constraints",
      "Chat and session-management workflows with MongoDB Atlas for persistent multi-conversation history",
      "JWT-based cryptographic authentication & session isolation pipeline",
      "Integrated frontend, backend, AI-provider, and database services across React/Vite and FastAPI",
      "Production deployment on Vercel (Client) and Render (Backend API)"
    ],
    featureModules: [
      {
        title: "Groq LLM High-Speed Inference",
        category: "AI Reasoning",
        desc: "Integrated Groq-hosted large language models through FastAPI endpoints to deliver real-time, low-latency conversational intelligence to the React chat interface."
      },
      {
        title: "Backend Model & Token Configuration",
        category: "Parameter Governance",
        desc: "Backend-managed LLM settings and output-token constraints, allowing dynamic adjustment according to application requirements and API rate limits."
      },
      {
        title: "Persistent Session & Chat Management",
        category: "Data Persistence",
        desc: "Multi-session conversation workflows backed by MongoDB Atlas, enabling users to maintain separate threads, retrieve chat history, and persist state."
      },
      {
        title: "Cryptographic JWT Security",
        category: "Identity & Access",
        desc: "Token-based user authentication and route protection ensuring strict session isolation and confidential chat persistence."
      },
      {
        title: "Multi-Provider Architecture",
        category: "Full-Stack Orchestration",
        desc: "Seamless full-stack orchestration coordinating React/Vite client, FastAPI backend, Groq AI inference, and MongoDB Atlas database."
      },
      {
        title: "Production Multi-Cloud Deployment",
        category: "DevOps & Cloud",
        desc: "Continuous integration and delivery with edge distribution on Vercel for the frontend and Render for the asynchronous FastAPI web service."
      }
    ],
    techBreakdown: {
      frontend: ["React 18", "Tailwind CSS", "Vite", "Framer Motion", "Lucide React", "Axios"],
      backend: ["FastAPI (Python 3.11)", "Uvicorn ASGI", "Groq API SDK", "PyJWT Security", "Motor (Async MongoDB Driver)"],
      infrastructure: ["Vercel (Frontend Client Hosting)", "Render (Backend Web Service)", "MongoDB Atlas (Cloud NoSQL)", "JWT Auth Pipeline", "CORS Guard"]
    },
    architecture: [
      { step: "User Client", title: "USER INTERFACE", desc: "Interactive prompt submission and real-time streaming feedback", tech: "React.js + Vite" },
      { step: "React Frontend", title: "REACT CLIENT", desc: "Dynamic UI, JWT state management, session switcher", tech: "React 18 + Tailwind" },
      { step: "REST API Gateway", title: "REST API", desc: "CORS handling, request rate-limiting, and payload validation", tech: "HTTP/2 REST" },
      { step: "FastAPI Backend", title: "FASTAPI", desc: "Asynchronous router, token limits, and prompt orchestration", tech: "Python 3.11" },
      { step: "JWT Auth Guard", title: "JWT AUTH", desc: "Cryptographic token verification & user session isolation", tech: "PyJWT Security" },
      { step: "AI Inference Service", title: "GROQ API", desc: "Groq LPU-accelerated LLM reasoning and response generation", tech: "Groq Cloud LLM" },
      { step: "MongoDB Atlas", title: "MONGODB ATLAS", desc: "Persistent document indexing for user histories & chat logs", tech: "Cloud NoSQL" },
      { step: "Cloud Deployment", title: "DEPLOYMENT", desc: "Continuous delivery with edge distribution & SSL", tech: "Vercel + Render" }
    ],
    github: SITE_CONFIG.sarvaGithubUrl,
    liveDemo: SITE_CONFIG.sarvaLiveUrl,
    status: "Live & Deployed",
    badge: "Production AI Platform"
  },
  {
    id: "genedxplorer",
    slug: "genedxplorer",
    number: "02",
    title: "GeneDxplorer",
    subtitle: "INTERACTIVE DISEASE–GENE EVIDENCE EXPLORER",
    category: "Genomics & Clinical Genetics Platform",
    featured: true,
    stack: [
      "Python", "FastAPI", "React 18", "Vite 5", "Biopython", "D3.js 7", 
      "Recharts 2", "NCBI MedGen", "ClinVar", "Pandas", "Pydantic", 
      "REST APIs", "Render", "Vercel"
    ],
    summary: "A full-stack genomic research platform querying NCBI MedGen and ClinVar via Entrez E-utilities for real-time disease-gene relationships, clinical variant classifications, Jaccard similarity comparisons, and interactive D3 force-directed knowledge graphs.",
    description: "GeneDxplorer is a full-stack genomic research and clinical genetics exploration application. It queries the National Center for Biotechnology Information (NCBI) MedGen and ClinVar databases via Entrez E-utilities to retrieve real-time disease-gene relationships, genetic variation classifications, functional consequence annotations, and publication provenance without relying on mock data or unverified claims. Built with a FastAPI scientific service backend and a modern React 18 + Vite frontend, GeneDxplorer translates complex genomic query workflows into an intuitive visual platform for geneticists, bioinformaticians, and medical researchers.",
    problem: "Researchers and geneticists face fragmented biomedical databases, inconsistent XML and JSON schemas, unverified mock datasets, redundant gene entries, lack of standardized cross-disease comparison metrics, and missing provenance tracking when exploring disease-gene correlations.",
    solution: "Engineered a decoupled scientific architecture combining an asynchronous FastAPI service with a high-performance React 18 + Vite frontend. Integrates direct Entrez E-utilities query ingestion, in-memory TTL caching with polite request throttling, clinical variant frequency prioritization (Pathogenic, Likely Pathogenic, VUS, Benign), Jaccard similarity indices across 2 to 5 diseases, dynamic D3 force-directed knowledge graphs, and a comprehensive provenance suite computing cryptographic SHA-256 run checksums alongside BibTeX/RIS citation exports.",
    metrics: [
      { label: "NCBI Live Retrieval", value: "Real-Time", desc: "Live Entrez E-utilities query execution for MedGen & ClinVar records" },
      { label: "Comparative Scope", value: "2 to 5", suffix: " Conditions", desc: "Multi-disease Jaccard similarity indices and shared gene breakdowns" },
      { label: "Knowledge Graph", value: "D3 Force-Directed", desc: "Dynamic disease-to-gene associations and phenotypic link mapping" },
      { label: "Quality Assurance", value: "57 Tests", desc: "Deterministic Pytest unit & live integration test coverage" }
    ],
    highlights: [
      "Live NCBI MedGen & ClinVar Retrieval: Real-time query of condition records, associated gene symbols, Concept UIDs, and clinical variant classifications without mock data",
      "Disease Exploration & Gene Prioritization: Candidate gene profiles detailing clinical significance (Pathogenic, Likely Pathogenic, VUS, Benign) and functional variant types (missense, nonsense, frameshift, splice site)",
      "Interactive Multi-Disease Comparison: Cross-condition genetic comparison across 2 to 5 diseases with shared/unique gene breakdowns and Jaccard similarity indices J(A,B) = |A ∩ B| / |A ∪ B|",
      "Dynamic Force-Directed Knowledge Graph: Interactive D3.js 7 network graph mapping disease-to-gene links with node dragging, zoom/pan navigation, and degree-filtered viewing",
      "Provenance & Reproducibility Suite: Exact NCBI query parameter tracking, PubMed UID extraction, BibTeX/RIS citation exports, and run checksum computation",
      "Workspace & Cohort Hub: Persistent analysis sessions in browser localStorage, pinned disease cohorts, and one-click CSV/JSON summary dataset exports",
      "Built-in Engineering Resilience: In-memory TTL caching layer (24h default), polite NCBI rate limiting (up to 10 req/s), exponential backoff retries, and sanitized error boundaries",
      "Decoupled Production Deployment: High-throughput FastAPI ASGI backend on Render paired with an optimized React 18 + Vite SPA deployed on Vercel"
    ],
    featureModules: [
      {
        title: "Live NCBI MedGen & ClinVar Retrieval",
        category: "Genomics Ingestion",
        desc: "Live search and retrieval of condition records, associated gene symbols, MedGen Concept UIDs, and clinical variant classifications directly through NCBI Entrez E-utilities without mock data or unverified claims."
      },
      {
        title: "Disease Exploration & Gene Prioritization",
        category: "Clinical Analytics",
        desc: "Comprehensive disease view detailing candidate genes, clinical significance tallies (Pathogenic, Likely Pathogenic, VUS, Benign), and functional variant types (missense, nonsense, frameshift, splice site)."
      },
      {
        title: "Interactive Multi-Disease Comparison",
        category: "Comparative Genomics",
        desc: "Compare genetic architectures across 2 to 5 conditions with shared/unique gene breakdowns, comparative metric cards, and mathematical Jaccard similarity indices: J(A,B) = |A ∩ B| / |A ∪ B|."
      },
      {
        title: "Dynamic Knowledge Graph (D3.js 7)",
        category: "Network Visualization",
        desc: "Force-directed D3 network graph mapping disease-to-gene associations and shared phenotypic links with interactive node drag, pan/zoom canvas, and degree-filtered viewing."
      },
      {
        title: "Provenance & Reproducibility Suite",
        category: "Scientific Rigor",
        desc: "Complete transparency tools with exact NCBI query parameter tracking, PubMed UID extraction, automated BibTeX and RIS citation exports, and SHA-256 run checksum computation."
      },
      {
        title: "Workspace & Cohort Export Hub",
        category: "Data Management",
        desc: "Save analysis sessions to browser storage (localStorage), manage pinned disease cohorts, and export CSV/JSON summary datasets for downstream bioinformatics workflows."
      }
    ],
    techBreakdown: {
      frontend: [
        "React 18 (Functional components with Hooks)",
        "Vite 5 with Rollup chunk splitting (vendor-recharts, vendor-d3)",
        "React Router 6 (Browser history navigation)",
        "D3.js 7 (Force-directed network graph)",
        "Recharts 2 (Variant distribution charts)",
        "Lucide React",
        "Plus Jakarta Sans & Source Sans 3"
      ],
      backend: [
        "FastAPI 0.115+ (Scientific REST API)",
        "Uvicorn 0.34+ (ASGI Production Server)",
        "Biopython 1.84+ (Entrez parsing & biological data structures)",
        "Pandas 2.2+ (Dataframe aggregations)",
        "Matplotlib 3.10+ (Plotting & metrics)",
        "Pydantic 2.10+ & pydantic-settings (Strict data validation)",
        "Pytest 8+ with pytest-asyncio (57 unit & integration tests)"
      ],
      infrastructure: [
        "Render: Native Python web service for FastAPI backend",
        "Vercel: Vite SPA hosting with client-side SPA rewrites (vercel.json)",
        "NCBI Entrez E-utilities (3 to 10 req/s with API key)",
        "In-Memory TTL Caching (24h default cache life)",
        "CORS Security Protection & Sanitized Error Handlers"
      ]
    },
    scientificNote: "GeneDxplorer is an exploratory research platform engineered for geneticists, bioinformaticians, and medical researchers. Variant frequencies reflect database curation volume, while Jaccard indices quantify curated gene overlap rather than direct clinical equivalence.",
    architecture: [
      { step: "Query Interface", title: "EXPLORER SPA", desc: "Interactive disease search, multi-condition selection & cohort management", tech: "React 18 + Vite 5" },
      { step: "API Client", title: "AXIOS GATEWAY", desc: "API abstraction layer managing proxying, base URLs, and error handlers", tech: "Axios / Fetch" },
      { step: "FastAPI Backend", title: "FASTAPI ASGI", desc: "High-throughput asynchronous REST endpoints with Pydantic validation", tech: "FastAPI 0.115+" },
      { step: "Cache & Rate Limiting", title: "TTL CACHE & THROTTLE", desc: "In-memory caching layer (24h TTL) with exponential backoff & rate limiting", tech: "MemoryCache + Decorators" },
      { step: "NCBI Entrez Client", title: "MEDGEN & CLINVAR", desc: "Live E-utilities pipeline retrieving Concept UIDs and clinical variant data", tech: "Biopython Entrez" },
      { step: "Aggregation Engine", title: "VARIANT & DEDUP ENGINE", desc: "Variant classification (Pathogenic/VUS/Benign) and functional type tallies", tech: "Biopython + Pandas" },
      { step: "Comparison Engine", title: "JACCARD SIMILARITY", desc: "Cross-disease gene overlap computation: J(A,B) = |A ∩ B| / |A ∪ B|", tech: "Statistical Metrics" },
      { step: "Visualization & Export", title: "D3 GRAPH & EXPORT", desc: "D3 force-directed network, Recharts, SHA-256 checksums & BibTeX/RIS export", tech: "D3.js + Recharts + SHA-256" }
    ],
    github: SITE_CONFIG.genedxplorerGithubUrl,
    liveDemo: SITE_CONFIG.genedxplorerLiveUrl,
    status: "Live & Deployed",
    badge: "Genomics Research Platform"
  }
];

export const RESEARCH_PUBLICATIONS = [
  {
    id: "green-cybersecurity-springer-2026",
    badge: "PEER-REVIEWED // SPRINGER 2026",
    journal: "Discover Computing, Springer",
    volumeInfo: "Volume 29, Article 556 (2026)",
    doi: "10.1007/s10791-026-10431-3",
    doiUrl: "https://doi.org/10.1007/s10791-026-10431-3",
    title: "Green Cybersecurity Framework for Sustainable and Energy Efficient Digital Defense in Industry 5 and Beyond",
    hook: "Can cybersecurity get stronger and more sustainable? We built a framework that says yes.",
    abstract: "A Green Cybersecurity framework unifying digital defense, energy efficiency, resource optimization, and environmental sustainability for Industry 5.0 and beyond. Simulated and validated using DeterLab with the NSL-KDD and Simatic Scan datasets.",
    metrics: [
      { label: "Energy Reduction", value: 37.6, suffix: "%", desc: "Lower power consumption in simulated threat defense" },
      { label: "Resource Efficiency", value: 45.0, suffix: "%", desc: "Improvement in hardware resource allocation" },
      { label: "Detection Accuracy", value: 95.3, suffix: "%", desc: "Validated on NSL-KDD & Simatic Scan datasets" }
    ],
    authors: [
      { name: "Karan Garg", role: "Primary Author", url: null, isUser: true },
      { name: "Uday Veer Singh", role: "Co-Author", url: "https://www.linkedin.com/in/uday-veer-singh-409694367/", isUser: false },
      { name: "Lakshya Chaudhary", role: "Co-Author", url: "https://www.linkedin.com/in/lakshya-chaudhary-079805215/", isUser: false },
      { name: "Dr. Shinnu Jangra", role: "Mentor & Corresponding Author", url: "https://www.linkedin.com/in/dr-shinnu-jangra-998084114/", isUser: false }
    ],
    affiliation: "Interdisciplinary research spanning the Department of Biotechnology and Chemical Engineering and the Department of Artificial Intelligence & Machine Learning, Manipal University Jaipur."
  }
];


export const HOW_I_BUILD_PIPELINE = [
  {
    step: "01",
    phase: "IDEA",
    title: "Problem Scoping & AI Feasibility",
    desc: "Deconstruct the core challenge, establish success metrics, and determine whether heuristic, algorithmic, or Generative AI approaches maximize impact."
  },
  {
    step: "02",
    phase: "RESEARCH",
    title: "Literature Review & Architecture Design",
    desc: "Examine state-of-the-art papers, evaluate foundation models (Groq, Hugging Face, Gemini), and draft end-to-end system topology."
  },
  {
    step: "03",
    phase: "DATA",
    title: "Data Engineering & Preprocessing",
    desc: "Extract, clean, and structure raw data with Pandas and NumPy. Implement dense vector chunking and tokenization for semantic retrieval."
  },
  {
    step: "04",
    phase: "MODEL",
    title: "Model Selection, RAG & Fine-Tuning",
    desc: "Integrate LLMs, implement vector databases for RAG, tune prompts, and train custom neural networks (PyTorch/TensorFlow/YOLOv8)."
  },
  {
    step: "05",
    phase: "API",
    title: "High-Performance Backend & REST APIs",
    desc: "Construct async REST APIs using FastAPI/Node.js, implement JWT security, session management, and robust database models."
  },
  {
    step: "06",
    phase: "INTERFACE",
    title: "Interactive, Human-Centered UX",
    desc: "Build responsive, accessible React interfaces with micro-interactions, streaming response handlers, and real-time state synchronization."
  },
  {
    step: "07",
    phase: "DEPLOYMENT",
    title: "Cloud Infrastructure & Optimization",
    desc: "Containerize via Docker, configure CI/CD, deploy to Vercel and Render with optimized latency, caching, and observability."
  }
];

export const TECH_CONSTELLATION = [
  { name: "AI Engineering", category: "core", isCenter: true, desc: "Building intelligent systems with LLMs, Machine Learning, and neural networks." },
  { name: "Python", category: "language", desc: "Core language for AI, data science, script automation, and FastAPI backend services." },
  { name: "React.js", category: "frontend", desc: "Building high-performance, responsive, component-driven user interfaces." },
  { name: "FastAPI", category: "backend", desc: "Modern, asynchronous high-throughput REST APIs for AI backends." },
  { name: "LLMs", category: "ai", desc: "Large Language Model orchestration, prompt engineering, and conversational agents." },
  { name: "Machine Learning", category: "ai", desc: "Supervised and unsupervised predictive modeling using Scikit-learn." },
  { name: "Deep Learning", category: "ai", desc: "Multi-layer neural network architectures, backpropagation, and representation learning." },
  { name: "NLP", category: "ai", desc: "Natural Language Processing, text tokenization, embeddings, and transformers." },
  { name: "PyTorch", category: "framework", desc: "Deep learning framework for building and training custom neural models." },
  { name: "TensorFlow", category: "framework", desc: "End-to-end open source platform for machine learning pipelines." },
  { name: "OpenCV", category: "vision", desc: "Computer vision library for real-time video and image processing." },
  { name: "YOLOv8", category: "vision", desc: "Real-time state-of-the-art object detection and image segmentation." },
  { name: "MongoDB", category: "database", desc: "NoSQL document database for flexible session and conversational data." },
  { name: "Docker", category: "devops", desc: "Containerization for reproducible microservices and cloud deployments." },
  { name: "Git", category: "tools", desc: "Version control and collaborative software engineering workflows." },
  { name: "SQL", category: "database", desc: "Relational database querying, normalization, and relational schema management." },
  { name: "RAG", category: "ai", desc: "Retrieval-Augmented Generation linking vector search with generative reasoning." },
  { name: "Transformers", category: "ai", desc: "Attention-based deep learning architectures powering modern language models." },
  { name: "Biopython", category: "bioinformatics", desc: "Computational molecular biology, sequence parsing, and genomic analysis." },
  { name: "NCBI & ClinVar", category: "bioinformatics", desc: "Disease-gene exploration, genetic variation data, and clinical evidence retrieval." },
  { name: "Groq API", category: "ai", desc: "Ultra-fast LPU inference engine for hosting and serving large language models." },
  { name: "Google Cloud", category: "cloud", desc: "Cloud computing and hosting infrastructure for production deployments." }
];

export const SKILL_CATEGORIES = [
  {
    title: "AI / Machine Learning",
    badge: "Core Focus",
    skills: ["Machine Learning", "Deep Learning", "Generative AI", "PyTorch", "TensorFlow", "Keras", "Scikit-learn", "CNNs", "Model Training & Evaluation"]
  },
  {
    title: "NLP & LLM Systems",
    badge: "Intelligent Systems",
    skills: ["Natural Language Processing (NLP)", "Large Language Models (LLMs)", "Transformers", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "Semantic Search", "Vector Databases", "Embeddings", "Groq API", "Hugging Face", "Gemini", "ChatGPT"]
  },
  {
    title: "Full-Stack Development",
    badge: "Engineering",
    skills: ["Python", "React.js", "Vite", "JavaScript", "FastAPI", "REST APIs", "API Integration", "Java", "C", "SQL", "HTML5", "CSS3"]
  },
  {
    title: "Computer Vision",
    badge: "Perception",
    skills: ["OpenCV", "YOLOv8", "CNNs", "Object Detection", "Image Classification", "Image Processing"]
  },
  {
    title: "Data Science & Databases",
    badge: "Data Layer",
    skills: ["Pandas", "NumPy", "Matplotlib", "MongoDB", "MongoDB Atlas", "MySQL"]
  },
  {
    title: "Software Engineering & Cloud",
    badge: "Infrastructure",
    skills: ["Git", "GitHub", "VS Code", "Docker (Basics)", "Vercel", "Render", "Google Cloud", "Netlify", "Authentication (JWT)", "CRUD", "MVC", "Postman", "Figma"]
  },
  {
    title: "Bioinformatics",
    badge: "Interdisciplinary",
    skills: ["Biopython", "NCBI", "ClinVar", "NCBI MedGen", "BLAST", "FASTA", "GenBank", "UniProt", "PDB", "Molecular Docking", "NGS"]
  },
  {
    title: "Design & Productivity",
    badge: "Product Tools",
    skills: ["Excel", "Google Sheets", "PowerPoint", "Blender", "AutoCAD"]
  }
];

export const EXPERIENCES = [
  {
    id: "igt",
    role: "IT Trainee",
    company: "IGT Solutions (ATAIN)",
    period: "June 2026 – July 2026",
    badge: "Enterprise AI",
    type: "Industry Internship",
    summary: "Developed an AI-powered chatbot for enterprise use cases.",
    deliverables: [
      "Developed an AI-powered chatbot for enterprise use cases, implementing conversational flows to support user interactions.",
      "Implemented session management to maintain conversation continuity and integrated backend APIs with chatbot workflows.",
      "Refined chatbot usability through UI/UX improvements and interaction-flow updates."
    ],
    stack: ["AI Chatbot", "FastAPI", "Session Management", "API Integration", "UI/UX Optimization"]
  },
  {
    id: "cognifyz",
    role: "Full-Stack Development Intern",
    company: "Cognifyz Technologies",
    period: "April 2026 – May 2026",
    badge: "Full Stack",
    type: "Industry Internship",
    summary: "Developed a Student Feedback System using the MERN stack.",
    deliverables: [
      "Developed a Student Feedback System using the MERN stack to streamline feedback management workflows.",
      "Implemented REST APIs and CRUD operations to support core application functionality.",
      "Built a responsive React.js interface for user interaction across common screen sizes."
    ],
    stack: ["React.js", "Node.js", "Express", "MongoDB", "REST APIs", "CRUD Operations"]
  },
  {
    id: "devforge",
    role: "Executive, Corporate Relations",
    company: "DevForge Club, Manipal University Jaipur",
    period: "August 2024 – April 2026",
    badge: "Leadership",
    type: "Technical Club Leadership",
    summary: "Executive, Corporate Relations; previously Social Media Joint Head.",
    deliverables: [
      "Coordinated corporate outreach, workshops, networking activities, and social media promotions to support club events, stakeholder communication, and student engagement.",
      "Previously served as Social Media Joint Head before being promoted to Executive of Corporate Relations.",
      "Organized student developer hackathons and tech outreach programs across university chapters."
    ],
    stack: ["Leadership", "Corporate Relations", "Workshops", "Tech Outreach", "Team Collaboration"]
  }
];

export const TIMELINE_JOURNEY = [
  { year: "2023", milestone: "Started B.Tech", detail: "Computer Science & Bioscience at Manipal University Jaipur." },
  { year: "2024", milestone: "DevForge Leadership", detail: "Appointed Social Media Joint Head, advancing student tech initiatives." },
  { year: "2026", milestone: "Published Springer Research", detail: "Co-authored peer-reviewed Green Cybersecurity paper in Springer Discover Computing." },
  { year: "2026", milestone: "AI & Bioinformatics Systems", detail: "Engineered SARVA AI assistant, GeneDxplorer platform, and IGT enterprise chatbot." },
  { year: "2027", milestone: "Graduation (Expected)", detail: "Completing B.Tech with focus on intelligent software & AI systems." }
];


export const CERTIFICATIONS = [
  {
    id: "google-ai",
    title: "Google AI Professional Certificate",
    issuer: "Google & Coursera",
    category: "AI / Machine Learning",
    description: "Foundations of AI, deep neural models, transformer architectures, and applied machine learning pipelines.",
    skills: ["Machine Learning", "Generative AI", "TensorFlow", "Deep Learning Foundations"]
  },
  {
    id: "ibm-pytorch",
    title: "Deep Learning with PyTorch",
    issuer: "IBM & Coursera",
    category: "Deep Learning",
    description: "Neural network implementation, backpropagation algorithms, CNNs, and GPU model optimization.",
    skills: ["PyTorch", "Neural Networks", "CNNs", "Loss Optimization"]
  },
  {
    id: "ibm-keras",
    title: "Introduction to Deep Learning & Neural Networks with Keras",
    issuer: "IBM",
    category: "Deep Learning",
    description: "Multi-layer perceptrons, activation topologies, model validation, and supervised learning workflows.",
    skills: ["Keras", "Deep Learning Architectures", "Model Training"]
  },
  {
    id: "msft-ai",
    title: "Foundations of AI and Machine Learning",
    issuer: "Microsoft",
    category: "AI / Machine Learning",
    description: "Core AI concepts, machine learning algorithms, model evaluation, and Azure AI architecture.",
    skills: ["AI Fundamentals", "Predictive ML Modeling", "Data Processing"]
  },
  {
    id: "google-cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    category: "Security",
    description: "Security fundamentals, threat landscape analysis, access control, and defense-in-depth principles.",
    skills: ["Security Architecture", "Risk Mitigation", "Threat Analysis"]
  },
  {
    id: "ibm-pentest",
    title: "Penetration Testing, Threat Hunting, and Cryptography",
    issuer: "IBM",
    category: "Security",
    description: "Cryptographic protocols, penetration testing methodologies, vulnerability identification, and mitigation.",
    skills: ["Threat Hunting", "Cryptography Algorithms", "Vulnerability Scanning"]
  },
  {
    id: "deloitte-swe",
    title: "Software Engineering Job Simulation",
    issuer: "Deloitte Forage",
    category: "Software Engineering",
    description: "Enterprise software development lifecycle, architectural design, debugging, and code refactoring.",
    skills: ["System Architecture", "Code Refactoring", "Software Engineering"]
  },
  {
    id: "codechef-react",
    title: "Learn React JS for Front-end Development",
    issuer: "CodeChef",
    category: "Frontend Development",
    description: "Component hierarchies, hooks, state synchronization, client-side rendering, and responsive web design.",
    skills: ["React Components", "State Management", "Hooks", "Responsive UI"]
  }
];

export const EDUCATION_HISTORY = [
  {
    degree: "B.Tech in Computer Science and Bioscience",
    institution: "Manipal University Jaipur",
    period: "2023 – 2027",
    score: "CGPA: 7.75 / 10.0",
    highlights: [
      "Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks",
      "Machine Learning, Deep Learning, Generative AI, Natural Language Processing",
      "Bioinformatics: Computational Biology, Molecular Modeling, Biological Sequence Analysis"
    ]
  },
  {
    degree: "Class XII (PCM)",
    institution: "The Vivekanand School, Delhi",
    period: "2022 – 2023",
    score: "Percentage: 67.2%",
    highlights: ["Physics, Chemistry, Mathematics & Computer Science core foundations"]
  },
  {
    degree: "Class X (CBSE)",
    institution: "Silver Line Prestige School, Ghaziabad",
    period: "2020 – 2021",
    score: "Percentage: 93%",
    highlights: ["Academic distinction in Science and Mathematics"]
  }
];

export const ACHIEVEMENTS = [
  {
    title: "AI-Powered Systems Engineering",
    desc: "Engineered and deployed end-to-end intelligent applications integrating LLMs, Computer Vision (YOLOv8/OpenCV), and full-stack REST architectures.",
    tag: "AI / ML"
  },
  {
    title: "Industry Internships in AI & Web",
    desc: "Completed technical internships at IGT Solutions (AI Chatbot Trainee) and Cognifyz Technologies (Full Stack Development).",
    tag: "Industry Experience"
  },
  {
    title: "DevForge Club Leadership",
    desc: "Promoted to Executive of Corporate Relations; led digital initiatives, workshops, and student developer community outreach.",
    tag: "Leadership"
  },
  {
    title: "Hackathons & Tech Challenges",
    desc: "Active participant in Smart India Hackathon (SIH), EY Tech Challenge, Tata Elxsi Teleport Season 3, and Adobe University Hackathon.",
    tag: "Competitions"
  },
  {
    title: "Open Source Contributions",
    desc: "Active contributor to developer tooling, open-source AI utilities, and collaborative codebases on GitHub.",
    tag: "Open Source"
  }
];
