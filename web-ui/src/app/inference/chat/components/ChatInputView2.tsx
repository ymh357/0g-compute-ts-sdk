"use client";

export interface ChatInputView2Props {
}

export function ChatInputView2({}: ChatInputView2Props) {
  return (<div className="p-3 sm:p-4 border-t border-border bg-card">
        <div className="flex space-x-2 sm:space-x-3 items-end">
          <div className="flex-1 h-11 bg-muted rounded-xl animate-pulse" />
          <div className="w-16 sm:w-20 h-11 bg-muted rounded-xl animate-pulse" />
        </div>
      </div>)
}
