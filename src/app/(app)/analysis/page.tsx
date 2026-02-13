import { AiFinancialCoach } from "./_components/AiFinancialCoach";
import { AiRiskAnalysis } from "./_components/AiRiskAnalysis";
import { SubscriptionAnomalies } from "./_components/SubscriptionAnomalies";


export default function AnalysisPage() {
  return (
    <div className="space-y-6">
        <AiFinancialCoach />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AiRiskAnalysis />
            <SubscriptionAnomalies />
        </div>
    </div>
  );
}
