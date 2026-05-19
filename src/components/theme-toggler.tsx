import { MoonIcon, Sun } from "lucide-react";

import { useTheme } from "@/components/theme-provider";

import { Toggle } from "@/components/ui/toggle";
import { Button } from "@/components/ui/button";

function ThemeToggler() {
  const { setTheme, theme } = useTheme();

  return (
    <Toggle
      aria-label="Toggle theme"
      onPressedChange={() => setTheme(theme === "dark" ? "light" : "dark")}
      render={<Button variant={"outline"} size={"icon"} />}
    >
      {theme === "dark" ? <MoonIcon /> : <Sun />}
    </Toggle>
  );
}

export default ThemeToggler;
