"use client"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export interface OnChainTokensViewView2Props {
}

export function OnChainTokensViewView2({}: OnChainTokensViewView2Props) {
  return (<Card className="p-6">
        <div className="flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-purple-600" />
          <span className="ml-2 text-sm text-gray-600">Loading on-chain token status...</span>
        </div>
      </Card>)
}
