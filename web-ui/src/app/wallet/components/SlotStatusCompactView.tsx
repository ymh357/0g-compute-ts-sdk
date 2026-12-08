"use client"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export interface SlotStatusCompactViewProps {
  slotStats: import('../../../shared/hooks/useSlotStatus').SlotStats
  healthStatus: "critical" | "healthy" | "warning"
  isExpanded: boolean
  handleRefreshAll: () => Promise<void>
  onClick2: () => void
}

export function SlotStatusCompactView({ slotStats, healthStatus, isExpanded, handleRefreshAll, onClick2 }: SlotStatusCompactViewProps) {
  return (<div className="border border-gray-200 rounded-md">
      {/* Compact Header - Always Visible */}
      <button onClick={onClick2} className="w-full px-3 py-2 flex items-center justify-between hover:bg-gray-50 transition-colors">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-medium text-gray-700">Slot Usage:</span>
          <div className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500" title="Active"></span>
            <span className="text-gray-600">{slotStats.active} active</span>
          </div>
          <span className="text-gray-300">•</span>
          <div className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-gray-400" title="Available"></span>
            <span className="text-gray-600">{slotStats.available} available</span>
          </div>
          {slotStats.revoked > 0 && (
            <>
              <span className="text-gray-300">•</span>
              <div className="flex items-center gap-1">
                <span className="inline-block w-2 h-2 rounded-full bg-red-500" title="Revoked"></span>
                <span className="text-amber-600">{slotStats.revoked} revoked</span>
              </div>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* Mini Progress Bar */}
          <div className="relative w-16 h-1.5 bg-gray-100 rounded overflow-hidden">
            <div className={healthStatus === "healthy"
                  ? "absolute left-0 h-full bg-green-500"
                  : healthStatus === "warning"
                  ? "absolute left-0 h-full bg-amber-500"
                  : "absolute left-0 h-full bg-red-500"} style={{ width: `${slotStats.usagePercent}%` }} />
          </div>
          <Badge variant="outline" className={healthStatus === "healthy"
                ? "bg-gray-50 text-gray-700 border-gray-200 text-xs"
                : healthStatus === "warning"
                ? "bg-amber-50 text-amber-700 border-amber-200 text-xs"
                : "bg-red-50 text-red-700 border-red-200 text-xs"}>
            {slotStats.usagePercent}%
          </Badge>
          {isExpanded ? (
            <RefreshCw className="h-3 w-3 text-gray-500" />
          ) : (
            <RefreshCw className="h-3 w-3 text-gray-400" />
          )}
        </div>
      </button>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-3 pb-3 space-y-3 border-t border-gray-200">
          {/* Progress Bar */}
          <div className="relative w-full h-2 bg-gray-100 rounded overflow-hidden mt-3">
            {/* Active slots (green) */}
            <div
              className="absolute left-0 h-full bg-green-500"
              style={{ width: `${(slotStats.active / slotStats.total) * 100}%` }}
            />
            {/* Revoked slots (gray) */}
            <div
              className="absolute left-0 h-full bg-gray-600"
              style={{
                width: `${((slotStats.active + slotStats.revoked) / slotStats.total) * 100}%`,
              }}
            />
          </div>

          {/* Warning if usage is high */}
          {slotStats.usagePercent >= 80 && (
            <Alert className="bg-amber-50 border-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-xs text-amber-800">
                High usage. Consider refreshing slots to free up space.
              </AlertDescription>
            </Alert>
          )}

          {/* Refresh All Button */}
          {slotStats.revoked > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefreshAll}
              className="w-full text-xs h-7"
            >
              <RefreshCw className="h-3 w-3 mr-1" />
              Refresh All Slots ({slotStats.revoked} revoked)
            </Button>
          )}
        </div>
      )}
    </div>)
}
