"use client";
import { Copy, Check } from "lucide-react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

export interface CodeBlockViewProps {
  language: string
  handleCopy: () => Promise<void>
  copied: boolean
  codeContent: string
}

export function CodeBlockView({ language, handleCopy, copied, codeContent }: CodeBlockViewProps) {
  return (<div className="relative group my-3 max-w-full">
      <div className="absolute top-0 right-0 flex items-center gap-2 px-2 py-1 rounded-bl-md rounded-tr-md bg-gray-800 text-gray-400 text-xs z-10">
        {language && <span className="uppercase font-medium">{language}</span>}
        <button onClick={handleCopy} className="p-1 hover:bg-gray-700 rounded transition-colors" title={copied ? "Copied!" : "Copy code"}>
          {copied ? (
            <Check className="w-3.5 h-3.5 text-green-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
      <SyntaxHighlighter style={oneDark} language={language || "text"} PreTag="div" wrapLongLines={true} customStyle={{
          margin: 0,
          borderRadius: "0.375rem",
          padding: "1rem",
          paddingTop: "2rem",
          fontSize: "0.75rem",
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
        }} codeTagProps={{
          style: {
            fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Monaco, Consolas, monospace",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
          },
        }}>
        {codeContent}
      </SyntaxHighlighter>
    </div>)
}
