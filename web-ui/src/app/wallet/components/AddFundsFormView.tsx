'use client'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Info, Loader2 } from 'lucide-react'

export interface AddFundsFormViewProps {
  PRESET_AMOUNTS: { value: number; label: string; }[]
  handlePresetClick: (presetValue: number) => void
  isLoading: boolean
  selectedPreset: null | number
  amount: string
  handleCustomInput: (value: string) => void
  error: null | string
  handleSubmit: () => Promise<void>
  disabled2: boolean
}

export function AddFundsFormView({ PRESET_AMOUNTS, handlePresetClick, isLoading, selectedPreset, amount, handleCustomInput, error, handleSubmit, disabled2 }: AddFundsFormViewProps) {
  return (<Card className="bg-gray-50">
            <CardContent className="p-4">
                <h2 className="text-base font-semibold text-gray-900 mb-4">
                    Add Funds
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        {/* Quick-add preset amounts */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Quick Add
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                {PRESET_AMOUNTS.map((preset) => (
                                    <button
                                        key={preset.value}
                                        onClick={() => handlePresetClick(preset.value)}
                                        disabled={isLoading}
                                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                                            selectedPreset === preset.value
                                                ? 'bg-purple-100 border-purple-500 text-purple-700'
                                                : 'bg-white border-gray-200 text-gray-700 hover:border-purple-300 hover:bg-purple-50'
                                        } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                    >
                                        <div className="font-semibold">{preset.label}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Custom amount input */}
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                                Custom Amount
                            </label>
                            <div className="relative">
                                <Input type="number" id="amount" value={amount} onChange={(e) => handleCustomInput(e.target.value)} placeholder="Enter amount" step="0.01" min="0" className="pr-12" />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <span className="text-gray-500 text-sm">0G</span>
                                </div>
                            </div>
                        </div>

                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        <Button onClick={handleSubmit} disabled={disabled2} className="w-full bg-purple-600 hover:bg-purple-700">
                            {isLoading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                            {isLoading ? "Adding Funds..." : `Add ${amount || '0'} 0G`}
                        </Button>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-4">
                        <div className="flex items-start">
                            <Info className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-purple-800">
                                    How it works
                                </h3>
                                <ul className="mt-2 text-sm text-purple-700 space-y-1">
                                    <li>Funds are deposited to your account</li>
                                    <li>They are used automatically for AI service payments</li>
                                    <li>Unused funds can be withdrawn anytime</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>)
}
