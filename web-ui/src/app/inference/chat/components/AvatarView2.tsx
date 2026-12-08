"use client";
import { User } from "lucide-react"

export interface AvatarView2Props {
}

export function AvatarView2({}: AvatarView2Props) {
  return (<div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-border">
        <User className="w-4 h-4 text-primary" />
      </div>)
}
