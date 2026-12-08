'use client'
import { Suspense } from 'react'
import { Loader2 } from 'lucide-react'

export interface ImageGenPageViewProps {
  ImageGenContent: () => import('react').JSX.Element
}

export function ImageGenPageView({ ImageGenContent }: ImageGenPageViewProps) {
  return (<Suspense fallback={<div className="w-full flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>}>
            <ImageGenContent />
        </Suspense>)
}
