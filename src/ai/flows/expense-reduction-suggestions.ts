'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized expense reduction suggestions.
 *
 * - getExpenseReductionSuggestions - A function that returns suggestions for reducing expenses.
 * - ExpenseReductionSuggestionsInput - The input type for the getExpenseReductionSuggestions function.
 * - ExpenseReductionSuggestionsOutput - The return type for the getExpenseReductionSuggestions function.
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

const ExpenseReductionSuggestionsInputSchema = z.object({
  financialData: FinancialDataSchema,
});
export type ExpenseReductionSuggestionsInput = z.infer<typeof ExpenseReductionSuggestionsInputSchema>;

const SuggestionSchema = z.object({
    category: z.string().describe('The expense category the suggestion applies to (e.g., Food, Entertainment).'),
    suggestion: z.string().describe('A specific, actionable suggestion to reduce expenses in this category.'),
    potentialSavings: z.number().describe('Estimated potential monthly savings from implementing this suggestion.'),
});

const ExpenseReductionSuggestionsOutputSchema = z.object({
  suggestions: z.array(SuggestionSchema).describe('A list of personalized expense reduction suggestions.'),
  overallSummary: z.string().describe('A brief summary of the user\'s spending habits and potential for savings.'),
});
export type ExpenseReductionSuggestionsOutput = z.infer<typeof ExpenseReductionSuggestionsOutputSchema>;


export async function getExpenseReductionSuggestions(input: ExpenseReductionSuggestionsInput): Promise<ExpenseReductionSuggestionsOutput> {
  return expenseReductionSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'expenseReductionSuggestionsPrompt',
  input: { schema: ExpenseReductionSuggestionsInputSchema },
  output: { schema: ExpenseReductionSuggestionsOutputSchema },
  prompt: `You are a financial advisor AI. Your goal is to help users reduce their expenses by providing actionable suggestions based on their monthly financial data.

Analyze the user's spending breakdown:
- Income: {{{financialData.income}}}
- Rent: {{{financialData.rent}}}
- Food: {{{financialData.food}}}
- Transport: {{{financialData.transport}}}
- Entertainment: {{{financialData.entertainment}}}
- EMIs: {{{financialData.emis}}}
- Credit Card Usage: {{{financialData.creditCardUsage}}}

Based on this data, identify the top 2-3 categories with the highest discretionary spending or potential for reduction. For each of these categories, provide a specific, actionable suggestion. Also, estimate the potential monthly savings for each suggestion.

Provide a brief overall summary of their spending and savings potential.

Ensure your output is a valid JSON object. Focus on practical advice. For example, if food spending is high, suggest meal prepping or using coupons instead of just "spend less on food".`,
});

const expenseReductionSuggestionsFlow = ai.defineFlow(
  {
    name: 'expenseReductionSuggestionsFlow',
    inputSchema: ExpenseReductionSuggestionsInputSchema,
    outputSchema: ExpenseReductionSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a valid response from the AI model.');
    }
    return output;
  }
);
