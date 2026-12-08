import ReactMarkdown from 'react-markdown'

export interface ChatMessageViewProps {
  message: import('../../../../shared/index').Message
  content2: (string) | undefined
  content3: (import('react').JSX.Element | null) | undefined
  condition: (boolean) | undefined
  onClick2: (() => undefined | void) | undefined
  condition2: (boolean) | undefined
  onClick3: (() => undefined | void) | undefined
  condition3: (boolean) | undefined
  onClick4: (() => undefined | void) | undefined
  onClick5: (() => undefined | void) | undefined
}

export function ChatMessageView({ message, content2, content3, condition, onClick2, condition2, onClick3, condition3, onClick4, onClick5 }: ChatMessageViewProps) {
  return (<div className={`flex ${
        message.role === "user" ? "justify-end" : "justify-start"
      } mb-4`}>
      <div className={`max-w-[85%] sm:max-w-[70%] p-3 rounded-lg ${
          message.role === "user"
            ? "bg-purple-600 text-white"
            : "bg-gray-100 text-gray-900"
        }`}>
        <ReactMarkdown>
          {message.content}
        </ReactMarkdown>
        
        {message.role === "assistant" && <div className="mt-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-500 whitespace-nowrap">
                {content2}
              </span>
              
              {content3}
            </div>
            
            {/* Verification Controls */}
            <div className="flex flex-wrap gap-1 mt-2">
              {condition && <button onClick={onClick2} className="px-2 py-1 text-xs bg-purple-500 text-white rounded hover:bg-purple-600">
                  Verify
                </button>}
              
              {condition2 && <button onClick={onClick3} className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600">
                  Acknowledge
                </button>}
              
              {condition3 && <>
                  <button onClick={onClick4} className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600">
                    Dispute
                  </button>
                  <button onClick={onClick5} className="px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600">
                    Withdraw Fee
                  </button>
                </>}
            </div>
          </div>}
      </div>
    </div>)
}
