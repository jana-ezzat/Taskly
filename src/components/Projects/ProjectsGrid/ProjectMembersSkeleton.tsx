import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectMembersSkeleton() {
  return (
    <div className="bg-white rounded-md border-4 border-surface-low shadow-sm overflow-hidden">
      <ul className="sm:hidden flex flex-col gap-2 p-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <li
            key={i}
            className="bg-white flex items-center justify-between gap-3 px-4"
            style={{ borderRadius: 8, minHeight: 80 }}>
            <div className="flex items-center gap-3">
              <Skeleton className="w-9 h-9 rounded-sm shrink-0" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>
            <Skeleton className="h-6 w-16 rounded-full shrink-0" />
          </li>
        ))}
      </ul>

      {/* Desktop table */}
      <div className="hidden sm:block">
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
            {Array.from({ length: 5 }).map((_, i) => (
              <tr
                key={i}
                style={{ borderBottom: "1px solid rgba(195, 198, 214, 0.3)" }}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-9 h-9 rounded-sm shrink-0" />
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-3 w-28" />
                      <Skeleton className="h-3 w-40" />
                    </div>
                  </div>
                </td>
                <td className="px-2 py-4">
                  <Skeleton className="h-6 w-16 rounded-full" />
                </td>
                <td className="px-6 py-4">
                  <Skeleton className="h-3 w-24" />
                </td>
                <td className="px-6 py-4">
                  <Skeleton className="w-5 h-5 rounded" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
