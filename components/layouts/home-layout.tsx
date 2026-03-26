"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Kbd } from "../ui/kbd";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const routePath = usePathname();

  return (
    <div className="flex flex-col h-dvh">
      <div className="border-b p-4">
        <Link
          href="/"
          className="flex flex-row items-center gap-2 font-medium text-lg cursor-pointer w-max"
        >
          {routePath !== "/" && <ChevronLeft className="h-6 w-6" />}
          Integration Sync Panel
        </Link>
      </div>
      <div className="flex-1 overflow-auto p-4">{children}</div>
      <footer className="flex flex-col justify-center items-center p-2 border-t">
        <div className="font-mono text-xs text-muted-foreground">
          (Press <Kbd>D</Kbd> to toggle dark mode)
        </div>
      </footer>
    </div>
  );
}
