'use server';
/**
 * @fileOverview This file defines a Genkit flow for an AI financial coach to analyze and provide feedback on monthly financial performance.
 *
 * - aiFinancialCoachFeedback - A function that handles the financial performance analysis and feedback process.
 * - AIFinancialCoachFeedbackInput - The input type for the aiFinancialCoachFeedback function.
 * - AIFinancialCoachFeedbackOutput - The return type for the aiFinancialCoachFeedback function.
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

const AIFinancialCoachFeedbackInputSchema = z.object({
  currentMonthData: FinancialDataSchema.describe('Financial data for the current month.'),
  previousMonthData: FinancialDataSchema.describe('Financial data for the previous month.'),
});
export type AIFinancialCoachFeedbackInput = z.infer<typeof AIFinancialCoachFeedbackInputSchema>;

const AIFinancialCoachFeedbackOutputSchema = z.object({
  comparisonSummary: z.string().describe('A summary comparing the current and previous month\'s financial performance.'),
  improvements: z.array(z.string()).describe('List of financial areas that have shown improvement.'),
  declines: z.array(z.string()).describe('List of financial areas that have shown decline.'),
  challenges: z.array(z.string()).describe('Actionable challenges for the user to better manage their finances in the coming month.'),
});
export type AIFinancialCoachFeedbackOutput = z.infer<typeof AIFinancialCoachFeedbackOutputSchema>;

export async function aiFinancialCoachFeedback(input: AIFinancialCoachFeedbackInput): Promise<AIFinancialCoachFeedbackOutput> {
  return aiFinancialCoachFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFinancialCoachFeedbackPrompt',
  input: { schema: AIFinancialCoachFeedbackInputSchema },
  output: { schema: AIFinancialCoachFeedbackOutputSchema },
  prompt: `You are an AI financial coach. Your task is to analyze a user's financial performance between the current month and the previous month.
Provide personalized insights, highlight improvements and declines in specific categories, and suggest actionable challenges for better financial management.

Previous Month's Financial Data:
Income: {{{previousMonthData.income}}}
Rent: {{{previousMonthData.rent}}}
Food: {{{previousMonthData.food}}}
Transport: {{{previousMonthData.transport}}}
Entertainment: {{{previousMonthData.entertainment}}}
EMIs: {{{previousMonthData.emis}}}
Credit Card Usage: {{{previousMonthData.creditCardUsage}}}
Savings: {{{previousMonthData.savings}}}

Current Month's Financial Data:
Income: {{{currentMonthData.income}}}
Rent: {{{currentMonthData.rent}}}
Food: {{{currentMonthData.food}}}
Transport: {{{currentMonthData.transport}}}
Entertainment: {{{currentMonthData.entertainment}}}
EMIs: {{{currentMonthData.emis}}}
Credit Card Usage: {{{currentMonthData.creditCardUsage}}}
Savings: {{{currentMonthData.savings}}}

Based on this data, provide:
1. A concise comparison summary.
2. A list of specific improvements, if any (e.g., 'Reduced food spending by $X' or 'Increased savings by $Y').
3. A list of specific declines, if any (e.g., 'Increased entertainment spending by $Z' or 'Decreased income by $W').
4. A list of 3-5 actionable challenges for the user to improve their financial health in the coming month.

Ensure the output is a JSON object conforming to the following schema:
{{json-schema-description AIFinancialCoachFeedbackOutputSchema}}`,
});

const aiFinancialCoachFeedbackFlow = ai.defineFlow(
  {
    name: 'aiFinancialCoachFeedbackFlow',
    inputSchema: AIFinancialCoachFeedbackInputSchema,
    outputSchema: AIFinancialCoachFeedbackOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a valid response from the AI model.');
    }
    return output;
  }
);
