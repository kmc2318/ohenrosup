"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-md items-center px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">🚶</span>
          <span className="font-bold text-foreground">お遍路AIレスキュー</span>
        </Link>
        <nav className="ml-auto flex items-center gap-1">
          <Link
            href="/rescue"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname === "/rescue"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground"
            )}
          >
            相談
          </Link>
          <Link
            href="/history"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname === "/history"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground"
            )}
          >
            履歴
          </Link>
          <Link
            href="/about"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              pathname === "/about"
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground"
            )}
          >
            説明
          </Link>
        </nav>
      </div>
    </header>
  );
}
