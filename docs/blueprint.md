# **App Name**: Wallet Insights

## Core Features:

- Financial Data Input: Collects user's monthly financial data through a form including income, rent, food, transport, entertainment, EMIs, credit card usage, and savings.
- Financial Stress Score: Calculates and displays a 'Financial Stress Score' using a radial gauge chart based on user's input data.
- Spending Breakdown: Generates a 'Spending Breakdown' pie chart showing the distribution of user's expenses.
- Key Ratios: Displays 'Key Ratios' such as Debt-to-Income, Expense Ratio, and Savings Rate in a card format.
- AI Financial Coach: Compares current month's financial performance to the previous month and provides insights, challenges, and identifies improvements and declines using a genkit-based LLM tool. Separate API keys for each Genkit flow will be loaded from a .env file
- Subscription Anomaly Detector: Flags subscription renewals occurring during periods of high financial stress with reasons and suggestions, using a genkit-based LLM tool.
- AI Risk Analysis: Provides a detailed explanation of the user's financial risk level, reasons, potential consequences, and recommendations based on financial metrics with a genkit-based LLM tool.
- Shadow Wallet: Tracks real transactions and simulates an AI-optimized parallel wallet to visualize the cost of financial habits and motivate better decisions, comparing real vs. simulated wealth growth.

## Style Guidelines:

- Primary color: Deep blue (#2E5266) to evoke trust and stability.
- Background color: Light grey (#F0F4F7), desaturated from the primary blue.
- Accent color: Teal (#3E8E7E), to contrast the blue with freshness.
- Body and headline font: 'Inter', a grotesque-style sans-serif known for its neutral, modern machined appearance
- Use clear, professional icons from a set like 'Phosphor Icons' for easy recognition of financial data categories.
- Implement a clean, modern, and responsive layout using ShadCN components and Tailwind CSS, optimized for both desktop and mobile.
- Incorporate subtle animations (e.g., fade-in, slide-up) when data is loaded or updated to improve user experience.