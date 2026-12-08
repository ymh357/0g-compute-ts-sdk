'use client'

import { useState, useEffect } from 'react'
import '@/components/ui/dialog'
import '@/components/ui/input'
import '@/components/ui/button'
import '@/components/ui/alert'
import 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { formatNumber } from '@/shared/utils/formatNumber'
import { WithdrawDialogView } from './WithdrawDialogView'

interface WithdrawDialogProps {
    isOpen: boolean
    onClose: () => void
    availableBalance: string
    totalBalance: string
    lockedBalance: string
    refund: (amount: number) => Promise<void>
    onSuccess?: (amount: number) => void
    onDeleteSuccess?: () => void
}

export function WithdrawDialog({
    isOpen,
    onClose,
    availableBalance,
    totalBalance,
    lockedBalance,
    refund,
    onSuccess,
    onDeleteSuccess,
}: WithdrawDialogProps) {
    const [withdrawAmount, setWithdrawAmount] = useState('')
    const [isWithdrawing, setIsWithdrawing] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const { toast } = useToast()

    // Reset state when dialog closes
    useEffect(() => {
        if (!isOpen) {
            setWithdrawAmount('')
            setError(null)
            setShowDeleteConfirm(false)
        }
    }, [isOpen])

    const availableAmount = parseFloat(availableBalance)
    const totalAmount = parseFloat(totalBalance)
    const lockedAmount = parseFloat(lockedBalance)
    const maxWithdrawable = Math.max(0, Math.min(availableAmount, totalAmount - 3))
    const canDeleteAccount = lockedAmount === 0

    const handleWithdraw = async () => {
        if (!withdrawAmount) return

        const amount = parseFloat(withdrawAmount)

        if (amount <= 0) {
            setError("Amount must be greater than 0")
            return
        }

        if (amount > maxWithdrawable) {
            setError("Total balance must remain at least 3 0G")
            return
        }

        setIsWithdrawing(true)
        setError(null)

        try {
            await refund(amount)
            setWithdrawAmount('')
            onClose()
            toast({
                title: "Withdrawal Successful",
                description: `Successfully withdrew ${formatNumber(amount.toString())} 0G to your wallet.`,
            })
            onSuccess?.(amount)
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to withdraw'
            setError(errorMessage)
        } finally {
            setIsWithdrawing(false)
        }
    }

    const handleDeleteAccount = async () => {
        if (!canDeleteAccount || availableAmount <= 0) return

        setIsDeleting(true)
        setError(null)

        try {
            await refund(availableAmount)
            setShowDeleteConfirm(false)
            onClose()
            toast({
                title: "Account Deleted",
                description: "All funds have been withdrawn and your account has been deleted.",
            })
            onDeleteSuccess?.()
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to withdraw all funds'
            setError(errorMessage)
        } finally {
            setIsDeleting(false)
        }
    }

    const handleDeleteClick = () => {
        if (!canDeleteAccount || availableAmount <= 0) return
        setShowDeleteConfirm(true)
    }

    const onOpenChange2: (open: boolean) => false | void = (open) => !open && onClose()
    const content: string = formatNumber(availableBalance, 'full')
    const content2: string = formatNumber(maxWithdrawable.toString(), 'full')
    const disabled2: boolean = !withdrawAmount || isWithdrawing || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > maxWithdrawable
    const content3: (string) | undefined = (!canDeleteAccount) ? (formatNumber(lockedBalance)) : undefined
    const content4: string = formatNumber(availableBalance, 'full')
    const onClick2: () => void = () => setShowDeleteConfirm(false)
    return <WithdrawDialogView isOpen={isOpen} withdrawAmount={withdrawAmount} setWithdrawAmount={setWithdrawAmount} maxWithdrawable={maxWithdrawable} error={error} onClose={onClose} handleWithdraw={handleWithdraw} isWithdrawing={isWithdrawing} canDeleteAccount={canDeleteAccount} handleDeleteClick={handleDeleteClick} isDeleting={isDeleting} availableAmount={availableAmount} showDeleteConfirm={showDeleteConfirm} setShowDeleteConfirm={setShowDeleteConfirm} handleDeleteAccount={handleDeleteAccount} onOpenChange2={onOpenChange2} content={content} content2={content2} disabled2={disabled2} content3={content3} content4={content4} onClick2={onClick2} />
}
