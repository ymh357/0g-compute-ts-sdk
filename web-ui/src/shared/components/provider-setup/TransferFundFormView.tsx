"use client"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle2, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { MINIMUM_DEPOSITS } from "@/shared/constants/limits"
import { Alert, AlertDescription } from "@/components/ui/alert"

export interface TransferFundFormViewProps {
  amount: string
  isLoading: boolean
  handleMaxClick: () => void
  handleTransfer: () => Promise<void>
  ledgerInfo: import('../../providers/BrokerProvider').LedgerInfo | null
  success: boolean
  successAmount: string
  error: null | string
  onChange2: (e: import('react').ChangeEvent<HTMLInputElement, HTMLInputElement>) => void
  content: (string) | undefined
}

export function TransferFundFormView({ amount, isLoading, handleMaxClick, handleTransfer, ledgerInfo, success, successAmount, error, onChange2, content }: TransferFundFormViewProps) {
  return (<div className="space-y-3">
      {/* Transfer Input */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input type="number" placeholder="Amount" value={amount} onChange={onChange2} disabled={isLoading} min="0" step="0.000001" className="pr-24" />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2">
            <button type="button" onClick={handleMaxClick} disabled={isLoading} className="text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50 font-semibold px-1.5 py-0.5 rounded transition-colors disabled:opacity-50">
              Max
            </button>
            <span className="text-gray-400 text-sm">|</span>
            <span className="text-gray-500 text-sm font-medium">0G</span>
          </div>
        </div>
        <Button onClick={handleTransfer} disabled={isLoading || !amount} className="bg-purple-600 hover:bg-purple-700 text-white">
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Transferring...
            </>
          ) : (
            "Transfer"
          )}
        </Button>
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-4 w-4 text-gray-500 flex-shrink-0" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs">This provider has been verified by 0G, but requires your acknowledgment to proceed. Initiating this transfer will automatically mark the provider as trusted. If you have concerns, please check manually using the 'Verify Provider' button above</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Balance Info */}
      <p className="text-xs text-gray-500">
        Available for Transfer: {ledgerInfo ? <span className="font-semibold text-gray-900">{content} 0G</span> : <span>Loading...</span>}
        {' '}(<a href="/wallet" className="text-purple-500 hover:text-purple-700 hover:underline" title="Go to ledger page to view details and deposit funds">
          view details and deposit in account page
        </a>)
      </p>

      {/* Minimum balance info */}
      <p className="text-xs text-amber-600">
        Minimum: {MINIMUM_DEPOSITS.TOPUP_PROVIDER} 0G required per provider for stable service response
      </p>

      {/* Success Message */}
      {success && (
        <Alert className="bg-purple-50 border-purple-200">
          <CheckCircle2 className="h-4 w-4 text-purple-600" />
          <AlertDescription className="text-xs text-purple-800">
            Successfully transferred {successAmount} 0G to provider
          </AlertDescription>
        </Alert>
      )}

      {/* Error Message */}
      {error && (
        <Alert className="bg-red-50 border-red-200">
          <AlertDescription className="text-xs text-red-800">
            {error}
          </AlertDescription>
        </Alert>
      )}
    </div>)
}
