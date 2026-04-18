import { NavLink } from "react-router-dom";
import { navItems } from "@/config/navigation";

export function BottomNavBar() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-surface-low px-2 py-2 md:hidden"
      style={{ borderTop: "1px solid rgba(195, 198, 214, 0.3)" }}>
      {navItems.map(({ mobileLabel, icon: Icon, path }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            [
              "flex flex-col items-center gap-1 px-3 py-1 rounded-md transition-colors",
              isActive ? "text-primary-hover" : "text-slate-600",
            ].join(" ")
          }>
          {({ isActive }) => (
            <>
              <Icon
                size={22}
                className={isActive ? "text-primary-hover" : "text-slate-600"}
              />
              <span className="text-[11px] font-medium">{mobileLabel}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
