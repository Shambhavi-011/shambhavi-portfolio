// Set `live` to null when a project has no live demo.
export const projects = [
  {
    id: "01",
    title: "ServiceDesk Pro",
    category: "Java Full Stack",
    groups: ["Java", "Full Stack"],
    description:
      "An IT service management platform for organizing employee support requests and managing ticket resolution.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "React",
      "MySQL",
      "Docker",
    ],
    features: [
      "JWT authentication and role-based access control with Spring Security",
      "Ticket assignment, status workflows, comment threads, search and filtering",
      "Layered architecture with JPA/Hibernate, DTOs, input validation and global exception handling",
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
    technologies: ["Python", "FastAPI", "React", "Pandas", "SQLite", "Groq AI"],
    features: [
      "LLM pipeline that converts natural-language questions into validated, read-only SQL",
      "9+ REST API endpoints for dataset upload, schema processing, analytics and querying",
      "Dynamic processing for varying CSV schemas, validated on data including a 984-row, 10-column hospital dataset",
      "Interactive React dashboard built with Recharts, with Swagger/OpenAPI documentation",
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
      "Secure authentication, protected routes and a responsive React frontend",
      "RESTful APIs to create, update and organize tasks",
      "PostgreSQL database for users, tasks, projects and labels",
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
