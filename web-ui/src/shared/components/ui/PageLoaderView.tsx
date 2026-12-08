"use client";
import { Suspense } from "react"

export interface PageLoaderViewProps {
  fallback: Iterable<import('react').ReactNode> | Promise<Iterable<import('react').ReactNode> | bigint | boolean | import('react').ReactElement<unknown, import('react').JSXElementConstructor<any> | string> | import('react').ReactPortal | null | number | string | undefined> | bigint | boolean | import('react').JSX.Element | null | number | string
  viewChildren: import('react').ReactNode
}

export function PageLoaderView({ fallback, viewChildren: children }: PageLoaderViewProps) {
  return (<Suspense fallback={fallback}>
    {children}
  </Suspense>)
}
