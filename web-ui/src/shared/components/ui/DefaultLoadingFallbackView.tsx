"use client";

export interface DefaultLoadingFallbackViewProps {
}

export function DefaultLoadingFallbackView({}: DefaultLoadingFallbackViewProps) {
  return (<div className="w-full h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent mx-auto mb-4"></div>
      <p className="text-gray-600 text-sm">Loading page...</p>
    </div>
  </div>)
}
