'use client'
import { Clock } from 'lucide-react'

export interface TransactionIconViewProps {
}

export function TransactionIconView({}: TransactionIconViewProps) {
  return (<Clock className="h-5 w-5 text-purple-600" />)
}
