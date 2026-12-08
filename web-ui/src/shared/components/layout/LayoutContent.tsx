"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { NavigationProvider, useNavigation } from "../navigation/OptimizedNavigation";
import "../ui/SimpleLoader"
import { MainContentAreaView2 } from './MainContentAreaView2'
import { MainContentAreaView } from './MainContentAreaView'
import { LayoutContentView } from './LayoutContentView'

interface LayoutContentProps {
  children: React.ReactNode;
}

const MainContentArea: React.FC<{ children: React.ReactNode; isHomePage: boolean }> = React.memo(({
  children,
  isHomePage
}) => {
  const { isNavigating, targetRoute } = useNavigation();

  if (isNavigating) {
    return <MainContentAreaView2 targetRoute={targetRoute} />
  }

  return <MainContentAreaView isHomePage={isHomePage} viewChildren={children} />
});

MainContentArea.displayName = 'MainContentArea';

export const LayoutContent: React.FC<LayoutContentProps> = ({ children }) => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return <LayoutContentView MainContentArea={MainContentArea} isHomePage={isHomePage} viewChildren={children} />
};
