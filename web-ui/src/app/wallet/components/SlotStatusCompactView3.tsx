"use client"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export interface SlotStatusCompactView3Props {
  error: string
}

export function SlotStatusCompactView3({ error }: SlotStatusCompactView3Props) {
  return (<Alert className="bg-red-50 border-red-200">
        <AlertCircle className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-xs text-red-800">{error}</AlertDescription>
      </Alert>)
}
