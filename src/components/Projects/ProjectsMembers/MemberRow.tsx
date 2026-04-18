import { MoreVertical } from "lucide-react";
import type { ProjectMember, MemberRole } from "@/lib/services/projects";

const roleStyles: Record<MemberRole, string> = {
  owner: "bg-primary text-white",
  admin: "bg-slate-300 text-slate-600",
  member: "bg-surface-low text-ink-muted",
  viewer: "bg-slate-300 text-slate-700",
};

type Props = {
  member: ProjectMember;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function MembersTableRow({ member }: Props) {
  const { profile, role, created_at } = member;

  const formattedDate = new Date(created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const avatar = profile.avatar_url ? (
    <img
      src={profile.avatar_url}
      alt={profile.name}
      className="w-9 h-9 rounded-full object-cover"
    />
  ) : (
    <div className="w-9 h-9 rounded-sm bg-[#DAE2FF] flex items-center justify-center text-sm font-semibold text-[#0047D1] shrink-0">
      {getInitials(profile.name)}
    </div>
  );

  const roleBadge = (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${roleStyles[role]}`}>
      {role}
    </span>
  );

  const menuButton = role !== "owner" && (
    <button className="p-1 rounded hover:bg-slate-100 transition-colors">
      <MoreVertical size={16} className="text-slate-400" />
    </button>
  );

  return (
    <>
      <li
        className="sm:hidden bg-white flex items-center justify-between gap-3 px-4"
        style={{ borderRadius: 8, minHeight: 80 }}>
        <div className="flex items-center gap-3 min-w-0">
          {avatar}
          <div className="min-w-0">
            <p className="text-sm font-semibold capitalize text-ink truncate">
              {profile.name}
            </p>
            <p className="text-xs text-slate-500 truncate">{profile.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {roleBadge}
          {menuButton}
        </div>
      </li>

      <tr
        className="hidden sm:table-row"
        style={{ borderBottom: "1px solid rgba(195, 198, 214, 0.3)" }}>
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            {avatar}
            <div>
              <p className="text-sm font-semibold capitalize text-ink">
                {profile.name}
              </p>
              <p className="text-xs text-slate-700">{profile.email}</p>
            </div>
          </div>
        </td>
        <td className="px-2 py-4">{roleBadge}</td>
        <td className="hidden sm:table-cell px-6 py-4 text-sm text-slate-700">
          {formattedDate}
        </td>
        <td className="px-6 py-4">{menuButton}</td>
      </tr>
    </>
  );
}
