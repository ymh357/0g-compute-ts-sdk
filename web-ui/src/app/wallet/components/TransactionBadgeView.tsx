'use client'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export interface TransactionBadgeViewProps {
  variant: { bg: string; text: string; label: string; }
}

export function TransactionBadgeView({ variant }: TransactionBadgeViewProps) {
  return (<Badge className={cn(variant.bg, variant.text, 'hover:' + variant.bg, 'border-0 px-2 py-0.5 text-xs')}>
            {variant.label}
        </Badge>)
}
