'use client'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { Copy, Check } from 'lucide-react'

export interface InlineCodeBlockViewProps {
  className: string | undefined
  code: string
  copyToClipboard: () => void
  copied: boolean
}

export function InlineCodeBlockView({ className, code, copyToClipboard, copied }: InlineCodeBlockViewProps) {
  return (<div className={cn('relative', className)}>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 pr-12 overflow-x-auto">
                <code className="text-gray-800 text-sm font-mono break-all">{code}</code>
            </div>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 hover:bg-gray-200" onClick={copyToClipboard}>
                        {copied ? (
                            <Check className="h-4 w-4 text-green-600" />
                        ) : (
                            <Copy className="h-4 w-4 text-gray-600" />
                        )}
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{copied ? 'Copied!' : 'Copy to clipboard'}</p>
                </TooltipContent>
            </Tooltip>
        </div>)
}
