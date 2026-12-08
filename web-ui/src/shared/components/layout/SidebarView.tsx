"use client";
import { TooltipProvider } from "@/components/ui/tooltip"

export interface SidebarViewProps {
  content: import('react').JSX.Element[]
}

export function SidebarView({ content }: SidebarViewProps) {
  return (<aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r border-border bg-card sm:flex">
      <nav className="flex flex-col items-center gap-3 px-2 sm:py-5">
        <TooltipProvider>
          {content}
        </TooltipProvider>
      </nav>
    </aside>)
}
