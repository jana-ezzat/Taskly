import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import Logo from "@/components/common/Logo";
import { useSidebar } from "@/components/ui/sidebar";
import { Menu } from "lucide-react";

export function MobileHeader() {
  const { toggleSidebar } = useSidebar();
  const { user } = useAuth();

  const name = user?.user_metadata?.name ?? "User";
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
      className="flex h-14 items-center justify-between bg-white px-4 md:hidden"
      style={{ borderBottom: "1px solid rgba(195, 198, 214, 0.3)" }}>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="text-slate-800 p-1 rounded-md hover:bg-surface-low transition-colors">
          <Menu size={22} />
        </button>
        <Logo />
      </div>

      <Avatar className="h-9 w-9">
        <AvatarFallback className="bg-primary text-white text-sm font-bold">
          {initials}
        </AvatarFallback>
      </Avatar>
    </header>
  );
}
