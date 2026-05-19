import { PanelLeftIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { useSidebar } from "@/components/ui/sidebar";

import { Button } from "@/components/ui/button";

function CustomSidebarTrigger() {
  const { toggleSidebar, state, isMobile } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Button variant={"outline"} size={"icon"} onClick={() => toggleSidebar()}>
      <PanelLeftIcon
        className={cn(
          isCollapsed &&
            !isMobile &&
            "rotate-180 transition-transform duration-150",
        )}
      />

      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

export default CustomSidebarTrigger;
