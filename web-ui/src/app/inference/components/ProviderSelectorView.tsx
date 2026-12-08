
export interface ProviderSelectorViewProps {
  dropdownRef: import('react').RefObject<HTMLDivElement | null>
  disabled: boolean
  selectedProvider: import('../../../shared/index').Provider | null
  isLoadingHealth: boolean
  isDropdownOpen: boolean
  providers: import('../../../shared/index').Provider[]
  onClick2: () => false | void
  content: (import('react').JSX.Element) | undefined
  condition: (boolean) | undefined
  content2: (string) | undefined
  content3: (string) | undefined
  content4: (import('react').JSX.Element[]) | undefined
}

export function ProviderSelectorView({ dropdownRef, disabled, selectedProvider, isLoadingHealth, isDropdownOpen, providers, onClick2, content, condition, content2, content3, content4 }: ProviderSelectorViewProps) {
  return (<div className="relative mb-4" ref={dropdownRef}>
            <button onClick={onClick2} disabled={disabled} className={`w-full p-3 border border-gray-300 rounded-lg text-left flex items-center justify-between ${
                    disabled
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white hover:border-gray-400 focus:outline-none focus:ring-1 focus:ring-purple-500'
                }`}>
                <div className="flex-1 min-w-0">
                    {selectedProvider ? <div>
                            <div className="font-medium text-gray-900 truncate flex items-center gap-1.5">
                                {selectedProvider.name}
                                {isLoadingHealth ? <div className="w-2 h-2 rounded-full flex-shrink-0 bg-gray-300 animate-pulse" /> : content}
                            </div>
                            <div className="text-xs text-gray-500 mt-0.5 flex items-center space-x-4">
                                <span>
                                    {selectedProvider.model.includes('/')
                                        ? selectedProvider.model
                                              .split('/')
                                              .slice(1)
                                              .join('/')
                                        : selectedProvider.model}
                                </span>
                                <span className="flex items-center space-x-1">
                                    <span>🔒</span>
                                    <span>
                                        {selectedProvider.verifiability}
                                    </span>
                                    {condition && <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-purple-100 text-purple-700">
                                            0G
                                        </span>}
                                </span>
                                {selectedProvider.inputPrice &&
                                    selectedProvider.outputPrice && <span className="text-green-600 font-medium">
                                            {content2}
                                            /
                                            {content3}{' '}
                                            0G per 1M tokens
                                        </span>}
                            </div>
                        </div> : <div className="text-gray-500">
                            Select a provider...
                        </div>}
                </div>

                <div className="flex items-center ml-2">
                    {disabled && (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-purple-600 mr-2"></div>
                    )}
                    <svg className={`w-4 h-4 text-gray-400 transition-transform ${
                            isDropdownOpen ? 'rotate-180' : ''
                        }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </button>

            {isDropdownOpen && !disabled && <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                    {providers.length === 0 ? <div className="p-4 text-center text-gray-500">
                            No providers available
                        </div> : content4}
                </div>}
        </div>)
}
