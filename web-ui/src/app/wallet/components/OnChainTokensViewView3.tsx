"use client"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export interface OnChainTokensViewView3Props {
  error: string
}

export function OnChainTokensViewView3({ error }: OnChainTokensViewView3Props) {
  return (<Alert className="bg-red-50 border-red-200">
        <AlertCircle className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-sm text-red-800">
          {error}
        </AlertDescription>
      </Alert>)
}
