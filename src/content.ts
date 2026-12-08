export interface Experience {
  role: string;
  organisation: string;
  period: string;
  detail: string;
  current?: boolean;
}

export interface Project {
  title: string;
  prompt: string;
}

export interface Technology {
  name: string;
  logo: string;
}

export const technologies: Technology[] = [
  { name: "LangChain", logo: "/logos/langchain.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "Java", logo: "/logos/java.svg" },
  { name: "C", logo: "/logos/c.svg" },
  { name: "C++", logo: "/logos/cpp.svg" },
];

export const experiences: Experience[] = [
  {
    role: "Placement year",
    organisation: "AI/Full-stack Enginner",
    period: "2026 - present",
    detail: "Built out multiple agents within tax web apps, to solve previously unseen problems.",
    current: true,
  },
  {
    role: "Summer internship",
    organisation: "Full-stack Engineer",
    period: "2026",
    detail: "Worked in large full stack engineering teams, to build out tax aligned web appps, to streamline UK tax processes.",
  },
  {
    role: "Summer internship",
    organisation: "Marketing Automation Engineer",
    period: "2025",
    detail: "Built out several SFMC automations, to modernise client angagementand improve efficiency.",
  },
];

export const projects: Project[] = [
  {
    title: "C-file management tool",
    prompt: "Built out a robust file management tool in C, with a focus on performance and memory efficiency, with a full command line interface.",
  },
  {
    title: "Ring doorbell clone",
    prompt: "Built out a computer vision ring doorbell clone, using a raspberry Pi, camera module, and a web interface to view/notify changes to the live feed.",
  },
];
