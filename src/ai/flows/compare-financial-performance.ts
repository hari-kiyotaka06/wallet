'use server';
/**
 * @fileOverview This file defines a Genkit flow for comparing current and previous month's financial performance.
 *
 * - compareFinancialPerformance - A function that handles the comparison of financial data.
 * - CompareFinancialPerformanceInput - The input type for the compareFinancialPerformance function.
 * - CompareFinancialPerformanceOutput - The return type for the compareFinancialPerformance function.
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

const CompareFinancialPerformanceInputSchema = z.object({
  currentMonthData: FinancialDataSchema.describe('Financial data for the current month.'),
  previousMonthData: FinancialDataSchema.describe('Financial data for the previous month.'),
});
export type CompareFinancialPerformanceInput = z.infer<typeof CompareFinancialPerformanceInputSchema>;

const CompareFinancialPerformanceOutputSchema = z.object({
  comparisonSummary: z.string().describe('A summary comparing the current and previous month.'),
  improvements: z.array(z.string()).describe('List of financial areas that have improved.'),
  declines: z.array(z.string()).describe('List of financial areas that have declined.'),
  challenges: z.array(z.string()).describe('Actionable challenges for better financial management.'),
});
export type CompareFinancialPerformanceOutput = z.infer<typeof CompareFinancialPerformanceOutputSchema>;

export async function compareFinancialPerformance(input: CompareFinancialPerformanceInput): Promise<CompareFinancialPerformanceOutput> {
  return compareFinancialPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'compareFinancialPerformancePrompt',
  input: { schema: CompareFinancialPerformanceInputSchema },
  output: { schema: CompareFinancialPerformanceOutputSchema },
  prompt: `You are an AI financial coach. Your task is to compare a user's financial performance between the current month and the previous month.
Analyze the provided financial data, highlight improvements and declines in specific categories, and provide actionable challenges.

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
2. A list of specific improvements, if any (e.g., 'Reduced food spending by $X').
3. A list of specific declines, if any (e.g., 'Increased entertainment spending by $Y').
4. A list of 3-5 actionable challenges for the user to improve their finances in the coming month.`,
});

const compareFinancialPerformanceFlow = ai.defineFlow(
  {
    name: 'compareFinancialPerformanceFlow',
    inputSchema: CompareFinancialPerformanceInputSchema,
    outputSchema: CompareFinancialPerformanceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
