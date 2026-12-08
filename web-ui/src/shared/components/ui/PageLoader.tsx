"use client";

import { Suspense, lazy, type ComponentType, type ReactNode } from "react";
import { DefaultLoadingFallbackView } from './DefaultLoadingFallbackView'
import { PageContentLoaderView } from './PageContentLoaderView'
import { PageLoaderView } from './PageLoaderView'
import { ContentLoaderView } from './ContentLoaderView'

interface PageLoaderProps {
  fallback?: ReactNode;
  children: ReactNode;
}

const DefaultLoadingFallback = () => {
  return <DefaultLoadingFallbackView />
};

const PageContentLoader = () => {
  return <PageContentLoaderView />
};

export const PageLoader: React.FC<PageLoaderProps> = ({ 
  fallback = <DefaultLoadingFallback />, 
  children 
}) => {
  return <PageLoaderView fallback={fallback} viewChildren={children} />
};

export const ContentLoader: React.FC<PageLoaderProps> = ({ 
  fallback = <PageContentLoader />, 
  children 
}) => {
  return <ContentLoaderView fallback={fallback} viewChildren={children} />
};

export function createLazyPage(
  importFn: () => Promise<{ default: ComponentType }>,
  fallback?: ReactNode
) {
  const LazyComponent = lazy(importFn);
  
  return function LazyPageWrapper(props: Record<string, unknown>) {
    return (
      <PageLoader fallback={fallback}>
        <LazyComponent {...props} />
      </PageLoader>
    );
  };
}

export function createLazyComponent(
  importFn: () => Promise<{ default: ComponentType }>,
  fallback?: ReactNode
) {
  const LazyComponent = lazy(importFn);
  
  return function LazyComponentWrapper(props: Record<string, unknown>) {
    return (
      <ContentLoader fallback={fallback}>
        <LazyComponent {...props} />
      </ContentLoader>
    );
  };
}