"use client"
import { Loader2 } from "lucide-react"

export interface SlotStatusCompactView2Props {
}

export function SlotStatusCompactView2({}: SlotStatusCompactView2Props) {
  return (<div className="border border-gray-200 rounded-md p-3">
        <div className="flex items-center">
          <Loader2 className="h-4 w-4 animate-spin text-gray-600 mr-2" />
          <span className="text-xs text-gray-600">Loading slot status...</span>
        </div>
      </div>)
}
