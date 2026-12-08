"use client";

export interface CodeBlockView2Props {
  viewChildren: import('react').ReactNode
}

export function CodeBlockView2({ viewChildren: children }: CodeBlockView2Props) {
  return (<code className="bg-secondary text-primary px-1.5 py-0.5 rounded text-xs font-mono">
        {children}
      </code>)
}
