"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigation } from "@/store/NavigationContext";
import ToggleTheme from "@/components/ToggleTheme";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/problem", label: "Problem" },
  { href: "/solution", label: "Solution" },
  { href: "/impact", label: "Impact" },
  { href: "/team", label: "Team" },
];

export default function Topbar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { navigate } = useNavigation();
  const { theme } = useTheme();

  return (
    <nav
      className={`h-16 sticky top-0 z-50 flex w-full items-center justify-between px-6 border-b bg-background text-foreground ${className}`}
    >
      <button
        type="button"
        onClick={() => navigate("/")}
        className="flex items-center gap-2.5 font-bold text-lg cursor-pointer"
      >
        <Image src="/logo.png" alt="Kheti Lens Logo" width={100} height={100} />
        <span>Kheti Lens</span>
      </button>

      <div className="flex items-center gap-6">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <button
              key={link.href}
              type="button"
              onClick={() => navigate(link.href)}
              aria-current={active ? "page" : undefined}
              className={`text-sm font-semibold transition-colors cursor-pointer ${
                active ? "text-blue-500" : "hover:text-blue-500"
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Menu"
              className="rounded-full w-9 h-9 flex items-center justify-center border bg-muted/50 hover:bg-muted cursor-pointer"
            >
              <HamburgerMenuIcon
                color={theme === "light" ? "black" : "white"}
                className="w-4 h-4"
              />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Workspace</DropdownMenuLabel>
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ToggleTheme padding={2} />
      </div>
    </nav>
  );
}
