import { Outlet } from "react-router";

import AppSidebar from "@/components/dashboard/app-sidebar";
import AppHeader from "@/components/dashboard/app-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

function DashboardLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="space-y-4">
        <AppHeader />
        <main className="h-full w-full px-5 pb-5">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default DashboardLayout;
