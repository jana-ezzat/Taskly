import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectsHeader() {
  return (
    <div className="flex justify-between gap-4 items-center">
      <div>
        <h3 className="font-semibold text-3xl text-slate-800">Projects</h3>
        <p className="text-slate-700 font-normal">
          Manage and curate your projects
        </p>
      </div>
      <Link
        to="/add-project"
        className="btn-primary p-4 rounded-xs shrink-0 hidden md:flex items-center justify-center"
        aria-label="Create a new project">
        <Plus size={16} aria-hidden="true" />
        <span>Create New Project</span>
      </Link>
    </div>
  );
}
