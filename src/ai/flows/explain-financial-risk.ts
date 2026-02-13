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
  prompt: `You are an expert financial risk analyst. Your task is to provide a detailed explanation of a user's financial risk level based on the provided metrics.

Analyze the following financial data:
- Financial Stress Score: {{{financialStressScore}}} (on a scale where higher is worse)
- Debt-to-Income Ratio: {{{debtToIncomeRatio}}}%
- Expense Ratio: {{{expenseRatio}}}%
- Savings Rate: {{{savingsRate}}}%

Based on these metrics, determine the user's financial risk level ('Low', 'Medium', 'High', 'Critical').
Then, provide a detailed explanation including:
1.  **Reasons** for this assessment, specifically linking them to the provided metrics.
2.  **Potential Consequences** if the current financial situation continues.
3.  **Personalized Recommendations** to mitigate the identified risks and improve financial health.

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
