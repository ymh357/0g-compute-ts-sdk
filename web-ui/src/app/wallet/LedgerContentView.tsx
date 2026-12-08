"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BalanceCard, AddFundsForm, WithdrawDialog, FundDistribution } from './components'
import { TransactionHistory } from './components/TransactionHistory'

export interface LedgerContentViewProps {
  activeTab: "detail" | "history" | "overview"
  setActiveTab: import('react').Dispatch<import('react').SetStateAction<"detail" | "history" | "overview">>
  isInitializing: boolean
  depositFund: (amount: number) => Promise<void>
  displayLedgerInfo: import('../../shared/providers/BrokerProvider').LedgerInfo
  handleRetrieveAll: () => Promise<void>
  handleRetrieveInference: () => Promise<void>
  handleRetrieveFineTuning: () => Promise<void>
  isRetrievingAll: boolean
  isRetrieving: { [key: string]: boolean; }
  expandedRefunds: { [key: string]: boolean; }
  toggleRefundDetails: (provider: string, type: "fine-tuning" | "inference") => Promise<void>
  refundDetails: { [key: string]: { amount: bigint; remainTime: bigint; }[]; }
  loadingRefunds: { [key: string]: boolean; }
  handleRetrieveProvider: (providerAddress: string, type: "fine-tuning" | "inference") => Promise<void>
  retrievingProviders: { [key: string]: boolean; }
  fetchRefundDetails: (provider: string, type: "fine-tuning" | "inference") => Promise<void>
  formatTime: (totalSeconds: number) => string
  transactions: import('./components/TransactionHistory').Transaction[]
  txLoading: boolean
  refreshTransactions: () => void
  explorerBaseUrl: string
  showWithdrawModal: boolean
  amount2: string
  onSuccess2: (amount: number) => void
  onWithdraw2: () => void
  onClose2: () => void
  refund2: (amount: number) => Promise<void>
  onSuccess3: (amount: number) => void
  onDeleteSuccess2: () => string
}

export function LedgerContentView({ activeTab, setActiveTab, isInitializing, depositFund, displayLedgerInfo, handleRetrieveAll, handleRetrieveInference, handleRetrieveFineTuning, isRetrievingAll, isRetrieving, expandedRefunds, toggleRefundDetails, refundDetails, loadingRefunds, handleRetrieveProvider, retrievingProviders, fetchRefundDetails, formatTime, transactions, txLoading, refreshTransactions, explorerBaseUrl, showWithdrawModal, amount2, onSuccess2, onWithdraw2, onClose2, refund2, onSuccess3, onDeleteSuccess2 }: LedgerContentViewProps) {
  return (<div className="w-full">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Account</h1>
            <p className="text-sm text-muted-foreground">Manage your balance and funds</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'overview' | 'detail' | 'history')}>
        <div className="bg-card rounded-t-xl border border-border">
          <div className="flex border-b border-border">
            <TabsList className="bg-transparent p-0 h-auto">
              <TabsTrigger value="overview" className="px-6 py-4 font-medium text-sm rounded-none border-b-2 border-transparent transition-all relative data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-card data-[state=active]:shadow-none text-muted-foreground hover:text-foreground hover:bg-secondary">
                Overview
              </TabsTrigger>
              <TabsTrigger value="detail" className="px-6 py-4 font-medium text-sm rounded-none border-b-2 border-transparent transition-all relative data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-card data-[state=active]:shadow-none text-muted-foreground hover:text-foreground hover:bg-secondary">
                Fund Distribution
              </TabsTrigger>
              <TabsTrigger value="history" className="px-6 py-4 font-medium text-sm rounded-none border-b-2 border-transparent transition-all relative data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-card data-[state=active]:shadow-none text-muted-foreground hover:text-foreground hover:bg-secondary">
                History
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="bg-card rounded-b-xl border border-border border-t-0 p-6">
            <TabsContent value="overview" className="mt-0 space-y-6">
              {/* Total Balance Section */}
              <BalanceCard title="Total Balance" amount={amount2} isLoading={isInitializing} />

              {/* Add Funds Section - Now self-contained */}
              <AddFundsForm depositFund={depositFund} onSuccess={onSuccess2} />
            </TabsContent>

            <TabsContent value="detail" className="mt-0">
              <FundDistribution ledgerInfo={displayLedgerInfo} onWithdraw={onWithdraw2} onRetrieveAll={handleRetrieveAll} onRetrieveInference={handleRetrieveInference} onRetrieveFineTuning={handleRetrieveFineTuning} isRetrievingAll={isRetrievingAll} isRetrievingInference={isRetrieving.inference || false} isRetrievingFineTuning={isRetrieving['fine-tuning'] || false} expandedRefunds={expandedRefunds} onToggleRefund={toggleRefundDetails} refundDetails={refundDetails} loadingRefunds={loadingRefunds} onRetrieveProvider={handleRetrieveProvider} retrievingProviders={retrievingProviders} onRefreshRefund={fetchRefundDetails} formatTime={formatTime} />
            </TabsContent>

            <TabsContent value="history" className="mt-0">
              <TransactionHistory transactions={transactions} isLoading={txLoading} onRefresh={refreshTransactions} explorerBaseUrl={explorerBaseUrl} />
            </TabsContent>
        </div>
      </Tabs>

      {/* Withdraw Dialog - Now self-contained */}
      <WithdrawDialog isOpen={showWithdrawModal} onClose={onClose2} availableBalance={displayLedgerInfo.availableBalance} totalBalance={displayLedgerInfo.totalBalance} lockedBalance={displayLedgerInfo.locked} refund={refund2} onSuccess={onSuccess3} onDeleteSuccess={onDeleteSuccess2} />
    </div>)
}
