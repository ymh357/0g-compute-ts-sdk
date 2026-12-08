'use client'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, RefreshCw, ChevronDown, ChevronUp, Filter } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface TransactionHistoryViewProps {
  isExpanded: boolean
  filterOptions: { value: "all" | import('./TransactionHistory').TransactionType; label: string; }[]
  filter: "all" | import('./TransactionHistory').TransactionType
  setFilter: import('react').Dispatch<import('react').SetStateAction<"all" | import('./TransactionHistory').TransactionType>>
  onRefresh: (() => void) | undefined
  isLoading: boolean
  filteredTransactions: import('./TransactionHistory').Transaction[]
  onClick2: () => void
  onClick3: (() => void) | undefined
  content3: ((import('react').JSX.Element | null)[]) | undefined
}

export function TransactionHistoryView({ isExpanded, filterOptions, filter, setFilter, onRefresh, isLoading, filteredTransactions, onClick2, onClick3, content3 }: TransactionHistoryViewProps) {
  return (<TooltipProvider>
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <button onClick={onClick2} className="flex items-center gap-2 hover:text-purple-600 transition-colors">
                            <CardTitle className="text-base">Transaction History</CardTitle>
                            {isExpanded ? (
                                <ChevronUp className="h-4 w-4" />
                            ) : (
                                <ChevronDown className="h-4 w-4" />
                            )}
                        </button>

                        <div className="flex items-center gap-2">
                            {/* Filter Dropdown */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="h-8">
                                        <Filter className="h-3.5 w-3.5 mr-1.5" />
                                        {filterOptions.find(f => f.value === filter)?.label}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    {filterOptions.map(option => (
                                        <DropdownMenuItem
                                            key={option.value}
                                            onClick={() => setFilter(option.value)}
                                            className={cn(
                                                filter === option.value && 'bg-purple-50 text-purple-600'
                                            )}
                                        >
                                            {option.label}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Refresh Button */}
                            {onRefresh && (
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0"
                                            onClick={onRefresh}
                                            disabled={isLoading}
                                        >
                                            <RefreshCw className={cn(
                                                "h-4 w-4",
                                                isLoading && "animate-spin"
                                            )} />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Refresh transactions</p>
                                    </TooltipContent>
                                </Tooltip>
                            )}
                        </div>
                    </div>
                </CardHeader>

                {isExpanded && <CardContent className="pt-0">
                        {isLoading ? <div className="flex items-center justify-center py-8 text-gray-500">
                                <RefreshCw className="h-5 w-5 animate-spin mr-2" />
                                Loading transactions...
                            </div> : filteredTransactions.length === 0 ? <div className="text-center py-8 text-gray-500">
                                <Clock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                                <p className="text-sm">No transactions found</p>
                                {filter !== 'all' && <Button variant="link" size="sm" onClick={onClick3} className="mt-2">
                                        Show all transactions
                                    </Button>}
                            </div> : <div className="space-y-4 max-h-96 overflow-y-auto">
                                {content3}
                            </div>}
                    </CardContent>}
            </Card>
        </TooltipProvider>)
}
