import {
  Plane,
  Briefcase,
  GraduationCap,
  BookOpen,
  Building2,
  Users,
  Sun,
  ShieldCheck,
  type LucideProps,
} from "lucide-react";
import type { Service } from "@/data/types";

const map = {
  plane: Plane,
  briefcase: Briefcase,
  "graduation-cap": GraduationCap,
  "book-open": BookOpen,
  "building-2": Building2,
  users: Users,
  sun: Sun,
  "shield-check": ShieldCheck,
} satisfies Record<Service["icon"], React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: Service["icon"] } & LucideProps) {
  const Cmp = map[name];
  return <Cmp strokeWidth={1.25} {...props} />;
}
