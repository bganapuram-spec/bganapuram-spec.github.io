// ============================================================================
//  Single source of truth for all portfolio content.
//  Edit here to update the site — sections read from these exports.
// ============================================================================

export const profile = {
  name: "Bhoomika Ganapuram",
  role: "Software Engineer · M.S. Computer Science, Santa Clara University",
  motto: "Build the backend. Train the model. Ship it to real people.",
  builds: [
    "backend services that scale.",
    "LLM agents and RAG pipelines.",
    "weather apps for farmers in Nicaragua.",
    "navigation tools for the visually impaired.",
    "a horror game in one hour.",
  ],
  facts: [
    { value: "3.92", label: "GPA, M.S. Computer Science" },
    { value: "10", label: "projects in the galaxy below" },
    { value: "2×", label: "hackathon 1st place" },
    { value: "Jun 2027", label: "graduating, open to SWE roles" },
  ],
  tagline:
    "I build scalable backend services, full-stack products, and applied AI systems: REST APIs and Kubernetes microservices on AWS, plus LLM agents and RAG pipelines that reach real users.",
  location: "Santa Clara, CA",
  email: "bhoomikaganapuram@gmail.com",
  resumeUrl: "/Ganapuram_Bhoomika_Resume.pdf",
  socials: {
    github: "https://github.com/bganapuram-spec",
    linkedin: "https://linkedin.com/in/bhoomika-ganapuram",
  },
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "contact", title: "Contact" },
];

export const about = {
  blurb:
    "I'm a software engineer and M.S. Computer Science candidate at Santa Clara University, graduating June 2027. I code in Python, Java, and TypeScript, and I've shipped REST APIs and Kubernetes microservices on AWS with Docker and CI/CD pipelines. On the AI side I've built agent workflows with LangGraph and ReAct, RAG pipelines, and the Python services that put them in front of users.",
  highlights: [
    { title: "Backend & APIs", desc: "Node.js, Express, FastAPI, Flask, REST, WebSockets" },
    { title: "AI & Agents", desc: "LangGraph, ReAct agents, RAG, PyTorch, computer vision" },
    { title: "Frontend & Mobile", desc: "React, React Native (Expo), TypeScript, Tailwind CSS" },
    { title: "Cloud & DevOps", desc: "AWS, Docker, Kubernetes, CI/CD" },
  ],
};

export const education = [
  {
    school: "Santa Clara University",
    location: "Santa Clara, California",
    degree: "M.S. Computer Science & Engineering",
    date: "June 2027  ·  GPA 3.92 / 4.0",
    points: [
      "Coursework: Data Structures, Design & Analysis of Algorithms, Object-Oriented Programming, Operating Systems, Web Development, Machine Learning.",
    ],
  },
  {
    school: "Osmania University",
    location: "Hyderabad, India",
    degree: "B.E. Computer Science",
    date: "Aug 2025  ·  GPA 3.5 / 4.0",
    points: [],
  },
];

// Titles and dates match LinkedIn.
export const experiences = [
  {
    title: "Software Developer",
    company: "Human-Computer Interaction Lab, Santa Clara University",
    date: "Jun 2026 – Present",
    points: [
      "Developing a wellbeing app for people with ADHD as part of an HCI research project, building features that support focus, daily routines and emotional self-regulation.",
      "Working with researchers to turn user-study findings into accessible, low-friction interfaces.",
    ],
  },
  {
    title: "Student Assistant, Investment Office",
    company: "Santa Clara University",
    date: "Jun 2026 – Present",
    points: [
      "Built 13F Top Ideas, an LLM research assistant that turns hedge fund 13F filings from SEC EDGAR into plain-English answers and PDF reports, including quarter-over-quarter position changes, portfolio weight, and liquidity. It uses a self-hosted open-weights model (Qwen3 via Ollama) grounded in the filing data, plus an MCP server exposing 7 data tools.",
      "Handle operations workflows including invoicing and supplier requests in Workday.",
    ],
  },
  {
    title: "Research Assistant, Spatial Data Mining",
    company: "Santa Clara University",
    date: "May 2026 – Nov 2026",
    points: [
      "Built a global geospatial visualization of mining sites in Google Earth Engine, including data cleaning, cartographic styling, and automated Python-based figure post-processing.",
      "Developed a large-scale spatial data pipeline to intersect hundreds of thousands of land-treatment polygons with administrative boundaries using GeoPandas and Google Earth Engine.",
      "Engineered geometry-repair and verification steps to ensure no records were lost at scale, producing a fully reproducible, validated deliverable.",
    ],
  },
  {
    title: "Research Assistant",
    company: "SCU Frugal Innovation Hub",
    date: "Jan 2026 – Oct 2026",
    points: [
      "Built NicaAgua, a cross-platform React Native/Expo app delivering localized rainfall and climate forecasts to rural farming communities in Nicaragua, backed by a Python FastAPI + Firebase Firestore engine.",
      "Designed and shipped an interactive map-based location picker (Leaflet.js + OpenStreetMap in a React Native WebView) with live GPS marker over a custom native-to-WebView bridge, enabling village-level forecasts where street addresses do not exist.",
      "Integrated expo-location with high-accuracy GPS, timeout, and last-known fallback; added debounced geocoded search with OpenStreetMap reverse-geocoding and predictive forecast pre-fetching to cut load time.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "EPAM Systems",
    date: "Jan 2025 – May 2025",
    points: [
      "Built a gym management web app for multi-location gym operations: workout tracking, attendance, coach performance and custom-branded reporting.",
      "Built the responsive frontend in React, TypeScript and Tailwind CSS, improving page load speed by about 30%.",
      "Designed Node.js/Express REST APIs on MongoDB, cutting request latency by about 40%.",
      "Set up CI/CD pipelines on AWS to automate deployments.",
      "Containerized services and deployed them on Kubernetes with auto-scaling.",
    ],
  },
];

export const projects = [
  {
    name: "SkinGPT",
    subtitle: "AI-Powered Dermatology Assistant",
    description:
      "A full-stack agentic diagnostic assistant. A custom YOLOv5 model trained on 50,000+ labeled images classifies skin conditions (over 70% accuracy), and a ReAct agent loop over LLaMA 3.1 looks up comparable cases through a RAG pipeline (ResNet18 embeddings in ChromaDB) before writing a structured report.",
    tags: ["Python", "Flask", "PyTorch", "YOLOv5", "ChromaDB", "Ollama", "React", "AWS S3"],
    source: "https://github.com/bganapuram-spec/skingpt",
  },
  {
    name: "ProctorAI",
    subtitle: "Agentic Exam Proctoring System",
    description:
      "A FastAPI backend that verifies student identity through a LangGraph pipeline (capture, liveness/anti-spoofing, ArcFace face match, decision) and approves, rejects, or escalates to a human. Webcam frames stream over WebSockets to track gaze and head pose, raising tiered L1–L3 alerts only for sustained violations.",
    tags: ["Python", "FastAPI", "WebSockets", "LangGraph", "DeepFace", "MediaPipe", "OpenCV", "JWT"],
    source: "https://github.com/bganapuram-spec/Exam_proctoring",
  },
  {
    name: "GuideEye",
    subtitle: "AI-Powered Navigation for the Visually Impaired",
    description:
      "Detects obstacles in a live camera feed and gives voice-guided assistance, pairing AWS Rekognition and SageMaker with the Google Maps API at 92% accuracy. A RAG pipeline on AWS Bedrock adds contextual guidance, served from Lambda and EC2 behind CloudFront.",
    tags: ["AWS Bedrock", "SageMaker", "Rekognition", "Lambda", "Python", "React", "RAG"],
    source: "https://github.com/bganapuram-spec/GuideEye",
  },
  {
    name: "EventTracker",
    subtitle: "Smart Event Management App",
    description:
      "A cross-platform mobile app for end-to-end event management. QR-based invitations and real-time attendance tracking cut check-in time by 60%, and location-aware notifications reach only on-site attendees, boosting feedback collection by 40%.",
    tags: ["React Native (Expo)", "JavaScript", "CSS"],
    source: "https://github.com/bganapuram-spec/EventTracker",
  },
  {
    name: "EntryWay",
    subtitle: "A Ticketless Entry System",
    description:
      "A full-stack MERN application replacing paper ticketing at historical monuments with QR-based entry. It securely processed 10,000+ entries and reduced visitor wait times by 50% via a single signed scan-and-verify API call.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    source: "https://github.com/bganapuram-spec/entryway",
  },
  {
    name: "13F Top Ideas",
    subtitle: "LLM Research Assistant for Hedge Fund Filings",
    description:
      "Turns hedge fund 13F filings from SEC EDGAR into plain-English answers and PDF reports, with quarter-over-quarter position changes, portfolio weight, and sector breakdowns. A self-hosted open-weights model (Qwen3 via Ollama) is grounded in the filing data, and an MCP server exposes 7 data tools to any MCP-compatible AI client.",
    tags: ["Python", "Streamlit", "Ollama", "MCP", "SEC EDGAR", "matplotlib"],
    source: "https://github.com/bganapuram-spec/13f-ideas",
  },
  {
    name: "Snap & Sell",
    subtitle: "AI Sales Agent for Resale Shops",
    description:
      "One photo becomes a selling agent: it identifies the item, prices it from real comparable sales, and haggles with every buyer. The LLM decides how to talk while code decides what price is allowed, so the agent never sees the owner's floor and cannot sell below it. Built at AI Commerce Gallery.",
    tags: ["TypeScript", "Node.js", "Managed Agents", "Redis"],
    source: "https://github.com/bganapuram-spec/snap-and-sell",
  },
  {
    name: "Saathi",
    subtitle: "Navigation Companion for the Visually Impaired",
    description:
      "An accessibility-first navigation app built at Hack for Humanity. It combines real-time obstacle detection (YOLOv8 with an in-browser COCO-SSD fallback), spoken proximity alerts, safe-mode walking routes, and a voice assistant that extracts the destination from natural speech. A React web app and a React Native app share one backend.",
    tags: ["React", "React Native (Expo)", "Node.js", "Express", "YOLOv8", "TensorFlow.js", "Gemini"],
    source: "https://github.com/bganapuram-spec/HfH-Commandnotfound",
  },
  {
    name: "Linguistic Precision Check",
    subtitle: "Building Blocks of a Writing Assistant",
    description:
      "NLP experiments behind a Grammarly-style writing assistant: a probabilistic spell checker, a Bi-LSTM next-word prediction model trained on Medium article titles, and NLTK utilities for POS tagging and stemming.",
    tags: ["Python", "TensorFlow", "NLTK", "pandas"],
    source: "https://github.com/bganapuram-spec/linguisticprecisioncheck",
  },
  {
    name: "Ecomm",
    subtitle: "E-commerce REST API",
    description:
      "A Node.js/Express backend for an e-commerce store that handles users, products and orders, with data stored in MongoDB through Mongoose.",
    tags: ["Node.js", "Express", "MongoDB", "Mongoose"],
    source: "https://github.com/bganapuram-spec/Ecomm",
  },
];

export const skills = {
  Languages: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS"],
  "Backend & APIs": ["Node.js", "Express", "FastAPI", "Flask", "REST API design", "WebSockets", "MongoDB", "MySQL", "PostgreSQL", "Firebase Firestore"],
  "LLMs & Agents": ["LLaMA 3.1", "Ollama", "LangGraph", "ReAct agents", "RAG", "Prompt engineering", "ChromaDB", "AWS Bedrock"],
  "Machine Learning & CV": ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face Transformers", "YOLOv5", "ResNet", "DeepFace", "MediaPipe", "OpenCV"],
  Frontend: ["React", "React Native (Expo)", "Tailwind CSS", "Leaflet.js", "Chrome Extensions"],
  "Cloud & DevOps": ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Jenkins"],
  Practices: ["Data Structures", "Algorithms", "System Design", "Microservices", "Jest", "Git", "Linux", "Agile/Scrum"],
};

export const accomplishments = [
  "NPTEL Discipline Star: India's top national academic honor in Machine Learning (top 1% nationwide).",
  "1st place, No Slop Hackathon (Ward 13, a full horror game built in 1 hr) and Weekend Jam Hackathon (MedMom, an AI paediatrics triage assistant).",
  "Won multiple college-level hackathons and coding competitions, solving complex algorithmic problems in Java and Python.",
];
