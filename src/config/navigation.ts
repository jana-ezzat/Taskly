import { FolderOpen, LayoutGrid, ListChecks, Users, Info } from "lucide-react";

export const navItems = [
  { label: "Projects", icon: FolderOpen, path: "/projects" },
  { label: "Project Epics", icon: LayoutGrid, path: "/epics" },
  { label: "Project Tasks", icon: ListChecks, path: "/tasks" },
  { label: "Project Members", icon: Users, path: "/members" },
  { label: "Project Details", icon: Info, path: "/details" },
];
