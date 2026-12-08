"use client";
import { Square, Info } from 'lucide-react'

export interface ChatInputViewProps {
  estimatedCost: null | number
  inputMessage: string
  isProcessing: boolean
  tokenCount: number
  handleTextareaChange: (e: import('react').ChangeEvent<HTMLTextAreaElement>) => void
  handleKeyDown: (e: import('react').KeyboardEvent<HTMLTextAreaElement>) => void
  isMobile: boolean
  isStreaming: boolean
  handleButtonClick: () => void
  content: (string) | undefined
}

export function ChatInputView({ estimatedCost, inputMessage, isProcessing, tokenCount, handleTextareaChange, handleKeyDown, isMobile, isStreaming, handleButtonClick, content }: ChatInputViewProps) {
  return (<div className="p-3 sm:p-4 border-t border-border bg-card/50 backdrop-blur-sm">
      {/* Cost estimation */}
      {estimatedCost !== null && inputMessage.trim().length > 0 && !isProcessing && <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2 px-1">
          <Info className="h-3 w-3" />
          <span>
            Est. cost: <span className="font-mono font-medium text-foreground">~{content} 0G</span>
            <span className="text-muted-foreground/70 ml-2">({tokenCount} tokens)</span>
          </span>
        </div>}
      <div className="flex space-x-2 sm:space-x-3 items-end">
        <textarea value={inputMessage} onChange={handleTextareaChange} onKeyDown={handleKeyDown} placeholder={isProcessing ? "AI is responding..." : (isMobile ? "Type your message..." : "Type your message... (Shift+Enter for new line)")} className="flex-1 px-4 py-3 border border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none overflow-y-auto disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed bg-background text-foreground transition-all duration-200" style={{ minHeight: '44px', maxHeight: '120px' }} rows={1} disabled={isProcessing && !isStreaming} />
        <button onClick={handleButtonClick} disabled={!isStreaming && (!inputMessage.trim() || isProcessing)} className={`px-3 sm:px-5 rounded-xl font-medium flex items-center justify-center space-x-1 sm:space-x-2 cursor-pointer transition-all duration-200 text-sm h-11 shadow-md ${
            isStreaming
              ? 'bg-destructive hover:bg-destructive/90 text-white'
              : 'bg-gradient-brand hover:shadow-glow disabled:opacity-50 text-white'
          }`} title={isStreaming ? "Stop generation" : (isProcessing ? "Loading..." : "Send message")}>
          {isStreaming ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">Stop</span>
            </>
          ) : isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              <span className="hidden sm:inline">Send</span>
            </>
          ) : (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
              <span className="hidden sm:inline">Send</span>
            </>
          )}
        </button>
      </div>
    </div>)
}
