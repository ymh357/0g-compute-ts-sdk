'use client'

import * as React from 'react'
import '@/components/ui/dialog'
import '@/components/ui/button'
// import { ScrollArea } from '@/components/ui/scroll-area' // Using native scrolling instead
import 'lucide-react'
import type {
  VerificationLog,
  VerificationReport,
  VerificationResult,
} from '@/shared/hooks/useProviderVerification'
import { VerificationLogViewerView } from './VerificationLogViewerView'

interface VerificationLogViewerProps {
  isOpen: boolean
  onClose: () => void
  logs: VerificationLog[]
  result: VerificationResult | null
  isVerifying: boolean
}

export function VerificationLogViewer({
  isOpen,
  onClose,
  logs,
  result,
  isVerifying,
}: VerificationLogViewerProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new logs arrive
  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [logs])

  const downloadReport = (report: VerificationReport) => {
    const blob = new Blob([JSON.stringify(report.content, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = report.fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const getLogColor = (type: VerificationLog['type']) => {
    switch (type) {
      case 'success':
        return 'text-green-700'
      case 'error':
        return 'text-red-700'
      case 'warning':
        return 'text-yellow-700'
      case 'step':
        return 'text-blue-700 font-semibold'
      default:
        return 'text-gray-700'
    }
  }

  const onOpenChange2: (open: boolean) => false | void = (open) => !open && onClose()
  const content2: import('react').JSX.Element[] = logs.map((log, index) => (
              <div key={index} className="flex items-start">
                <span className={getLogColor(log.type)}>{log.message}</span>
              </div>
            ))
  return <VerificationLogViewerView isOpen={isOpen} isVerifying={isVerifying} scrollAreaRef={scrollAreaRef} logs={logs} result={result} downloadReport={downloadReport} onClose={onClose} onOpenChange2={onOpenChange2} content2={content2} />
}
