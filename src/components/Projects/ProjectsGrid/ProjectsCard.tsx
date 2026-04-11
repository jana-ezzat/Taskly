export interface Project {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
  created_by: string;
}

interface ProjectCardProps {
  project: Project;
  onClick: (id: string) => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const formattedDate = new Date(project.created_at).toLocaleDateString(
    "en-GB",
    { day: "2-digit", month: "short", year: "numeric" },
  );

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onClick(project.id)}
      onKeyDown={(e) => e.key === "Enter" && onClick(project.id)}
      aria-label={`Open project: ${project.name}`}
      className="card-base flex flex-col justify-between gap-4 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
      <div className="flex flex-col gap-3 pb-2">
        <h2 className="text-title-md font-semibold text-slate-900 line-clamp-2">
          {project.name}
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      <footer className="flex items-center justify-between pt-2 border-t border-slate-200/20">
        <span className="text-label-sm text-slate-500 pt-3">Created at</span>
        <time
          dateTime={project.created_at}
          className="text-sm font-medium text-slate-700 pt-2">
          {formattedDate}
        </time>
      </footer>
    </article>
  );
}
