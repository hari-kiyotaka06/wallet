'use server';
/**
 * @fileOverview This file implements a Genkit flow to detect subscription renewals
 * during periods of high financial stress, providing reasons and suggestions.
 *
 * - subscriptionAnomalyDetector - A function that handles the subscription anomaly detection process.
 * - SubscriptionAnomalyDetectorInput - The input type for the subscriptionAnomalyDetector function.
 * - SubscriptionAnomalyDetectorOutput - The return type for the subscriptionAnomalyDetector function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SubscriptionAnomalyDetectorInputSchema = z.object({
  subscriptions: z.array(
    z.object({
      name: z.string().describe('The name of the subscription service.'),
      renewalDate: z.string().datetime().describe('The renewal date of the subscription in ISO 8601 format (e.g., "2024-07-20T10:00:00Z").'),
      cost: z.number().positive().describe('The cost of the subscription.'),
    })
  ).describe('A list of the user\'s active subscriptions.'),
  financialStressForecast: z.array(
    z.object({
      startDate: z.string().datetime().describe('The start date of a forecasted financial stress period in ISO 8601 format.'),
      endDate: z.string().datetime().describe('The end date of a forecasted financial stress period in ISO 8601 format.'),
      stressLevel: z.enum(['HIGH', 'MEDIUM', 'LOW']).describe('The forecasted financial stress level for this period.'),
    })
  ).describe('A forecast of periods of financial stress.'),
});
export type SubscriptionAnomalyDetectorInput = z.infer<typeof SubscriptionAnomalyDetectorInputSchema>;

const SubscriptionAnomalyDetectorOutputSchema = z.object({
  anomalousSubscriptions: z.array(
    z.object({
      subscription: z.object({
        name: z.string().describe('The name of the subscription service.'),
        renewalDate: z.string().datetime().describe('The renewal date of the subscription in ISO 8601 format.'),
        cost: z.number().positive().describe('The cost of the subscription.'),
      }).describe('The subscription identified as anomalous.'),
      reason: z.string().describe('The reason why this subscription was flagged as anomalous.'),
      suggestion: z.string().describe('A suggestion for the user regarding this anomalous subscription.'),
    })
  ).describe('A list of subscriptions that are flagged for renewal during periods of high financial stress.'),
  overallAnalysis: z.string().describe('An overall summary of the subscription anomaly detection.'),
});
export type SubscriptionAnomalyDetectorOutput = z.infer<typeof SubscriptionAnomalyDetectorOutputSchema>;

export async function subscriptionAnomalyDetector(input: SubscriptionAnomalyDetectorInput): Promise<SubscriptionAnomalyDetectorOutput> {
  return subscriptionAnomalyDetectorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'subscriptionAnomalyDetectorPrompt',
  input: {schema: SubscriptionAnomalyDetectorInputSchema},
  output: {schema: SubscriptionAnomalyDetectorOutputSchema},
  config: {
    // Ensure the AI is less likely to block content, as financial advice can sometimes be sensitive.
    safetySettings: [
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
    ]
  },
  prompt: `You are an AI financial assistant specialized in identifying potential financial burdens and offering practical advice.

Your primary task is to analyze the provided list of user subscriptions and their forecasted financial stress periods.
Carefully identify any subscriptions that are set to renew during periods where the 'stressLevel' is explicitly 'HIGH'.

For each subscription identified as anomalous, you must provide:
1. The full details of the subscription (name, renewalDate, cost).
2. A clear and concise reason why this specific subscription was flagged as anomalous (e.g., "Renewal for Netflix falls within a high financial stress period.").
3. A practical suggestion for what the user can do (e.g., "Consider pausing or cancelling this subscription if it is non-essential.").

Provide an 'overallAnalysis' that summarizes the findings. If no anomalies are detected, state that clearly.

Here is the user's data:
Subscriptions:
{{#each subscriptions}}
- Name: {{{name}}}, Cost: {{{cost}}}, Renewal Date: {{{renewalDate}}}
{{/each}}

Financial Stress Forecast:
{{#each financialStressForecast}}
- From {{{startDate}}} to {{{endDate}}}: {{{stressLevel}}}
{{/each}}

Return a JSON object conforming to the specified output schema.`,
});

const subscriptionAnomalyDetectorFlow = ai.defineFlow(
  {
    name: 'subscriptionAnomalyDetectorFlow',
    inputSchema: SubscriptionAnomalyDetectorInputSchema,
    outputSchema: SubscriptionAnomalyDetectorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a valid response from the AI model.');
    }
    return output;
  }
);
