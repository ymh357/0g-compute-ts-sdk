'use client'
import { Badge } from '@/components/ui/badge'

export interface StatusBadgeViewProps {
}

export function StatusBadgeView({}: StatusBadgeViewProps) {
  return (<Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-0 px-1.5 py-0.5 text-xs">
                    Failed
                </Badge>)
}
