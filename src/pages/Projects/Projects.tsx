import { useState } from "react";
import ProjectsHeader from "@/components/Projects/Header/ProjectsHeader";
import {
  ProjectCard,
  type Project,
} from "@/components/Projects/ProjectsGrid/ProjectsCard";
import { ProjectsPagination } from "@/components/Projects/ProjectsPagination/Pagination";
import { AddProjectCard } from "@/components/Projects/ProjectsGrid/AddProjectCard";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import ProjectsSkeleton from "@/components/Projects/ProjectsGrid/ProjectsSkeleton";
import { getProjects } from "@/lib/services/projects";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";

const PAGE_SIZE = 12;

export default function Projects() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);

  const { data, loading, error, refetch } = useAsync(
    () => getProjects(currentPage),
    [currentPage],
  );

  const projects: Project[] = data?.projects ?? [];
  const totalCount = data?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);
  const isEmpty = !loading && !error && projects.length === 0;

  const handleCreateProject = () => navigate("/add-project");
  const handleOpenProject = (id: string) => navigate(`/projects/${id}/edit`);

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 md:pb-6 min-h-full">
      <ProjectsHeader />

      {error && <ErrorState onRetry={refetch} />}

      {isEmpty && (
        <EmptyState
          title="No Projects"
          description="You don't have any projects yet. Start by defining
          your first architectural workspace to begin tracking
          tasks and epics."
          actionLabel="Create New Project"
          onAction={handleCreateProject}
        />
      )}

      {loading && (
        <section aria-label="Loading projects">
          <ProjectsSkeleton />
        </section>
      )}

      {!loading && !error && projects.length > 0 && (
        <>
          <section aria-label="Projects list">
            <ul
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              role="list">
              {projects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} onClick={handleOpenProject} />
                </li>
              ))}
              <li>
                <AddProjectCard onClick={handleCreateProject} />
              </li>
            </ul>
          </section>

          <ProjectsPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalCount={totalCount}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />

          <button
            onClick={handleCreateProject}
            style={{ background: "linear-gradient(135deg, #003D9B, #0052CC)" }}
            className="md:hidden fixed bottom-25 right-5 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg cursor-pointer z-50">
            <Plus size={24} className="text-white" />
          </button>
        </>
      )}
    </div>
  );
}
