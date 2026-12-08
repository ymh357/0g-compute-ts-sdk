'use client'
import { Badge } from '@/components/ui/badge'

export interface StatusBadgeView3Props {
}

export function StatusBadgeView3({}: StatusBadgeView3Props) {
  return (<Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-0 px-1.5 py-0.5 text-xs">
                    Pending
                </Badge>)
}
