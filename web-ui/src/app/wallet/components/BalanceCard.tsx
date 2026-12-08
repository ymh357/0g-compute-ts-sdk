'use client'

import '@/components/ui/card'
import '@/components/ui/button'
import 'lucide-react'
import { BalanceCardView } from './BalanceCardView'

interface BalanceCardProps {
    title: string
    amount: string
    unit?: string
    description?: string
    isLoading?: boolean
    action?: {
        label: string
        onClick: () => void
        disabled?: boolean
    }
}

export function BalanceCard({
    title,
    amount,
    unit = '0G',
    description,
    isLoading = false,
    action,
}: BalanceCardProps) {
    return <BalanceCardView title={title} description={description} isLoading={isLoading} action={action} amount={amount} unit={unit} />
}
