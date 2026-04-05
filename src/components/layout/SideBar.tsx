import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, ChevronLeft } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import Logo from "@/components/common/Logo";
import { navItems } from "@/config/navigation";
import { logout } from "@/lib/api/auth";

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login");
  };

  return (
    <Sidebar collapsible="icon">
      {/* ── Logo — always visible, smaller when collapsed ── */}
      <SidebarHeader
        className={
          isCollapsed
            ? "px-2 py-4 flex items-center justify-center"
            : "px-4 py-5"
        }>
        <Logo iconOnly={isCollapsed} />
      </SidebarHeader>

      {/* ── Nav items ──────────────────────────────────── */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map(({ label, icon: Icon, path }) => (
                <SidebarMenuItem key={path}>
                  <NavLink to={path}>
                    {({ isActive }) => (
                      <SidebarMenuButton
                        tooltip={label}
                        isActive={isActive}
                        className={[
                          "font-medium transition-colors px-3 py-5 text-md",
                          isActive
                            ? "bg-white rounded-sm text-primary-hover shadow-sm"
                            : "text-slate-800 hover:bg-white hover:rounded-sm hover:text-primary-hover",
                        ].join(" ")}>
                        {/* Bigger icon when collapsed */}
                        <Icon
                          size={isCollapsed ? 28 : 22}
                          className="shrink-0 transition-all duration-200"
                        />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    )}
                  </NavLink>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ── Footer ─────────────────────────────────────── */}
      <SidebarFooter className="px-3 pb-4">
        {!isCollapsed && (
          <>
            <div
              className="mb-2 mt-1"
              style={{ borderTop: "1px solid rgba(195, 198, 214, 0.2)" }}
            />
            <SidebarMenu>
              {/* ── Collapse button ── */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={toggleSidebar}
                  tooltip="Collapse"
                  className="bg-transparent font-medium text-slate-900 hover:bg-transparent hover:text-slate-800">
                  <span className="flex items-center gap-1">
                    <ChevronLeft
                      size={20}
                      className="transition-transform duration-200 rotate-0"
                    />
                    Collapse
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* ── Logout ── */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={handleLogout}
                  tooltip="Logout"
                  className="font-medium text-error hover:bg-red-50 hover:text-error">
                  <LogOut size={20} className="shrink-0" />
                  <span>Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </>
        )}

        {/* ── Expand button — collapsed only ── */}
        {isCollapsed && (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={toggleSidebar}
                tooltip="Expand"
                className="bg-transparent text-slate-900 hover:bg-transparent hover:text-slate-800 flex justify-center">
                <ChevronLeft
                  size={20}
                  className="transition-transform duration-200 rotate-180"
                />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
