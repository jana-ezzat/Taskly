import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CreateProjectCard } from "@/components/Projects/ProjectsGrid/CreateProjectCard";
import { getProjectById } from "@/lib/services/projects";
import type { Project } from "@/components/Projects/ProjectsGrid/ProjectsCard";
import { UserPlus } from "lucide-react";
import Breadcrumb from "@/components/common/Breadcrumb";

export default function AddProject() {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(isEditing);

  useEffect(() => {
    if (!id) return;
    getProjectById(id)
      .then(setProject)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return <div className="p-6 text-slate-500 text-center">Loading...</div>;

  return (
    <main className="flex flex-col gap-6 p-6">
      <Breadcrumb
        activeLabel={isEditing ? "Edit Project" : "Add New Project"}
      />
      <div className="flex justify-between items-center gap-4">
        <h3 className="font-semibold text-3xl text-slate-800">
          {isEditing ? "Edit Project" : "Add New Project"}
        </h3>
        <Link
          to={`/projects/${id}/members`}
          state={{ projectName: project?.name }}
          style={{
            boxShadow:
              "0px 4px 6px -4px rgba(0, 61, 155, 0.20), 0px 10px 15px -3px rgba(0, 61, 155, 0.20)",
          }}
          className="hidden md:flex md:w-auto h-11 items-center justify-center shrink-0 rounded-xs bg-[#0047D1] px-6 gap-1.5 text-base font-medium text-white transition-colors duration-200 hover:bg-[#003d9b] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
          <UserPlus size={16} />
          <span>Invite Member</span>
        </Link>
      </div>
      <CreateProjectCard project={project ?? undefined} />
    </main>
  );
}
