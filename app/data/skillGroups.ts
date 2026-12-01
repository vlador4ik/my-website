import type { TSkillGroup } from "~/types/skills/TSkillGroup";

export const skillGroups: TSkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "Vue 2/3" },
      { name: "Nuxt 3/4" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Pinia" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Nest.js" },
      { name: "Websockets" },
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "Styling",
    skills: [
      { name: "SCSS" },
      { name: "Tailwind CSS" },
      { name: "CSS Modules" },
      { name: "Responsive Design" },
      { name: "Figma" },
    ],
  },
  {
    title: "Tooling",
    skills: [
      { name: "Claude Code" },
      { name: "Microsoft Copilot" },
      { name: "Vite" },
      { name: "Webpack" },
      { name: "Git" },
      { name: "npm/pnpm" },
    ],
  },
];
