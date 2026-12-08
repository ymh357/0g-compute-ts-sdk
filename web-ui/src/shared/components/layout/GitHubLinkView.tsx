"use client";
import { Github } from "lucide-react"

export interface GitHubLinkViewProps {
}

export function GitHubLinkView({}: GitHubLinkViewProps) {
  return (<a href="https://github.com/0glabs/0g-serving-user-broker" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 rounded-lg hover:bg-secondary">
    <Github className="w-5 h-5" />
  </a>)
}
