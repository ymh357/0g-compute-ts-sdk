'use client'

import * as React from 'react'
import { useState, useMemo } from 'react'
import '@/components/ui/card'
import '@/components/ui/button'
import '@/components/ui/badge'
import '@/components/ui/tooltip'
import 'lucide-react'
import '@/components/ui/dropdown-menu'
import '@/lib/utils'
import { formatNumber } from '@/shared/utils/formatNumber'
import { TransactionIconView2 } from './TransactionIconView2'
import { TransactionIconView3 } from './TransactionIconView3'
import { TransactionIconView4 } from './TransactionIconView4'
import { TransactionIconView } from './TransactionIconView'
import { TransactionBadgeView } from './TransactionBadgeView'
import { StatusBadgeView2 } from './StatusBadgeView2'
import { StatusBadgeView3 } from './StatusBadgeView3'
import { StatusBadgeView } from './StatusBadgeView'
import { TransactionItemView } from './TransactionItemView'
import { TransactionHistoryView } from './TransactionHistoryView'

export type TransactionType = 'deposit' | 'transfer' | 'retrieve' | 'usage'

export interface Transaction {
    id: string
    type: TransactionType
    amount: string
    timestamp: number
    status: 'pending' | 'completed' | 'failed'
    providerAddress?: string
    providerName?: string
    txHash?: string
    description?: string
}

interface TransactionHistoryProps {
    transactions: Transaction[]
    isLoading?: boolean
    onRefresh?: () => void
    explorerBaseUrl?: string
}

type FilterType = 'all' | TransactionType
type TimeGroup = 'Today' | 'Yesterday' | 'Last 7 Days' | 'Last 30 Days' | 'Older'

const TIME_GROUP_ORDER: TimeGroup[] = ['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Older']

function getTimeGroup(timestamp: number): TimeGroup {
    const now = new Date()
    const date = new Date(timestamp)
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    if (date >= today) return 'Today'
    if (date >= yesterday) return 'Yesterday'
    if (date >= lastWeek) return 'Last 7 Days'
    if (date >= lastMonth) return 'Last 30 Days'
    return 'Older'
}

function TransactionIcon({ type }: { type: TransactionType }) {
    switch (type) {
        case 'deposit':
            return <TransactionIconView2 />
        case 'transfer':
            return <TransactionIconView3 />
        case 'retrieve':
            return <TransactionIconView4 />
        case 'usage':
            return <TransactionIconView />
        default:
            return null
    }
}

function TransactionBadge({ type }: { type: TransactionType }) {
    const variants: Record<TransactionType, { bg: string; text: string; label: string }> = {
        deposit: { bg: 'bg-green-100', text: 'text-green-800', label: 'Deposit' },
        transfer: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Transfer' },
        retrieve: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Retrieve' },
        usage: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Usage' },
    }

    const variant = variants[type]

    return <TransactionBadgeView variant={variant} />
}

function StatusBadge({ status }: { status: Transaction['status'] }) {
    switch (status) {
        case 'completed':
            return <StatusBadgeView2 />
        case 'pending':
            return <StatusBadgeView3 />
        case 'failed':
            return <StatusBadgeView />
    }
}

function TransactionItem({
    transaction,
    explorerBaseUrl,
}: {
    transaction: Transaction
    explorerBaseUrl?: string
}) {
    const isPositive = transaction.type === 'deposit' || transaction.type === 'retrieve'
    const formattedDate = new Date(transaction.timestamp).toLocaleString()

    const content: string = transaction.description || getDefaultDescription(transaction)
    const content2: string = formatNumber(transaction.amount)
    return <TransactionItemView TransactionIcon={TransactionIcon} transaction={transaction} TransactionBadge={TransactionBadge} StatusBadge={StatusBadge} formattedDate={formattedDate} explorerBaseUrl={explorerBaseUrl} isPositive={isPositive} content={content} content2={content2} />
}

function getDefaultDescription(transaction: Transaction): string {
    switch (transaction.type) {
        case 'deposit':
            return 'Deposited funds to ledger'
        case 'transfer':
            return transaction.providerName
                ? `Transferred to ${transaction.providerName}`
                : 'Transferred to provider'
        case 'retrieve':
            return transaction.providerName
                ? `Retrieved from ${transaction.providerName}`
                : 'Retrieved from provider'
        case 'usage':
            return transaction.providerName
                ? `Inference with ${transaction.providerName}`
                : 'Inference usage'
        default:
            return 'Transaction'
    }
}

export function TransactionHistory({
    transactions,
    isLoading = false,
    onRefresh,
    explorerBaseUrl,
}: TransactionHistoryProps) {
    const [isExpanded, setIsExpanded] = useState(true)
    const [filter, setFilter] = useState<FilterType>('all')

    // Filter transactions
    const filteredTransactions = useMemo(() => {
        if (filter === 'all') return transactions
        return transactions.filter(t => t.type === filter)
    }, [transactions, filter])

    // Group transactions by time
    const groupedTransactions = useMemo(() => {
        const groups: Record<TimeGroup, Transaction[]> = {
            'Today': [],
            'Yesterday': [],
            'Last 7 Days': [],
            'Last 30 Days': [],
            'Older': [],
        }

        filteredTransactions.forEach(tx => {
            const group = getTimeGroup(tx.timestamp)
            groups[group].push(tx)
        })

        // Sort within each group by timestamp (newest first)
        Object.keys(groups).forEach(key => {
            groups[key as TimeGroup].sort((a, b) => b.timestamp - a.timestamp)
        })

        return groups
    }, [filteredTransactions])

    const filterOptions: { value: FilterType; label: string }[] = [
        { value: 'all', label: 'All Transactions' },
        { value: 'deposit', label: 'Deposits' },
        { value: 'transfer', label: 'Transfers' },
        { value: 'retrieve', label: 'Retrievals' },
        { value: 'usage', label: 'Usage' },
    ]

    const onClick2: () => void = () => setIsExpanded(!isExpanded)
    const onClick3: (() => void) | undefined = (isExpanded) && !(isLoading) && (filteredTransactions.length === 0) && (filter !== 'all') ? (() => setFilter('all')) : undefined
    const content3: ((import('react').JSX.Element | null)[]) | undefined = (isExpanded) && !(isLoading) && !(filteredTransactions.length === 0) ? (TIME_GROUP_ORDER.map(group => {
                                    const groupTransactions = groupedTransactions[group]
                                    if (groupTransactions.length === 0) return null

                                    return (
                                        <div key={group}>
                                            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 px-4">
                                                {group}
                                            </div>
                                            <div className="space-y-1">
                                                {groupTransactions.map(tx => (
                                                    <TransactionItem
                                                        key={tx.id}
                                                        transaction={tx}
                                                        explorerBaseUrl={explorerBaseUrl}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )
                                })) : undefined
    return <TransactionHistoryView isExpanded={isExpanded} filterOptions={filterOptions} filter={filter} setFilter={setFilter} onRefresh={onRefresh} isLoading={isLoading} filteredTransactions={filteredTransactions} onClick2={onClick2} onClick3={onClick3} content3={content3} />
}

// Hook to manage transaction history (can be expanded to fetch from blockchain/backend)
export function useTransactionHistory(walletAddress?: string) {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [isLoading, setIsLoading] = useState(false)

    // Scope localStorage key by wallet address to prevent cross-wallet data mixing
    const storageKey = walletAddress
        ? `0g_tx_history_${walletAddress.toLowerCase()}`
        : null

    // Add a new transaction
    const addTransaction = (transaction: Omit<Transaction, 'id' | 'timestamp'>) => {
        if (!storageKey) return

        const newTx: Transaction = {
            ...transaction,
            id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: Date.now(),
        }
        setTransactions(prev => [newTx, ...prev])

        // Persist to localStorage
        try {
            const stored = localStorage.getItem(storageKey)
            const existing = stored ? JSON.parse(stored) : []
            localStorage.setItem(storageKey, JSON.stringify([newTx, ...existing].slice(0, 100)))
        } catch {
            // Silent fail for localStorage
        }
    }

    // Load transactions from localStorage
    const loadTransactions = React.useCallback(() => {
        if (!storageKey) {
            setTransactions([])
            return
        }
        setIsLoading(true)
        try {
            const stored = localStorage.getItem(storageKey)
            if (stored) {
                setTransactions(JSON.parse(stored))
            } else {
                setTransactions([])
            }
        } catch {
            // Silent fail
        } finally {
            setIsLoading(false)
        }
    }, [storageKey])

    // Refresh transactions
    const refreshTransactions = () => {
        loadTransactions()
    }

    // Reload when wallet address changes
    React.useEffect(() => {
        loadTransactions()
    }, [loadTransactions])

    return {
        transactions,
        isLoading,
        addTransaction,
        refreshTransactions,
    }
}
