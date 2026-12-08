"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export interface DepositModalViewProps {
  open: boolean
  presets: readonly [{ readonly value: 0.1; readonly label: "0.1 0G"; }, { readonly value: 1; readonly label: "1 0G"; }, { readonly value: 5; readonly label: "5 0G"; }, { readonly value: 10; readonly label: "10 0G"; }] | readonly [{ readonly value: 3; readonly label: "3 0G"; }, { readonly value: 10; readonly label: "10 0G"; }, { readonly value: 25; readonly label: "25 0G"; }, { readonly value: 50; readonly label: "50 0G"; }]
  handlePresetClick: (value: number) => void
  isLoading: boolean
  selectedPreset: null | number
  minimumDeposit: 0.1 | 3
  customAmount: string
  handleCustomInput: (value: string) => void
  walletBalance: number
  isOverBalance: boolean
  error: null | string
  onCancel: () => void
  handleDeposit: () => Promise<void>
  isValid: boolean
  depositAmount: number
  onOpenChange2: (v: boolean) => false | void
}

export function DepositModalView({ open, presets, handlePresetClick, isLoading, selectedPreset, minimumDeposit, customAmount, handleCustomInput, walletBalance, isOverBalance, error, onCancel, handleDeposit, isValid, depositAmount, onOpenChange2 }: DepositModalViewProps) {
  return (<Dialog open={open} onOpenChange={onOpenChange2}>
      <DialogContent className="sm:max-w-[380px]">
        <DialogHeader>
          <DialogTitle>Deposit Funds</DialogTitle>
          <DialogDescription>
            A deposit is required to use AI inference services.
          </DialogDescription>
        </DialogHeader>

        {/* Preset amounts */}
        <div className="grid grid-cols-2 gap-2">
          {presets.map((preset) => (
            <button
              key={preset.value}
              onClick={() => handlePresetClick(preset.value)}
              disabled={isLoading}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                selectedPreset === preset.value
                  ? "bg-purple-100 border-purple-500 text-purple-700"
                  : "bg-white border-gray-200 text-gray-700 hover:border-purple-300 hover:bg-purple-50"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Custom Amount
          </label>
          <div className="relative">
            <Input type="number" min={minimumDeposit} step="0.1" value={customAmount} onChange={(e) => handleCustomInput(e.target.value)} disabled={isLoading} className="pr-10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" placeholder={`Min ${minimumDeposit}`} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
              0G
            </span>
          </div>
          <div className="mt-1 flex justify-between items-center text-xs">
            <span className="text-gray-500">Minimum: {minimumDeposit} 0G</span>
            <span className="text-gray-600">
              Wallet: {walletBalance.toFixed(4)} 0G
            </span>
          </div>
          {isOverBalance && (
            <p className="mt-1 text-xs text-red-600">
              Insufficient wallet balance
            </p>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-xs text-red-700">{error}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleDeposit} disabled={!isValid || isLoading}>
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Depositing...
              </>
            ) : (
              `Deposit ${isValid ? depositAmount : ""} 0G`
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>)
}
