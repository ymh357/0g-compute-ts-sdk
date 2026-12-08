'use client'

import 'react'
import 'lucide-react'
import '@/components/ui/tooltip'
import '@/lib/utils'
import { BalanceFlowDiagramView2 } from './BalanceFlowDiagramView2'
import { BalanceFlowDiagramView } from './BalanceFlowDiagramView'

interface BalanceFlowDiagramProps {
    availableBalance?: string
    lockedBalance?: string
    className?: string
    compact?: boolean
}

export function BalanceFlowDiagram({
    availableBalance,
    lockedBalance,
    className,
    compact = false,
}: BalanceFlowDiagramProps) {
    if (compact) {
        return <BalanceFlowDiagramView2 className={className} />
    }

    return <BalanceFlowDiagramView className={className} availableBalance={availableBalance} lockedBalance={lockedBalance} />
}
