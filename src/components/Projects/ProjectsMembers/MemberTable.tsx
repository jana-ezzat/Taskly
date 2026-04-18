import type { ProjectMember } from "@/lib/services/projects";
import MembersTableRow from "./MemberRow";

type Props = {
  members: ProjectMember[];
};

export default function MembersTable({ members }: Props) {
  return (
    <div className="bg-white rounded-md border-4 border-surface-low shadow-sm overflow-hidden">
      <ul className="sm:hidden flex flex-col gap-2 p-2">
        {members.map((member) => (
          <MembersTableRow key={member.id} member={member} />
        ))}
      </ul>

      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr style={{ backgroundColor: "var(--color-surface-mid)" }}>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
                Member
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
                Joined At
              </th>
              <th className="px-3 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <MembersTableRow key={member.id} member={member} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}