'use client'
import { Search, ChevronDown, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export interface ModelFiltersViewProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  serviceTypeFilter: import('./ModelFilters').ModelServiceTypeFilter
  SERVICE_TYPE_OPTIONS: { value: import('./ModelFilters').ModelServiceTypeFilter; label: string; }[]
  onServiceTypeFilterChange: (filter: import('./ModelFilters').ModelServiceTypeFilter) => void
  resultCount: number
  totalCount: number
  hasActiveFilters: boolean
  clearAllFilters: () => void
  onClick2: (() => void) | undefined
  content: string
}

export function ModelFiltersView({ searchQuery, onSearchChange, serviceTypeFilter, SERVICE_TYPE_OPTIONS, onServiceTypeFilterChange, resultCount, totalCount, hasActiveFilters, clearAllFilters, onClick2, content }: ModelFiltersViewProps) {
  return (<div className="mb-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
                {/* Search input */}
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input type="text" placeholder="Search models..." value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} className="pl-9 pr-9" />
                    {searchQuery && <button onClick={onClick2} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                            <X className="h-4 w-4" />
                        </button>}
                </div>

                {/* Service type filter */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className={`min-w-[140px] justify-between ${
                                serviceTypeFilter !== 'all' ? 'border-purple-500 text-purple-700' : ''
                            }`}>
                            <span className="truncate">{content}</span>
                            <ChevronDown className="h-4 w-4 ml-1 flex-shrink-0" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Service Type</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {SERVICE_TYPE_OPTIONS.map((option) => (
                            <DropdownMenuItem
                                key={option.value}
                                onClick={() => onServiceTypeFilterChange(option.value)}
                                className={serviceTypeFilter === option.value ? 'bg-purple-50 text-purple-700' : ''}
                            >
                                {option.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Results count and clear */}
            <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                    Showing {resultCount} of {totalCount} models
                </span>
                {hasActiveFilters && (
                    <button
                        onClick={clearAllFilters}
                        className="text-purple-600 hover:text-purple-800 flex items-center gap-1"
                    >
                        <X className="h-3 w-3" />
                        Clear filters
                    </button>
                )}
            </div>
        </div>)
}
