"use client"

import "react"
import { useState } from "react"
import { useAccount } from "wagmi"
import "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import "@/components/ui/alert"
import {
  AlertCircle,
  Loader2,
  Trash2,
  Key,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Info,
  AlertTriangle,
} from "lucide-react"
import { useSlotStatus, type Slot } from "@/shared/hooks/useSlotStatus"
import { useBrokerOperations } from "@/shared/hooks/useBrokerOperations"
import { SlotManagerView2 } from './SlotManagerView2'
import { SlotManagerView3 } from './SlotManagerView3'
import { SlotManagerView } from './SlotManagerView'

interface SlotManagerProps {
  /** Provider address */
  provider: string
  /** Show create key button */
  showCreateButton?: boolean
  /** Callback when create key is clicked */
  onCreateKey?: () => void
}

/**
 * Slot Manager Component
 *
 * Visualizes the 256-slot system for API keys:
 * - 🟢 Active: Occupied by an active key
 * - ⚫ Revoked: Permanently blocked until refresh
 * - ⚪ Available: Ready for use
 */
export function SlotManager({
  provider,
  showCreateButton = false,
  onCreateKey,
}: SlotManagerProps) {
  const { address } = useAccount()
  const { slotStats, allSlots, isLoading, error, refresh } = useSlotStatus(provider, address)
  const { revokeToken, revokeAllTokens } = useBrokerOperations()

  const [revokingSlotId, setRevokingSlotId] = useState<number | null>(null)
  const [showGrid, setShowGrid] = useState(false)
  const [showRevokedList, setShowRevokedList] = useState(false)

  // Separate slots by status
  const activeSlots = allSlots.filter((s) => s.status === "active")
  const revokedSlots = allSlots.filter((s) => s.status === "revoked" && s.id !== 255)
  const availableSlots = allSlots.filter((s) => s.status === "available")

  const handleRevoke = async (slot: Slot) => {
    const label = slot.keyLabel || `Slot #${slot.id}`
    if (
      !confirm(
        `Revoke API Key?\n\n` +
        `Key: ${label}\n` +
        `Slot: #${slot.id}\n\n` +
        `⚠️ This will:\n` +
        `• Immediately invalidate this key\n` +
        `• Mark slot #${slot.id} as ⚫ (revoked)\n` +
        `• Slot #${slot.id} can't be reused until you "Refresh All"\n\n` +
        `Active keys: ${slotStats.active} → ${slotStats.active - 1}\n` +
        `Revoked slots: ${slotStats.revoked} → ${slotStats.revoked + 1}\n\n` +
        `Continue?`
      )
    ) {
      return
    }

    setRevokingSlotId(slot.id)
    try {
      await revokeToken(provider, slot.id)
      await refresh()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to revoke key"
      alert(`Error: ${errorMessage}`)
    } finally {
      setRevokingSlotId(null)
    }
  }

  const handleRefreshAll = async () => {
    if (activeSlots.length === 0) {
      if (
        !confirm(
          `Refresh All Slots?\n\n` +
          `This will clear all ${slotStats.revoked} revoked slots and restore 256 fresh slots.\n\n` +
          `Continue?`
        )
      ) {
        return
      }
    } else {
      // Has active keys - show detailed warning
      const keyList = activeSlots
        .slice(0, 5)
        .map((s) => `  • ${s.keyLabel || `Slot #${s.id}`} (Slot #${s.id})`)
        .join("\n")
      const moreKeys = activeSlots.length > 5 ? `  ... and ${activeSlots.length - 5} more` : ""

      if (
        !confirm(
          `⚠️ REFRESH ALL SLOTS - CRITICAL OPERATION\n\n` +
          `This will RESET the entire slot system:\n\n` +
          `Before:                    After:\n` +
          `🟢 Active: ${slotStats.active}        →     ⚫ All revoked\n` +
          `⚫ Revoked: ${slotStats.revoked}      →     ⚪ All cleared\n` +
          `⚪ Available: ${slotStats.available}   →     ⚪ 256 available\n\n` +
          `⚠️ ALL ${activeSlots.length} active keys will stop working:\n` +
          `${keyList}\n` +
          `${moreKeys}\n\n` +
          `Type "REFRESH ALL" in the next dialog to confirm.`
        )
      ) {
        return
      }

      const confirmation = prompt('Type "REFRESH ALL" to confirm:')
      if (confirmation !== "REFRESH ALL") {
        alert("Operation cancelled. The text did not match.")
        return
      }
    }

    try {
      await revokeAllTokens(provider)
      await refresh()
      alert("All slots refreshed successfully! You now have 256 fresh slots.")
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to refresh slots"
      alert(`Error: ${errorMessage}`)
    }
  }

  const formatDate = (dateStr: string) => {
    if (dateStr === "Never") return "Never"
    try {
      const date = new Date(dateStr)
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    } catch {
      return dateStr
    }
  }

  if (isLoading) {
    return <SlotManagerView2 />
  }

  if (error) {
    return <SlotManagerView3 error={error} />
  }

  const healthStatus =
    slotStats.usagePercent < 60 ? "healthy" : slotStats.usagePercent < 80 ? "warning" : "critical"

  const content: (import('react').JSX.Element[]) | undefined = (activeSlots.length > 0) ? (activeSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Key className="h-4 w-4 text-gray-500 flex-shrink-0" />
                    <span className="font-mono text-sm font-semibold text-gray-900">
                      Slot #{slot.id}
                    </span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      🟢 Active
                    </Badge>
                  </div>
                  {slot.keyData && (
                    <div className="text-xs text-gray-600 ml-6">
                      <p className="font-medium">{slot.keyLabel || "Unlabeled Key"}</p>
                      <p>Created: {formatDate(slot.keyData.createdAt)}</p>
                      <p>Expires: {formatDate(slot.keyData.expiresAt)}</p>
                    </div>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRevoke(slot)}
                  disabled={revokingSlotId === slot.id}
                  className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  {revokingSlotId === slot.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-1" />
                      Revoke
                    </>
                  )}
                </Button>
              </div>
            ))) : undefined
  const onClick2: (() => void) | undefined = (revokedSlots.length > 0) ? (() => setShowRevokedList(!showRevokedList)) : undefined
  const onClick3: () => void = () => setShowGrid(!showGrid)
  return <SlotManagerView slotStats={slotStats} showCreateButton={showCreateButton} onCreateKey={onCreateKey} refresh={refresh} isLoading={isLoading} healthStatus={healthStatus} activeSlots={activeSlots} revokedSlots={revokedSlots} showRevokedList={showRevokedList} showGrid={showGrid} allSlots={allSlots} handleRefreshAll={handleRefreshAll} content={content} onClick2={onClick2} onClick3={onClick3} />
}
