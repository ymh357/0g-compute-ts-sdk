"use client";
import { Globe } from "lucide-react"

export interface WebsiteLinkViewProps {
}

export function WebsiteLinkView({}: WebsiteLinkViewProps) {
  return (<a href="https://hub.0g.ai/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 rounded-lg hover:bg-secondary">
    <Globe className="w-5 h-5" />
  </a>)
}
