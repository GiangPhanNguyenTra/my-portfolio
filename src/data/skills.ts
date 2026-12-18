import type { OrbitTool, SkillGroup } from "@/types/portfolio";

export const orbitTools: OrbitTool[] = [
  { label: "PY", name: "Python / FastAPI" },
  { label: "JV", name: "Java / Spring" },
  { label: "TS", name: "TypeScript" },
  { label: "NX", name: "Next.js" },
  { label: "RN", name: "React Native" },
  { label: "SW", name: "Swift" },
  { label: "PG", name: "PostgreSQL" },
  { label: "MG", name: "MongoDB" },
  { label: "AI", name: "RAG / LangGraph" },
  { label: "DK", name: "Docker / Git" },
];

export const skillsData: SkillGroup[] = [
  {
    id: "languages",
    category: { en: "Languages", vi: "Ngôn ngữ lập trình" },
    items: ["Python", "Java", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    id: "frontend-mobile",
    category: { en: "Frontend & Mobile", vi: "Frontend & Mobile" },
    items: ["Next.js", "ReactJS", "React Native", "Tailwind CSS", "Swift"],
  },
  {
    id: "backend-realtime",
    category: { en: "Backend & Realtime", vi: "Backend & Realtime" },
    items: ["FastAPI", "Spring Boot", "WebSocket", "Redis Caching", "Celery"],
  },
  {
    id: "databases-ai",
    category: { en: "Databases & AI", vi: "Cơ sở dữ liệu & AI" },
    items: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "RAG Pipeline",
      "LangGraph",
      "Vector Search",
    ],
  },
];
