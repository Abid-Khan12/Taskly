import { cn } from "@/lib/utils";

import { useScroll } from "@/hooks/use-scroll";

import ThemeToggler from "@/components/theme-toggler";
import CustomSidebarTrigger from "@/components/custom-sidebar-trigger";

function AppHeader() {
  const scrolled = useScroll(10);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b px-5 border-border",
        {
          "bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/50":
            scrolled,
        },
      )}
    >
      <nav className="min-h-14 w-full flex items-center justify-between">
        <CustomSidebarTrigger />
        <div className="flex items-center gap-5">
          <ThemeToggler />
        </div>
      </nav>
    </header>
  );
}

export default AppHeader;
