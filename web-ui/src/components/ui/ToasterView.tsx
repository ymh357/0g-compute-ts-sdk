"use client"
import { ToastProvider, ToastViewport } from "@/components/ui/toast"

export interface ToasterViewProps {
  content: import('react').JSX.Element[]
}

export function ToasterView({ content }: ToasterViewProps) {
  return (<ToastProvider>
      {content}
      <ToastViewport />
    </ToastProvider>)
}
