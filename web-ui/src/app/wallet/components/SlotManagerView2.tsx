"use client"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export interface SlotManagerView2Props {
}

export function SlotManagerView2({}: SlotManagerView2Props) {
  return (<Card className="p-6">
        <div className="flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-purple-600" />
          <span className="ml-2 text-sm text-gray-600">Loading slot status...</span>
        </div>
      </Card>)
}
