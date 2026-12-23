// Set `live` to null when a project has no live demo.
export const projects = [
  {
    id: "01",
    title: "ServiceDesk Pro",
    category: "Java Full Stack",
    groups: ["Java", "Full Stack"],
    description:
      "An IT service management platform for organizing employee support requests and managing ticket resolution.",
    technologies: ["Java", "Spring Boot", "Spring Security", "React", "MySQL"],
    features: [
      "JWT authentication and role-based access",
      "Ticket assignment and status workflows",
      "Comment threads, search and filtering",
    ],
    github: "https://github.com/Shambhavi-011/ServiceDesk-Pro",
    live: "https://servicedesk-pro-n52u.onrender.com/",
  },
  {
    id: "02",
    title: "DataSenseAI",
    category: "AI & Data Analytics",
    groups: ["AI", "Full Stack"],
    description:
      "An analytics application that turns uploaded CSV datasets into useful insights, visualizations and answers to natural-language questions.",
    technologies: ["Python", "FastAPI", "React", "SQLite", "Groq AI"],
    features: [
      "CSV upload with dynamic schema processing",
      "Natural-language questions converted to read-only SQL",
      "Interactive charts and dataset summaries",
    ],
    github: "https://github.com/Shambhavi-011/DatasenseAI",
    live: "https://datasenseai-frontend.onrender.com/",
  },
  {
    id: "03",
    title: "Smart To-Do Task Manager",
    category: "Full Stack Application",
    groups: ["Full Stack"],
    description:
      "A task management application for organizing everyday work through projects, labels and a responsive dashboard.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
    features: [
      "User authentication and protected routes",
      "Create, update and organize tasks",
      "Persistent storage for projects and labels",
    ],
    github: "https://github.com/Shambhavi-011/smart-todo-task-manager",
    live: "https://smart-todo-task-manager-frontend.onrender.com/",
  },
  {
    id: "04",
    title: "AI Medical Chatbot",
    category: "AI Application",
    groups: ["AI"],
    description:
      "A conversational application that uses an AI API to respond to healthcare-related questions through a simple web interface.",
    technologies: ["Python", "Flask", "JavaScript", "HTML/CSS", "AI API"],
    features: [
      "Interactive question-and-answer interface",
      "Natural-language query processing",
      "Flask backend connected to an AI API",
    ],
    github: "https://github.com/Shambhavi-011/medical-chatbot",
    live: null,
  },
];
