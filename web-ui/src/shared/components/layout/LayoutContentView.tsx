"use client";
import { NavigationProvider } from "../navigation/OptimizedNavigation"

export interface LayoutContentViewProps {
  MainContentArea: import('react').FC<{ children: import('react').ReactNode; isHomePage: boolean; }>
  isHomePage: boolean
  viewChildren: import('react').ReactNode
}

export function LayoutContentView({ MainContentArea, isHomePage, viewChildren: children }: LayoutContentViewProps) {
  return (<NavigationProvider>
      <MainContentArea isHomePage={isHomePage}>
        {children}
      </MainContentArea>
    </NavigationProvider>)
}
