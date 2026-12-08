export const portfolioData = {
  personal: {
    name: "KOOSA BHANU PRASAD",
    shortName: "Bhanu Prasad",
    brandTag: "<KBP />",
    role: "Python Full Stack Developer",
    typingRoles: [
      "Python Full Stack Developer",
      "Python Developer",
      "Backend Developer",
      "Software Developer",
    ],
    location: "Hyderabad, Telangana",
    email: "kusabhanuprasad@gmail.com",
    linkedin: "https://www.linkedin.com/in/bhanu-prasad-8584b5259",
    // Configure your GitHub username & URL here once ready
    github: {
      username: "Kbhanu587",
      profileUrl: "https://github.com/Kbhanu587", // e.g., "https://github.com/bhanuprasad-dev"
      enableLiveApiFetch: false, // Set to true after adding your username above
    },
    // Place your PDF inside public/ with this exact filename
    resumePath: `${process.env.PUBLIC_URL}/Koosa_Bhanu_Prasad_Resume.pdf`,
    resumeFileName: "Koosa_Bhanu_Prasad_Resume.pdf",
    heroIntro:
      "Computer Science graduate focused on building reliable, maintainable full-stack web applications using Python, Django, Flask, React.js, and relational databases.",
  },

  about: {
    summary: [
      "I am a Computer Science and Engineering graduate with a strong foundation in software development, Object-Oriented Programming (OOP), Data Structures and Algorithms, and core software engineering principles.",
      "Across my academic and project work, I have built end-to-end applications using Python, Django, Flask, JavaScript, React.js, MySQL, and Oracle SQL—integrating REST APIs, database workflows, and AI/ML models.",
      "I bring hands-on experience in debugging, functionality validation, software integration, and SDLC/Agile practices, with a focus on writing clean, dependable, and maintainable code.",
    ],
    highlights: [
      {
        title: "Backend & API Engineering",
        description:
          "Designing structured server-side logic, authentication flows, CRUD operations, and RESTful integrations with Python, Django, and Flask.",
      },
      {
        title: "Database & Data Handling",
        description:
          "Modeling relational schemas and managing transactional data using MySQL and Oracle SQL alongside dataset preprocessing.",
      },
      {
        title: "Problem-Solving & Quality",
        description:
          "Applying OOP, Data Structures & Algorithms, systematic debugging, and functional testing across the Software Development Life Cycle.",
      },
    ],
  },

  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "JavaScript"],
    },
    {
      category: "Frontend Development",
      items: ["HTML5", "CSS3", "JavaScript", "React.js"],
    },
    {
      category: "Backend Development",
      items: ["Django", "Flask", "REST API Fundamentals", "CRUD Operations"],
    },
    {
      category: "Databases",
      items: ["MySQL", "Oracle SQL"],
    },
    {
      category: "Cloud Technologies",
      items: ["AWS", "Cloud Computing Fundamentals"],
    },
    {
      category: "Version Control & Tools",
      items: ["Git", "GitHub", "Visual Studio Code"],
    },
    {
      category: "AI & Machine Learning",
      items: ["Machine Learning", "Generative AI", "Google Gemini API"],
    },
    {
      category: "Software Engineering",
      items: [
        "SDLC",
        "Agile Methodology",
        "Functional Testing",
        "Debugging",
        "Software Integration",
        "Software Maintenance Fundamentals",
      ],
    },
  ],

  projects: [
    {
      id: "careerforge-ai",
      title: "CareerForge AI",
      subtitle: "AI-Powered Interview Preparation Application",
      period: "07/2026 – 10/2026",
      accentType: "ai",
      technologies: ["Python", "Flask", "MySQL", "Google Gemini API"],
      shortDescription:
        "A Flask-based full-stack web application engineered for automated resume evaluation, structured feedback generation, and interactive mock interview preparation.",
      features: [
        "Integrated Google Gemini API to evaluate candidate resumes and generate actionable improvement feedback.",
        "Built PDF text extraction pipelines to parse uploaded resumes cleanly for AI analysis.",
        "Implemented user authentication, relational MySQL database operations, and session-based mock interview workflows.",
      ],
      metrics: ["Gemini API Powered", "PDF Resume Parsing", "Auth + MySQL"],
      // Set actual URLs once repositories/deployments are live
      repoUrl: null,
      demoUrl: null,
      statusLabel: "Source Code Coming Soon",
    },
    {
      id: "reusetrack",
      title: "ReUseTrack",
      subtitle: "Smart Reusable Product Delivery & Return Management System",
      period: "10/2026 – 11/2026",
      accentType: "logistics",
      technologies: ["Python", "Django", "PWA", "Database Management"],
      shortDescription:
        "A Django-powered Progressive Web Application built to streamline circular product delivery, asset lifecycle tracking, and multi-party return workflows.",
      features: [
        "Engineered full CRUD operations and structured relational database management for reusable inventory.",
        "Implemented role-based access control separating Admin, Business, and Customer workflows.",
        "Built real-time return-status tracking to monitor delivery dispatch, usage cycles, and return verification.",
      ],
      metrics: ["3 Role Workflows", "PWA Ready", "End-to-End CRUD"],
      repoUrl: null,
      demoUrl: null,
      statusLabel: "Source Code Coming Soon",
    },
    {
      id: "agri-recommendation",
      title: "Agriculture Land Recommendation System",
      subtitle: "Machine Learning Crop & Fertilizer Prediction Platform",
      period: "01/2026 – 06/2026",
      accentType: "ml",
      technologies: [
        "Python",
        "Flask",
        "JavaScript",
        "Database Management",
        "ML Models",
      ],
      shortDescription:
        "A Flask and Machine Learning decision-support application that recommends optimal crops and fertilizers based on soil and environmental parameters.",
      features: [
        "Processed and validated 5,000 agricultural data samples spanning 24 distinct crop categories.",
        "Trained and integrated ML prediction models achieving 95.85% crop prediction accuracy and 92.11% fertilizer prediction accuracy.",
        "Connected Python ML inference endpoints to a responsive JavaScript frontend and database layer.",
      ],
      metrics: [
        "95.85% Crop Accuracy",
        "92.11% Fertilizer Accuracy",
        "5,000 Samples / 24 Crops",
      ],
      repoUrl: null,
      demoUrl: null,
      statusLabel: "Source Code Coming Soon",
    },
  ],

  education: [
    {
      degree: "B.Tech – Computer Science and Engineering",
      institution: "Jayamukhi Institute of Technological Sciences",
      location: "Narsampet",
      period: "August 2022 – June 2026",
      score: "CGPA: 7.29 / 10",
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Vidwan Junior College",
      location: "Hanamkonda",
      period: "June 2020 – April 2022",
      score: "Percentage: 74%",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Zilla Parishad High School",
      location: "Pidicilla",
      period: "June 2019 – March 2020",
      score: "Percentage: 100%",
    },
  ],

  contact: {
    // Get a free access key at https://web3forms.com/ for direct inbox delivery without a backend
    // If left empty, the form will gracefully open the user's email client pre-addressed to your Gmail.
    web3formsAccessKey: "",
  },
};
