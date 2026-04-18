import Breadcrumb from "@/components/common/Breadcrumb";
import { UserPlus } from "lucide-react";
import MembersTable from "@/components/Projects/ProjectsMembers/MemberTable";
import { Skeleton } from "@/components/ui/skeleton";
import { getProjectMembers } from "@/lib/services/projects";
import { useAsync } from "@/hooks/useAsync";
import { useLocation, useParams } from "react-router-dom";
import ProjectMembersSkeleton from "@/components/Projects/ProjectsGrid/ProjectMembersSkeleton";

export default function ProjectMembers() {
  const { state } = useLocation();
  const projectName = state?.projectName ?? "Project";
  const { id } = useParams<{ id: string }>();

  const {
    data: members,
    loading,
    error,
  } = useAsync(() => getProjectMembers(id!), [id]);

  return (
    <>
      <Breadcrumb middleLabel={projectName} activeLabel="Project Members" />

      <div className="flex justify-between items-center gap-4 mt-3">
        {loading ? (
          <>
            <Skeleton className="h-9 w-52" />
            <Skeleton className="hidden md:block h-11 w-36 rounded-xs" />
          </>
        ) : (
          <>
            <h3 className="font-semibold text-3xl text-slate-800">
              Project Members
            </h3>
            <button
              style={{
                background: "linear-gradient(135deg, #003D9B, #0052CC)",
                boxShadow:
                  "0px 4px 6px -4px rgba(0, 61, 155, 0.20), 0px 10px 15px -3px rgba(0, 61, 155, 0.20)",
              }}
              className="hidden md:flex md:w-auto h-11 items-center justify-center shrink-0 rounded-xs px-6 gap-1.5 font-medium text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
              <UserPlus size={16} />
              <span>Invite Member</span>
            </button>
          </>
        )}
      </div>

      <div className="mt-6">
        {loading && <ProjectMembersSkeleton />}
        {error && <p className="text-sm text-red-500">{error}</p>}
        {!loading && !error && <MembersTable members={members ?? []} />}
      </div>
    </>
  );
}
