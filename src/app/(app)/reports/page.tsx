import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FinancialReportTable } from "./_components/FinancialReportTable";

export default function ReportsPage() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Financial Report</CardTitle>
            <CardDescription>A comparison of your financial data between this month and the last.</CardDescription>
        </CardHeader>
        <CardContent>
            <FinancialReportTable />
        </CardContent>
    </Card>
  );
}
