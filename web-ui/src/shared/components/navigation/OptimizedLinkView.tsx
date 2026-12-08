"use client";

export interface OptimizedLinkViewProps {
  href: string
  className: string | undefined
  handleClick: () => void
  viewChildren: import('react').ReactNode
}

export function OptimizedLinkView({ href, className, handleClick, viewChildren: children }: OptimizedLinkViewProps) {
  return (<a href={href} className={className} onClick={handleClick}>
      {children}
    </a>)
}
