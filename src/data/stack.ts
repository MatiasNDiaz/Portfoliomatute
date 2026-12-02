import type { TechGroup } from "@/types/project";

export interface StackItem {
  name: string;
  /** Project names where this technology is verified in the source. */
  usedIn: string[];
}

/**
 * Only technologies backed by a public project. No proficiency levels or years:
 * the projects listed next to each item are the evidence.
 * Pending owner confirmation before adding: Figma (listed in the GitHub bio
 * but not verifiable in a project).
 */
export const stack: Record<TechGroup, StackItem[]> = {
  frontend: [
    { name: "TypeScript", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
    { name: "React", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
    { name: "Next.js", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
    { name: "Tailwind CSS", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
    { name: "shadcn/ui · Radix", usedIn: ["AURIS"] },
    { name: "Framer Motion", usedIn: ["CercaTrova", "AURIS"] },
    { name: "React Hook Form · Zod", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
    { name: "next-intl", usedIn: ["En Compañía"] },
  ],
  backend: [
    { name: "Node.js", usedIn: ["CercaTrova"] },
    { name: "NestJS", usedIn: ["CercaTrova"] },
    { name: "REST APIs", usedIn: ["CercaTrova"] },
    { name: "JWT · Passport", usedIn: ["CercaTrova"] },
    { name: "Google OAuth", usedIn: ["CercaTrova"] },
  ],
  database: [
    { name: "PostgreSQL", usedIn: ["CercaTrova", "En Compañía"] },
    { name: "TypeORM", usedIn: ["CercaTrova"] },
    { name: "Migrations", usedIn: ["CercaTrova", "En Compañía"] },
    { name: "Supabase", usedIn: ["En Compañía"] },
    { name: "Row Level Security", usedIn: ["En Compañía"] },
  ],
  tooling: [
    { name: "Git · GitHub", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
    { name: "Cloudinary", usedIn: ["CercaTrova"] },
    { name: "SendGrid", usedIn: ["CercaTrova"] },
    { name: "Jest", usedIn: ["CercaTrova"] },
    { name: "Playwright", usedIn: ["En Compañía"] },
    { name: "ESLint", usedIn: ["CercaTrova", "AURIS", "En Compañía"] },
  ],
};
