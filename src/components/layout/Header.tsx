import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const { user } = useAuth();

  const name = user?.user_metadata?.name ?? "User";
  const jobTitle = user?.user_metadata?.department ?? "";

  const capitalizedName = name
    .toLowerCase()
    .split(" ")
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const initials = capitalizedName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <header
      className="flex h-14 items-center justify-end bg-white px-6"
      style={{ borderBottom: "1px solid rgba(195, 198, 214, 0.3)" }}>
      <div className="flex items-center gap-3">
        <div className="text-right flex flex-col gap-1">
          <p className="text-sm font-semibold text-ink">{capitalizedName}</p>
          <p className="text-label-sm text-primary-hover">{jobTitle}</p>
        </div>
        <Avatar className="w-9 h-9">
          <AvatarFallback className="bg-primary text-white text-sm font-bold">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
