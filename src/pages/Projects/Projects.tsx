import { useEffect, useState } from "react";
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

const PAGE_SIZE = 12;

type PageState = "idle" | "loading" | "empty" | "error";

export default function Projects() {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [projects, setProjects] = useState<Project[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageState, setPageState] = useState<PageState>("loading");

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const fetchProjects = async (page: number) => {
    setPageState("loading");
    try {
      const { projects, totalCount } = await getProjects(page);
      setProjects(projects);
      setTotalCount(totalCount);
      setPageState(projects.length === 0 ? "empty" : "idle");
    } catch {
      setPageState("error");
    }
  };

  useEffect(() => {
    fetchProjects(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCreateProject = () => {
    // TODO: open create project modal
  };

  const handleOpenProject = (id: string) => {
    navigate(`/projects/${id}/edit`);
  };

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 md:pb-6 min-h-full">
      <ProjectsHeader />

      {pageState === "error" && (
        <ErrorState onRetry={() => fetchProjects(currentPage)} />
      )}

      {pageState === "empty" && (
        <EmptyState
          title="No Projects"
          description="You don't have any projects yet. Start by defining
          your first architectural workspace to begin tracking
          tasks and epics."
          actionLabel="Create New Project"
          onAction={handleCreateProject}
        />
      )}

      {pageState === "loading" && (
        <section aria-label="Loading projects">
          <ProjectsSkeleton />
        </section>
      )}

      {pageState === "idle" && (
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
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
