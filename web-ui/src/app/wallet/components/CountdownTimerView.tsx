'use client'
import { Clock, CheckCircle2 } from 'lucide-react'

export interface CountdownTimerViewProps {
  isReady: boolean
  progress: number
  content: (string) | undefined
}

export function CountdownTimerView({ isReady, progress, content }: CountdownTimerViewProps) {
  return (<div className="space-y-1">
            <div className="flex items-center gap-2">
                {isReady ? <div className="flex items-center gap-1 text-green-600">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">Ready to retrieve</span>
                    </div> : <div className="flex items-center gap-1 text-amber-600">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">{content}</span>
                    </div>}
            </div>
            {/* Progress bar */}
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-1000 ${
                        isReady ? 'bg-green-500' : 'bg-amber-500'
                    }`} style={{ width: `${progress}%` }} />
            </div>
        </div>)
}
