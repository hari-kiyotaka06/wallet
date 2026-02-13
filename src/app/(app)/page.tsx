import { ExpenseSuggestions } from "./_components/ExpenseSuggestions";
import { FinancialForm } from "./_components/FinancialForm";
import { FinancialStressScore } from "./_components/FinancialStressScore";
import { KeyRatios } from "./_components/KeyRatios";
import { ShadowWallet } from "./_components/ShadowWallet";
import { SpendingBreakdown } from "./_components/SpendingBreakdown";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <FinancialForm />
        <div className="lg:col-span-3 grid gap-6 md:grid-cols-1 lg:grid-cols-3">
            <FinancialStressScore />
            <KeyRatios />
            <SpendingBreakdown />
        </div>
      </div>
      <ShadowWallet />
      <ExpenseSuggestions />
    </div>
  );
}
