"use client"
import { Button } from "@/components/ui/button"
import { AlertCircle, Key, RefreshCw, ChevronUp, ChevronDown } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export interface OnChainTokensViewViewProps {
  generation: number
  activeTokens: import('../../../shared/hooks/useOnChainTokens').OnChainToken[]
  unknownTokens: import('../../../shared/hooks/useOnChainTokens').OnChainToken[]
  revokedTokens: import('../../../shared/hooks/useOnChainTokens').OnChainToken[]
  refresh: () => Promise<import('../../../shared/hooks/useOnChainTokens').OnChainToken[]>
  isLoading: false
  renderToken: (token: import('../../../shared/hooks/useOnChainTokens').OnChainToken) => import('react').JSX.Element
  showRevoked: boolean
  onClick2: (() => void) | undefined
}

export function OnChainTokensViewView({ generation, activeTokens, unknownTokens, revokedTokens, refresh, isLoading, renderToken, showRevoked, onClick2 }: OnChainTokensViewViewProps) {
  return (<div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 mt-1">
            Generation: {generation} • {activeTokens.length + unknownTokens.length} active • {revokedTokens.length} revoked
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={refresh} disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Info Alert */}
      <Alert className="bg-blue-50 border-blue-200">
        <AlertCircle className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-xs text-blue-800">
          This shows all token slots for this provider. Even if localStorage is cleared,
          you can see and revoke occupied tokens.
        </AlertDescription>
      </Alert>

      {/* Active Tokens */}
      {activeTokens.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-900">
            Active Tokens ({activeTokens.length})
          </h4>
          <div className="space-y-2">
            {activeTokens.map(renderToken)}
          </div>
        </div>
      )}

      {/* Unknown Tokens */}
      {unknownTokens.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-amber-900">
            Unknown Tokens ({unknownTokens.length})
          </h4>
          <p className="text-xs text-amber-700 mb-2">
            These tokens are not revoked on-chain but have no localStorage data.
          </p>
          <div className="space-y-2">
            {unknownTokens.map(renderToken)}
          </div>
        </div>
      )}

      {/* Revoked Tokens */}
      {revokedTokens.length > 0 && <div className="space-y-2">
          <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded" onClick={onClick2}>
            <h4 className="text-sm font-semibold text-gray-700">
              Revoked Tokens ({revokedTokens.length})
            </h4>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              {showRevoked ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
          {showRevoked && (
            <div className="space-y-2">
              {revokedTokens.map(renderToken)}
            </div>
          )}
        </div>}

      {/* Empty State */}
      {activeTokens.length === 0 && unknownTokens.length === 0 && revokedTokens.length === 0 && (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <Key className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600">No tokens found for this provider</p>
        </div>
      )}
    </div>)
}
