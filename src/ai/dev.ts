import { config } from 'dotenv';
config();

import '@/ai/flows/compare-financial-performance.ts';
import '@/ai/flows/explain-financial-risk.ts';
import '@/ai/flows/subscription-anomaly-detector.ts';
import '@/ai/flows/subscription-anomaly-alert.ts';
import '@/ai/flows/ai-financial-risk-analysis.ts';
import '@/ai/flows/ai-financial-coach-feedback.ts';