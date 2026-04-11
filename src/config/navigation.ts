import { FolderOpen, LayoutGrid, ListChecks, Users, Info } from "lucide-react";

export const navItems = [
  { label: "Projects", mobileLabel: "Projects", icon: FolderOpen, path: "/projects" },
  { label: "Project Epics", mobileLabel: "Epics", icon: LayoutGrid, path: "/epics" },
  { label: "Project Tasks", mobileLabel: "Tasks", icon: ListChecks, path: "/tasks" },
  { label: "Project Members", mobileLabel: "Members", icon: Users, path: "/members" },
  { label: "Project Details", mobileLabel: "Details", icon: Info, path: "/details" },
];
