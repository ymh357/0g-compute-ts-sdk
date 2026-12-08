"use client"
import { CheckCircle2, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface StepViewProps {
  status: "completed" | "current" | "pending"
  icon: import('react').ReactNode
  title: string
  description: string
  balanceInfo: string | undefined
}

export function StepView({ status, icon, title, description, balanceInfo }: StepViewProps) {
  return (<div className="flex items-start gap-3">
      {/* Status Icon */}
      <div className="flex-shrink-0 mt-0.5">
        {status === "completed" && (
          <CheckCircle2 className="h-5 w-5 text-purple-600" />
        )}
        {status === "current" && (
          <Circle className="h-5 w-5 text-purple-600 fill-purple-600" />
        )}
        {status === "pending" && (
          <Circle className="h-5 w-5 text-gray-300" />
        )}
      </div>

      {/* Step Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className={cn(
              "flex-shrink-0",
              status === "completed" && "text-purple-600",
              status === "current" && "text-purple-600",
              status === "pending" && "text-gray-400"
            )}>
            {icon}
          </div>
          <h4 className={cn(
              "text-sm font-medium",
              status === "completed" && "text-purple-900",
              status === "current" && "text-purple-900",
              status === "pending" && "text-gray-500"
            )}>
            {title}
          </h4>
        </div>
        <p className={cn(
            "text-xs mt-1 ml-6",
            status === "completed" && "text-purple-700",
            status === "current" && "text-purple-700",
            status === "pending" && "text-gray-500"
          )}>
          {description}
        </p>
        {balanceInfo && (
          <p className="text-xs text-purple-600 mt-1 ml-6 font-mono">{balanceInfo}</p>
        )}
      </div>
    </div>)
}
