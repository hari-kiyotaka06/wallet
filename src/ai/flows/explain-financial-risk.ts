'use server';
/**
 * @fileOverview An AI agent that explains financial risk based on provided metrics.
 *
 * - explainFinancialRisk - A function that handles the financial risk explanation process.
 * - ExplainFinancialRiskInput - The input type for the explainFinancialRisk function.
 * - ExplainFinancialRiskOutput - The return type for the explainFinancialRisk function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FinancialDataSchema = z.object({
  income: z.number().describe('Total income for the month.'),
  rent: z.number().describe('Rent expense for the month.'),
  food: z.number().describe('Food expense for the month.'),
  transport: z.number().describe('Transport expense for the month.'),
  entertainment: z.number().describe('Entertainment expense for the month.'),
  emis: z.number().describe('EMI (Equated Monthly Installment) expenses for the month.'),
  creditCardUsage: z.number().describe('Credit card usage for the month.'),
  savings: z.number().describe('Total savings for the month.'),
});

const TransactionSchema = z.object({
    id: z.string().describe("Transaction ID"),
    date: z.string().describe("Date of the transaction"),
    name: z.string().describe("Name or description of the transaction"),
    category: z.enum(Object.keys(FinancialDataSchema.shape) as [string, ...string[]]).describe("Category of the transaction"),
    amount: z.number().describe("Amount of the transaction"),
});

const ExplainFinancialRiskInputSchema = z.object({
  financialStressScore: z
    .number()
    .describe('A score indicating financial stress, where higher is worse.'),
  debtToIncomeRatio: z
    .number()
    .describe('The user\s debt-to-income ratio as a percentage.'),
  expenseRatio: z
    .number()
    .describe('The user\s total expenses as a percentage of income.'),
  savingsRate: z
    .number()
    .describe('The user\s savings as a percentage of income.'),
  currentMonthData: FinancialDataSchema.describe("The user's financial data for the current month."),
  transactions: z.array(TransactionSchema).describe("A list of recent transactions."),
});
export type ExplainFinancialRiskInput = z.infer<
  typeof ExplainFinancialRiskInputSchema
>;

const ExplainFinancialRiskOutputSchema = z.object({
  riskLevel: z
    .enum(['Low', 'Medium', 'High', 'Critical'])
    .describe('The overall financial risk level.'),
  reasons: z
    .array(z.string())
    .describe('A list of reasons for the assessed risk level.'),
  potentialConsequences: z
    .array(z.string())
    .describe('A list of potential consequences if the financial situation persists.'),
  recommendations: z
    .array(z.string())
    .describe('A list of personalized recommendations to mitigate risks.'),
});
export type ExplainFinancialRiskOutput = z.infer<
  typeof ExplainFinancialRiskOutputSchema
>;

export async function explainFinancialRisk(
  input: ExplainFinancialRiskInput
): Promise<ExplainFinancialRiskOutput> {
  return explainFinancialRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainFinancialRiskPrompt',
  input: { schema: ExplainFinancialRiskInputSchema },
  output: { schema: ExplainFinancialRiskOutputSchema },
  prompt: `You are an expert financial risk analyst. Your task is to provide a detailed explanation of a user's financial risk level based on the provided metrics, financial data, and transactions.

Analyze the following financial data:
- Financial Stress Score: {{{financialStressScore}}} (on a scale where higher is worse)
- Debt-to-Income Ratio: {{{debtToIncomeRatio}}}%
- Expense Ratio: {{{expenseRatio}}}%
- Savings Rate: {{{savingsRate}}}%

Current Month's Financial Summary:
- Income: {{{currentMonthData.income}}}
- Rent: {{{currentMonthData.rent}}}
- Food: {{{currentMonthData.food}}}
- Transport: {{{currentMonthData.transport}}}
- Entertainment: {{{currentMonthData.entertainment}}}
- EMIs: {{{currentMonthData.emis}}}
- Credit Card Usage: {{{currentMonthData.creditCardUsage}}}
- Savings: {{{currentMonthData.savings}}}

Recent Transactions:
{{#each transactions}}
- Date: {{date}}, Name: "{{name}}", Category: {{category}}, Amount: {{amount}}
{{/each}}

Based on all this data, determine the user's financial risk level ('Low', 'Medium', 'High', 'Critical').
Then, provide a detailed explanation including:
1.  **Reasons**: Provide suitable reasons for this assessment, specifically linking them to the provided metrics and transaction patterns (e.g., high spending in 'entertainment' based on transaction history, low savings rate).
2.  **Potential Consequences**: Describe the potential consequences if the current financial situation continues, especially if they exceed their budget. For example, what happens if spending continues to outpace income?
3.  **Personalized Recommendations**: Give specific, actionable recommendations to mitigate the identified risks and improve financial health, based on their specific spending habits shown in the transactions.

Ensure the output is a JSON object matching the following schema:
{{json-schema-description ExplainFinancialRiskOutputSchema}}`,
});

const explainFinancialRiskFlow = ai.defineFlow(
  {
    name: 'explainFinancialRiskFlow',
    inputSchema: ExplainFinancialRiskInputSchema,
    outputSchema: ExplainFinancialRiskOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a valid response from the AI model.');
    }
    return output;
  }
);
