import { Link, useLocation } from "react-router";

import { Logo } from "@/public";
import { ClipboardList, LayoutDashboardIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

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
import { NavUser } from "./nav-user";
import { Button } from "../ui/button";

const dashboardLinks = [
  {
    href: "/",
    label: "Dashboard",
    icon: LayoutDashboardIcon,
  },
  {
    href: "/tasks",
    label: "Tasks",
    icon: ClipboardList,
  },
];

function AppSidebar() {
  const { pathname } = useLocation();
  const { state, isMobile, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="min-h-14 border-b">
        <div
          className={cn("flex items-center gap-4", {
            "justify-between": isMobile,
          })}
        >
          <div
            className={cn("flex items-center gap-4 w-full", {
              "gap-0": isCollapsed,
            })}
          >
            <img src={Logo} className="size-8 object-cover" alt="logo" />
            <h2 className="text-3xl font-bold truncate">Taskly</h2>
          </div>
          {isMobile && (
            <Button
              variant={"ghost"}
              size={"icon"}
              onClick={() => toggleSidebar()}
            >
              <XIcon />
            </Button>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent className="pt-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-y-4">
              {dashboardLinks.map((link) => (
                <SidebarMenuItem key={link.label}>
                  <SidebarMenuButton
                    render={<Link to={link.href} />}
                    tooltip={link.label}
                    isActive={pathname === link.href}
                    onClick={() => isMobile && toggleSidebar()}
                  >
                    <link.icon />
                    <span>{link.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t min-h-14">
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
