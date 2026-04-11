import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectsSkeleton() {
    return (
      <ul
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        role="list">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i}>
            <div className="rounded-xl p-4 flex flex-col gap-3 h-40 bg-card">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="mt-auto h-8 w-24" />
            </div>
          </li>
        ))}
        <li>
          <div className="rounded-xl h-40 flex items-center justify-center bg-card">
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </li>
      </ul>
    );
  };
