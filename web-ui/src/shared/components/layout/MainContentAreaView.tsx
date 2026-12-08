"use client";

export interface MainContentAreaViewProps {
  isHomePage: boolean
  viewChildren: import('react').ReactNode
}

export function MainContentAreaView({ isHomePage, viewChildren: children }: MainContentAreaViewProps) {
  return (<div>
      {isHomePage ? (
        <div className="container mx-auto px-4 py-8">{children}</div>
      ) : (
        children
      )}
    </div>)
}
