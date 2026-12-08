'use client'
import { X, ExternalLink } from 'lucide-react'

export interface DeprecationBannerViewProps {
  NEW_UI_URL: "https://pc.0g.ai/sdk"
  onClick2: () => void
}

export function DeprecationBannerView({ NEW_UI_URL, onClick2 }: DeprecationBannerViewProps) {
  return (<div className="flex items-center justify-center gap-2 bg-amber-100 px-4 py-2 text-sm text-amber-900">
            <span>
                A new and improved web experience is now available — this
                local UI is in maintenance mode. Check it out at{' '}
                <a href={NEW_UI_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline hover:text-amber-700">
                    pc.0g.ai/sdk
                    <ExternalLink className="h-3.5 w-3.5" />
                </a>
            </span>
            <button type="button" aria-label="Dismiss deprecation notice" onClick={onClick2} className="ml-2 rounded p-0.5 hover:bg-amber-200">
                <X className="h-4 w-4" />
            </button>
        </div>)
}
