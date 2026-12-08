'use client'
import { TooltipProvider } from '@/components/ui/tooltip'
import { StateDisplay, NoticeBar } from '@/components/ui/state-display'
import { Button } from '@/components/ui/button'
import { Cpu, ArrowLeft } from 'lucide-react'
import { ProviderFilters } from './ProviderFilters'
import { ModelFilters } from './ModelFilters'
import { ModelCard } from './ModelCard'
import { BuildDrawer } from './BuildDrawer'

export interface OptimizedInferencePageViewProps {
  hasError: "" | boolean | null
  isLoading: boolean
  selectedModel: null | string
  handleBackToModels: () => void
  selectedModelDisplayName: string
  selectedModelProviders: import('../../../shared/index').Provider[]
  providerSearchQuery: string
  setProviderSearchQuery: import('react').Dispatch<import('react').SetStateAction<string>>
  verificationFilter: import('./ProviderFilters').VerificationFilter
  setVerificationFilter: import('react').Dispatch<import('react').SetStateAction<import('./ProviderFilters').VerificationFilter>>
  sortOption: import('./ProviderFilters').SortOption
  setSortOption: import('react').Dispatch<import('react').SetStateAction<import('./ProviderFilters').SortOption>>
  filteredAndSortedProviders: import('../../../shared/index').Provider[]
  modelSearchQuery: string
  setModelSearchQuery: import('react').Dispatch<import('react').SetStateAction<string>>
  modelServiceTypeFilter: import('./ModelFilters').ModelServiceTypeFilter
  setModelServiceTypeFilter: import('react').Dispatch<import('react').SetStateAction<import('./ModelFilters').ModelServiceTypeFilter>>
  filteredModels: import('../../../shared/index').ModelSummary[]
  allModelSummaries: import('../../../shared/index').ModelSummary[]
  handleModelClick: (model: import('../../../shared/index').ModelSummary) => void
  allProviders: import('../../../shared/index').Provider[]
  selectedProviderForBuild: import('../../../shared/index').Provider | null
  isDrawerOpen: boolean
  handleCloseDrawer: () => void
  content: (import('react').JSX.Element[]) | undefined
}

export function OptimizedInferencePageView({ hasError, isLoading, selectedModel, handleBackToModels, selectedModelDisplayName, selectedModelProviders, providerSearchQuery, setProviderSearchQuery, verificationFilter, setVerificationFilter, sortOption, setSortOption, filteredAndSortedProviders, modelSearchQuery, setModelSearchQuery, modelServiceTypeFilter, setModelServiceTypeFilter, filteredModels, allModelSummaries, handleModelClick, allProviders, selectedProviderForBuild, isDrawerOpen, handleCloseDrawer, content }: OptimizedInferencePageViewProps) {
  return (<TooltipProvider>
            <div className="w-full">
                {/* Error notice */}
                {hasError && (
                    <NoticeBar
                        variant="warning"
                        title="Notice"
                        description="Failed to fetch live provider data. Showing fallback providers."
                    />
                )}

                {/* Loading state */}
                {isLoading ? <StateDisplay type="loading" /> : selectedModel ? <>
                        {/* Breadcrumb / Back navigation */}
                        <div className="mb-6">
                            <Button variant="ghost" size="sm" className="mb-3 -ml-2 text-muted-foreground hover:text-foreground" onClick={handleBackToModels}>
                                <ArrowLeft className="h-4 w-4 mr-1.5" />
                                All Models
                            </Button>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
                                    <Cpu className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-semibold text-foreground">
                                        {selectedModelDisplayName}
                                    </h1>
                                    <p className="text-sm text-muted-foreground">
                                        {selectedModelProviders.length} provider{selectedModelProviders.length !== 1 ? 's' : ''} available
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Provider filters (without service type since already filtered by model) */}
                        <ProviderFilters searchQuery={providerSearchQuery} onSearchChange={setProviderSearchQuery} verificationFilter={verificationFilter} onVerificationFilterChange={setVerificationFilter} hideServiceType sortOption={sortOption} onSortChange={setSortOption} resultCount={filteredAndSortedProviders.length} totalCount={selectedModelProviders.length} />

                        {/* Provider cards grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {content}
                        </div>

                        {/* Empty state */}
                        {filteredAndSortedProviders.length === 0 && selectedModelProviders.length > 0 && (
                            <StateDisplay
                                type="empty"
                                title="No Matching Providers"
                                description="No providers match your search or filter criteria. Try adjusting your filters."
                            />
                        )}

                        {selectedModelProviders.length === 0 && (
                            <StateDisplay
                                type="empty"
                                title="No Providers Found"
                                description="No providers are currently offering this model. Try going back to browse other models."
                            />
                        )}
                    </> : <>
                        {/* Header */}
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
                                    <Cpu className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-semibold text-foreground">AI Models</h1>
                                    <p className="text-sm text-muted-foreground">
                                        Browse available models and choose a provider
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Model filters */}
                        <ModelFilters searchQuery={modelSearchQuery} onSearchChange={setModelSearchQuery} serviceTypeFilter={modelServiceTypeFilter} onServiceTypeFilterChange={setModelServiceTypeFilter} resultCount={filteredModels.length} totalCount={allModelSummaries.length} />

                        {/* Model cards grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {filteredModels.map((model) => (
                                <ModelCard
                                    key={model.model}
                                    model={model}
                                    onClick={handleModelClick}
                                />
                            ))}
                        </div>

                        {/* Empty states */}
                        {filteredModels.length === 0 && allModelSummaries.length > 0 && (
                            <StateDisplay
                                type="empty"
                                title="No Matching Models"
                                description="No models match your search or filter criteria. Try adjusting your filters."
                            />
                        )}

                        {allProviders.length === 0 && !isLoading && (
                            <StateDisplay
                                type="empty"
                                title="No Models Available"
                                description="There are currently no AI models available. Please try again later."
                            />
                        )}
                    </>}

                {/* Build drawer */}
                <BuildDrawer provider={selectedProviderForBuild} isOpen={isDrawerOpen} onClose={handleCloseDrawer} />
            </div>
        </TooltipProvider>)
}
