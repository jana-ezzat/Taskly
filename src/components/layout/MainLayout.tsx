import { Outlet } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./SideBar";
import { Header } from "./Header";
import { MobileHeader } from "./MobileHeader";
import { BottomNavBar } from "./BottomNavbar";

export default function MainLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <div className="hidden md:block">
          <Header />
        </div>

        <MobileHeader />

        <main className="flex-1 p-6 bg-white pb-20 md:pb-6">
          <Outlet />
        </main>
      </SidebarInset>

      <BottomNavBar />
    </SidebarProvider>
  );
}
