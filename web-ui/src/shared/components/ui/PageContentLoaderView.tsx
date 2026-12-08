"use client";

export interface PageContentLoaderViewProps {
}

export function PageContentLoaderView({}: PageContentLoaderViewProps) {
  return (<div className="w-full min-h-[400px] flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-3 border-purple-600 border-t-transparent mx-auto mb-3"></div>
      <p className="text-gray-500 text-sm">Loading...</p>
    </div>
  </div>)
}
