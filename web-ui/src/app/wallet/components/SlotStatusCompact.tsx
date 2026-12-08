"use client"

import "react"
import { useEffect, useState } from "react"
import { useAccount } from "wagmi"
import "@/components/ui/button"
import "@/components/ui/badge"
import "@/components/ui/alert"
import "lucide-react"
import { useSlotStatus } from "@/shared/hooks/useSlotStatus"
import { useBrokerOperations } from "@/shared/hooks/useBrokerOperations"
import { getApiKeysForProvider } from "@/shared/utils/apiKeyStorage"
import { SlotStatusCompactView2 } from './SlotStatusCompactView2'
import { SlotStatusCompactView3 } from './SlotStatusCompactView3'
import { SlotStatusCompactView } from './SlotStatusCompactView'

interface SlotStatusCompactProps {
  /** Provider address */
  provider: string

  /** Optional refresh trigger - increment to force refresh */
  refreshTrigger?: number
}

/**
 * Compact Slot Status Component
 *
 * Shows slot usage overview and refresh all button.
 * Designed to be embedded in the Generate API Key section.
 */
export function SlotStatusCompact({ provider, refreshTrigger }: SlotStatusCompactProps) {
  const { address } = useAccount()
  const { slotStats, isLoading, error, refresh } = useSlotStatus(provider, address)
  const { revokeAllTokens } = useBrokerOperations()

  // Track expanded state
  const [isExpanded, setIsExpanded] = useState(false)

  // Track active keys reactively
  const [activeKeys, setActiveKeys] = useState(() =>
    address ? getApiKeysForProvider(provider, address) : []
  )

  // Update active keys when address, provider, or refreshTrigger changes
  useEffect(() => {
    if (address) {
      setActiveKeys(getApiKeysForProvider(provider, address))
    } else {
      setActiveKeys([])
    }
  }, [address, provider, refreshTrigger])

  // Refresh slot status when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger !== undefined) {
      refresh()
    }
  }, [refreshTrigger, refresh])

  const handleRefreshAll = async () => {
    if (activeKeys.length === 0) {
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
      const keyList = activeKeys
        .slice(0, 5)
        .map((k) => `  • ${k.label || "Unlabeled"} (Slot #${k.tokenId})`)
        .join("\n")
      const moreKeys = activeKeys.length > 5 ? `  ... and ${activeKeys.length - 5} more` : ""

      if (
        !confirm(
          `⚠️ REFRESH ALL SLOTS - CRITICAL OPERATION\n\n` +
          `This will:\n` +
          `• Revoke ALL ${activeKeys.length} active keys\n` +
          `• Clear all ${slotStats.revoked} revoked slots\n` +
          `• Restore all 256 slots\n\n` +
          `⚠️ Keys that will stop working:\n` +
          `${keyList}\n` +
          `${moreKeys}\n\n` +
          `Type "REFRESH ALL" in the next dialog to confirm.`
        )
      ) {
        return
      }

      const confirmation = prompt('Type "REFRESH ALL" to confirm:')
      if (confirmation !== "REFRESH ALL") {
        alert("Operation cancelled.")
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

  if (isLoading) {
    return <SlotStatusCompactView2 />
  }

  if (error) {
    return <SlotStatusCompactView3 error={error} />
  }

  const healthStatus =
    slotStats.usagePercent < 60 ? "healthy" : slotStats.usagePercent < 80 ? "warning" : "critical"

  const onClick2: () => void = () => setIsExpanded(!isExpanded)
  return <SlotStatusCompactView slotStats={slotStats} healthStatus={healthStatus} isExpanded={isExpanded} handleRefreshAll={handleRefreshAll} onClick2={onClick2} />
}
