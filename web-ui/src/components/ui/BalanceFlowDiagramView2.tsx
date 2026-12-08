'use client'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ArrowDown, Wallet, Coins, Users } from 'lucide-react'

export interface BalanceFlowDiagramView2Props {
  className: string | undefined
}

export function BalanceFlowDiagramView2({ className }: BalanceFlowDiagramView2Props) {
  return (<div className={cn("flex items-center justify-center gap-2 text-xs text-gray-500", className)}>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="flex items-center gap-1 cursor-help">
                                <Wallet className="h-3 w-3" />
                                <span>Wallet</span>
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Your connected wallet</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
                <ArrowDown className="h-3 w-3 text-green-500" />
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="flex items-center gap-1 cursor-help">
                                <Coins className="h-3 w-3" />
                                <span>Available</span>
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Funds ready to use or withdraw</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
                <ArrowDown className="h-3 w-3 text-green-500" />
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="flex items-center gap-1 cursor-help">
                                <Users className="h-3 w-3" />
                                <span>Providers</span>
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Funds allocated to AI providers</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>)
}
