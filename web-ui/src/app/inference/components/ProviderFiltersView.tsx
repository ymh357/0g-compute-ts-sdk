'use client'
import { Search, ChevronDown, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export interface ProviderFiltersViewProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  verificationFilter: import('./ProviderFilters').VerificationFilter
  VERIFICATION_OPTIONS: { value: import('./ProviderFilters').VerificationFilter; label: string; }[]
  onVerificationFilterChange: (filter: import('./ProviderFilters').VerificationFilter) => void
  hideServiceType: boolean
  onServiceTypeFilterChange: ((filter: import('./ProviderFilters').ServiceTypeFilter) => void) | undefined
  serviceTypeFilter: import('./ProviderFilters').ServiceTypeFilter
  SERVICE_TYPE_OPTIONS: { value: import('./ProviderFilters').ServiceTypeFilter; label: string; }[]
  SORT_OPTIONS: { value: import('./ProviderFilters').SortOption; label: string; }[]
  onSortChange: (sort: import('./ProviderFilters').SortOption) => void
  sortOption: import('./ProviderFilters').SortOption
  resultCount: number
  totalCount: number
  hasActiveFilters: boolean
  clearAllFilters: () => void
  onClick2: (() => void) | undefined
  content: string
  content2: (string) | undefined
  content3: string
}

export function ProviderFiltersView({ searchQuery, onSearchChange, verificationFilter, VERIFICATION_OPTIONS, onVerificationFilterChange, hideServiceType, onServiceTypeFilterChange, serviceTypeFilter, SERVICE_TYPE_OPTIONS, SORT_OPTIONS, onSortChange, sortOption, resultCount, totalCount, hasActiveFilters, clearAllFilters, onClick2, content, content2, content3 }: ProviderFiltersViewProps) {
  return (<div className="mb-4 space-y-3">
            {/* Search and filters row */}
            <div className="flex flex-col sm:flex-row gap-2">
                {/* Search input */}
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input type="text" placeholder="Search by name or address..." value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} className="pl-9 pr-9" />
                    {searchQuery && <button onClick={onClick2} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                            <X className="h-4 w-4" />
                        </button>}
                </div>

                {/* Filter dropdowns */}
                <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                    {/* Verification filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className={`min-w-[130px] justify-between ${
                                    verificationFilter !== 'all' ? 'border-purple-500 text-purple-700' : ''
                                }`}>
                                <span className="truncate">{content}</span>
                                <ChevronDown className="h-4 w-4 ml-1 flex-shrink-0" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel>Verification Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {VERIFICATION_OPTIONS.map((option) => (
                                <DropdownMenuItem
                                    key={option.value}
                                    onClick={() => onVerificationFilterChange(option.value)}
                                    className={verificationFilter === option.value ? 'bg-purple-50 text-purple-700' : ''}
                                >
                                    {option.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Service type filter */}
                    {!hideServiceType && onServiceTypeFilterChange && <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className={`min-w-[130px] justify-between ${
                                    serviceTypeFilter !== 'all' ? 'border-purple-500 text-purple-700' : ''
                                }`}>
                                <span className="truncate">{content2}</span>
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
                    </DropdownMenu>}

                    {/* Sort dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="min-w-[150px] justify-between">
                                <span className="truncate">{content3}</span>
                                <ChevronDown className="h-4 w-4 ml-1 flex-shrink-0" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel>Sort By</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {SORT_OPTIONS.map((option) => (
                                <DropdownMenuItem
                                    key={option.value}
                                    onClick={() => onSortChange(option.value)}
                                    className={sortOption === option.value ? 'bg-purple-50 text-purple-700' : ''}
                                >
                                    {option.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Results count and clear filters */}
            <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                    Showing {resultCount} of {totalCount} providers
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
