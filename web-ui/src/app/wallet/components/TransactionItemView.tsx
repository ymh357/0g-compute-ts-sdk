'use client'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface TransactionItemViewProps {
  TransactionIcon: ({ type }: { type: import('./TransactionHistory').TransactionType; }) => import('react').JSX.Element | null
  transaction: import('./TransactionHistory').Transaction
  TransactionBadge: ({ type }: { type: import('./TransactionHistory').TransactionType; }) => import('react').JSX.Element
  StatusBadge: ({ status }: { status: import('./TransactionHistory').Transaction["status"]; }) => import('react').JSX.Element
  formattedDate: string
  explorerBaseUrl: string | undefined
  isPositive: boolean
  content: string
  content2: string
}

export function TransactionItemView({ TransactionIcon, transaction, TransactionBadge, StatusBadge, formattedDate, explorerBaseUrl, isPositive, content, content2 }: TransactionItemViewProps) {
  return (<div className="flex items-start gap-3 py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors">
            {/* Icon */}
            <div className="flex-shrink-0 mt-0.5">
                <TransactionIcon type={transaction.type} />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <TransactionBadge type={transaction.type} />
                    <StatusBadge status={transaction.status} />
                </div>

                <div className="text-sm text-gray-900 mb-1">
                    {content}
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{formattedDate}</span>
                    {transaction.providerName && (
                        <>
                            <span>•</span>
                            <span>Provider: {transaction.providerName}</span>
                        </>
                    )}
                    {transaction.txHash && explorerBaseUrl && (
                        <>
                            <span>•</span>
                            <a
                                href={`${explorerBaseUrl}/tx/${transaction.txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-purple-600 hover:text-purple-700"
                            >
                                <span>View Tx</span>
                                <ExternalLink className="h-3 w-3" />
                            </a>
                        </>
                    )}
                </div>
            </div>

            {/* Amount */}
            <div className={cn(
                "flex-shrink-0 text-right font-medium",
                isPositive ? "text-green-600" : "text-gray-900"
            )}>
                <span>{isPositive ? '+' : '-'}{content2} 0G</span>
            </div>
        </div>)
}
