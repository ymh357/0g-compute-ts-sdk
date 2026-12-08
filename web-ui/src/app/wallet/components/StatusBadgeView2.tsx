'use client'
import { Badge } from '@/components/ui/badge'

export interface StatusBadgeView2Props {
}

export function StatusBadgeView2({}: StatusBadgeView2Props) {
  return (<Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-0 px-1.5 py-0.5 text-xs">
                    Completed
                </Badge>)
}
