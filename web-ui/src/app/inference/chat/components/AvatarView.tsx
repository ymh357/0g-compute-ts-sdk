"use client";
import { Bot } from "lucide-react"

export interface AvatarViewProps {
}

export function AvatarView({}: AvatarViewProps) {
  return (<div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center shadow-glow">
      <Bot className="w-4 h-4 text-white" />
    </div>)
}
