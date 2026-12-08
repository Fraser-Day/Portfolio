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

export const experiences: Experience[] = [
  {
    role: "Placement year",
    organisation: "Add your company and team",
    period: "Current",
    detail: "Add your role and a detail about what you’re working on.",
    current: true,
  },
  {
    role: "Summer internship",
    organisation: "Add your company and team",
    period: "Add year",
    detail: "Add a project, your contribution, and what you learned.",
  },
  {
    role: "Summer internship",
    organisation: "Add your company and team",
    period: "Add year",
    detail: "Add a project, your contribution, and what you learned.",
  },
];

export const projects: Project[] = [
  {
    title: "Add a project",
    prompt: "What problem did it solve? What did you build, and what changed?",
  },
  {
    title: "Add another project",
    prompt: "Share the context, your contribution, and the result.",
  },
];
