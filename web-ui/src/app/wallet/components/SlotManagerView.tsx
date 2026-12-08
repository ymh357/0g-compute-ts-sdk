"use client"
import { Button } from "@/components/ui/button"
import { RefreshCw, ChevronDown, ChevronUp, Info, AlertTriangle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

export interface SlotManagerViewProps {
  slotStats: import('../../../shared/hooks/useSlotStatus').SlotStats
  showCreateButton: boolean
  onCreateKey: (() => void) | undefined
  refresh: () => Promise<import('../../../shared/hooks/useOnChainTokens').OnChainToken[]>
  isLoading: false
  healthStatus: "critical" | "healthy" | "warning"
  activeSlots: import('../../../shared/hooks/useSlotStatus').Slot[]
  revokedSlots: import('../../../shared/hooks/useSlotStatus').Slot[]
  showRevokedList: boolean
  showGrid: boolean
  allSlots: import('../../../shared/hooks/useSlotStatus').Slot[]
  handleRefreshAll: () => Promise<void>
  content: (import('react').JSX.Element[]) | undefined
  onClick2: (() => void) | undefined
  onClick3: () => void
}

export function SlotManagerView({ slotStats, showCreateButton, onCreateKey, refresh, isLoading, healthStatus, activeSlots, revokedSlots, showRevokedList, showGrid, allSlots, handleRefreshAll, content, onClick2, onClick3 }: SlotManagerViewProps) {
  return (<div className="space-y-4">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900">API Key Slots</h3>
          <p className="text-xs text-gray-500 mt-1">
            {slotStats.active + slotStats.revoked} / {slotStats.total} slots used •{" "}
            {slotStats.available} available
          </p>
        </div>
        <div className="flex gap-2">
          {showCreateButton && onCreateKey && (
            <Button size="sm" onClick={onCreateKey} className="bg-purple-600 hover:bg-purple-700">
              + Create Key
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={refresh} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Slot Progress Bar */}
      <Card className="p-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Slot Usage</span>
            <Badge variant="outline" className={healthStatus === "healthy"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : healthStatus === "warning"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-red-50 text-red-700 border-red-200"}>
              {slotStats.usagePercent}% used
            </Badge>
          </div>

          {/* Progress Bar */}
          <div className="relative w-full h-6 bg-gray-100 rounded-lg overflow-hidden">
            {/* Active slots (green) */}
            <div className="absolute left-0 h-full bg-green-500 transition-all" style={{ width: `${(slotStats.active / slotStats.total) * 100}%` }} />
            {/* Revoked slots (gray) */}
            <div className="absolute left-0 h-full bg-gray-600 transition-all" style={{
                width: `${((slotStats.active + slotStats.revoked) / slotStats.total) * 100}%`,
              }} />
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-gray-600">Active: {slotStats.active}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-gray-600" />
              <span className="text-gray-600">Revoked: {slotStats.revoked}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-gray-200" />
              <span className="text-gray-600">Available: {slotStats.available}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* How it works */}
      <Alert className="bg-blue-50 border-blue-200">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-xs text-blue-800">
          <p className="font-medium mb-1">Understanding Slots</p>
          <p className="mb-2">Think of slots like numbered parking spaces (0-255):</p>
          <p>
            • <span className="font-semibold">Create Key</span> → Occupy 1 space (🟢)
          </p>
          <p>
            • <span className="font-semibold">Revoke Key</span> → Block the space permanently (⚫)
          </p>
          <p>
            • <span className="font-semibold">Refresh All</span> → Clear all spaces and restore 256 slots (⚪)
          </p>
        </AlertDescription>
      </Alert>

      {/* Warning if usage is high */}
      {slotStats.usagePercent >= 80 && (
        <Alert className="bg-amber-50 border-amber-200">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertDescription className="text-xs text-amber-800">
            <p className="font-medium mb-1">⚠️ High Slot Usage ({slotStats.usagePercent}%)</p>
            <p>
              You're running low on available slots. Consider using "Refresh All Slots" to free up
              space. This will revoke all active keys and restore 256 fresh slots.
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Active Keys List */}
      {activeSlots.length > 0 && <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-900">
            Active Keys ({activeSlots.length})
          </h4>
          <div className="space-y-2">
            {content}
          </div>
        </div>}

      {/* Revoked Slots (Collapsible) */}
      {revokedSlots.length > 0 && <div className="space-y-2">
          <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded" onClick={onClick2}>
            <h4 className="text-sm font-semibold text-gray-700">
              Revoked Slots ({revokedSlots.length})
            </h4>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              {showRevokedList ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
          {showRevokedList && (
            <div className="space-y-1">
              {revokedSlots.slice(0, 10).map((slot) => (
                <div key={slot.id} className="flex items-center gap-2 p-2 border rounded text-xs text-gray-600">
                  <span className="font-mono">Slot #{slot.id}</span>
                  <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-300">
                    ⚫ Revoked
                  </Badge>
                </div>
              ))}
              {revokedSlots.length > 10 && (
                <p className="text-xs text-gray-500 p-2">
                  ... and {revokedSlots.length - 10} more revoked slots
                </p>
              )}
            </div>
          )}
        </div>}

      {/* Slot Grid (Collapsible) */}
      <div className="space-y-2">
        <Button variant="outline" size="sm" onClick={onClick3} className="w-full justify-between">
          <span>{showGrid ? "Hide" : "View"} Slot Grid (All 256 Slots)</span>
          {showGrid ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
        {showGrid && (
          <Card className="p-4">
            <div className="grid grid-cols-16 gap-1">
              {allSlots.map((slot) => {
                const icon =
                  slot.status === "active" ? "🟢" : slot.status === "revoked" ? "⚫" : "⚪"
                const title =
                  slot.status === "active"
                    ? `Slot #${slot.id}: ${slot.keyLabel || "Active"}`
                    : slot.status === "revoked"
                    ? `Slot #${slot.id}: Revoked`
                    : `Slot #${slot.id}: Available`

                return (
                  <div
                    key={slot.id}
                    className="w-6 h-6 flex items-center justify-center text-xs cursor-help"
                    title={title}
                  >
                    {icon}
                  </div>
                )
              })}
            </div>
            <div className="mt-3 text-xs text-gray-500 space-y-1">
              <p>🟢 = Active key (hover to see details)</p>
              <p>⚫ = Revoked slot (can't reuse)</p>
              <p>⚪ = Available slot</p>
            </div>
          </Card>
        )}
      </div>

      {/* Refresh All Button */}
      <Card className="p-4 bg-amber-50 border-amber-200">
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-amber-900">Refresh All Slots</h4>
              <p className="text-xs text-amber-700 mt-1">
                Use this to clear all {slotStats.revoked} revoked slots and restore 256 fresh slots.
                {activeSlots.length > 0 && (
                  <span className="font-semibold">
                    {" "}
                    ⚠️ This will also revoke all {activeSlots.length} active keys!
                  </span>
                )}
              </p>
            </div>
          </div>
          <Button variant="destructive" size="sm" onClick={handleRefreshAll} className="w-full">
            ⚠️ Refresh All Slots
          </Button>
        </div>
      </Card>
    </div>)
}
