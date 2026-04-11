// src/components/Projects/ProjectsGrid/CreateProjectCard.tsx
import { useNavigate } from "react-router-dom";
import { CheckCircle, Lightbulb } from "lucide-react";
import CreateProjectForm from "./CreateProjectForm";
import { toast } from "sonner";
import { updateProject } from "@/lib/services/projects";
import type { Project } from "./ProjectsCard";

type Props = {
  project?: Project;
};

export function CreateProjectCard({ project }: Props) {
  const navigate = useNavigate();
  const isEditing = !!project;

  return (
    <div className="mx-auto bg-white rounded-md shadow-sm flex flex-col overflow-hidden">
      <div
        className="hidden md:flex items-center gap-3 px-6 py-5"
        style={{ borderBottom: "1px solid rgba(195, 198, 214, 0.3)" }}>
        <div className="w-10 h-10 rounded-sm bg-surface-highest flex items-center justify-center shrink-0">
          <CheckCircle size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-ink">
            {isEditing ? "Edit Project" : "Initialize New Project"}
          </h2>
          <p className="text-sm text-slate-500">
            {isEditing
              ? "Update the scope and details of your project."
              : "Define the scope and foundational details of your project."}
          </p>
        </div>
      </div>

      <div className="px-6 py-5">
        <CreateProjectForm
          defaultValues={
            isEditing
              ? { name: project.name, description: project.description }
              : undefined
          }
          onSubmitOverride={
            isEditing ? (data) => updateProject(project.id, data) : undefined
          }
          onSuccess={() => {
            toast.success(
              isEditing
                ? "Project updated successfully"
                : "Project created successfully",
            );
            navigate("/projects");
          }}
          onCancel={() => navigate("/projects")}
        />
      </div>

      <div className="flex items-center gap-2 rounded-b-sm bg-surface-low px-4 py-6">
        <Lightbulb size={16} className="shrink-0 text-slate-600" />
        <p className="text-xs text-slate-600">
          <span className="font-bold">Pro Tip:</span> You can invite project
          members and assign epics immediately after the initial creation
          process.
        </p>
      </div>
    </div>
  );
}
