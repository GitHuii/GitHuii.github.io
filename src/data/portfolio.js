import {
  Award,
  Binary,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Mail,
  Network,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-vue-next";

export const profile = {
  name: "Nguyễn Viết Huy",
  role: "AI Engineer / Backend .NET Developer",
  headline: "Building AI-powered systems and scalable backend solutions.",
  bio: "Software engineering graduate specializing in Backend .NET and AI/NLP. Experienced in ASP.NET Core, RESTful APIs, semantic similarity systems, and transformer-based NLP models.",
  email: "nvhuyzxc@gmail.com",
  github: "https://github.com/GitHuii",
  portfolio: "https://huii.id.vn/",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "AI/NLP", href: "#ai-showcase" },
  { label: "Contact", href: "#contact" },
];

export const metrics = [
  { value: "2026", label: "Backend .NET Intern" },
  { value: "3", label: "Featured Engineering Projects" },
  { value: "2", label: "Awards & Certifications" },
];

export const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["C#", "Python", "Java", "C++"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["ASP.NET Core", "RESTful APIs", "Entity Framework", "JWT Authentication"],
  },
  {
    title: "AI/NLP",
    icon: Brain,
    items: ["PhoBERT", "mBERT", "XLM-RoBERTa", "Semantic Similarity", "NLP", "CUDA Optimization"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["SQL Server", "MySQL"],
  },
];

export const experience = [
  {
    company: "TCSOFT",
    role: "Backend .NET Intern",
    year: "2026",
    icon: BriefcaseBusiness,
    points: [
      "Contributed to backend features with ASP.NET and relational database workflows.",
      "Practiced API design, service layering, and production-oriented engineering habits.",
    ],
  },
];

export const projects = [
  {
    title: "Vietnamese Technical Semantic Similarity System",
    type: "AI/NLP Project",
    description:
      "Transformer-based Vietnamese technical context similarity system using multilingual models, CUDA acceleration, and a lightweight desktop UI.",
    tags: ["PhoBERT", "mBERT", "XLM-RoBERTa", "Semantic Similarity", "CUDA", "Tkinter"],
    href: "https://github.com/GitHuii/VTC-Vietnamese-Technical-Context",
    icon: Brain,
    featured: true,
  },
  {
    title: "Online Course Management System",
    type: "Fullstack Web App",
    description:
      "ASP.NET MVC course platform with SQL Server persistence, Entity Framework data access, and structured management workflows.",
    tags: ["ASP.NET MVC", "SQL Server", "Entity Framework"],
    href: "https://github.com/GitHuii/HTNL.Edu",
    icon: GraduationCap,
  },
  {
    title: "Digital Library Management System",
    type: "Backend API",
    description:
      "ASP.NET Core Web API for digital library operations with JWT-based authentication and SQL Server-backed data management.",
    tags: ["ASP.NET Core Web API", "JWT Authentication", "SQL Server"],
    href: "https://github.com/HTChieens/DigitalLibrary",
    icon: BookOpen,
  },
];

export const showcase = [
  {
    title: "Transformer Evaluation",
    text: "Compared PhoBERT, mBERT, and XLM-RoBERTa for Vietnamese technical semantic understanding.",
    icon: Layers3,
  },
  {
    title: "Similarity Pipeline",
    text: "Built model inference flows for sentence-pair scoring, ranking, and context matching.",
    icon: Network,
  },
  {
    title: "GPU Optimization",
    text: "Applied CUDA-aware execution practices to improve local experimentation throughput.",
    icon: Binary,
  },
  {
    title: "Reliable API Thinking",
    text: "Connects ML output with backend architecture that is secure, maintainable, and easy to integrate.",
    icon: ShieldCheck,
  },
];

export const achievements = [
  {
    title: "Third Prize UNETI Olympic Informatics 2025",
    icon: Trophy,
  },
  {
    title: "Draytek International Networking Certificate",
    icon: Award,
  },
];

export const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/GitHuii",
    href: profile.github,
    icon: Rocket,
  },
  {
    label: "Portfolio",
    value: "huii.id.vn",
    href: profile.portfolio,
    icon: Sparkles,
  },
];
