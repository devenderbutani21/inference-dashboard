# Inference Engine Dashboard

A real-time dashboard for monitoring SLM (Small Language Model) inference engine metrics, focusing on flag identification and human validation metrics.

## Features

- **Real-time Metrics**: Live updates of flag statistics
- **Human Validation Metrics**: Track agreement rates and confidence scores
- **Visual Analytics**: Charts and graphs for data visualization
- **Responsive Design**: Modern UI with Tailwind CSS
- **TypeScript**: Full type safety

## Key Metrics Tracked

- Total flags identified by the inference engine
- Human agreement/disagreement counts
- Agreement rate percentages
- Confidence scores
- Response times
- Flag categorization (safety, quality, performance, accuracy)
- Severity levels (low, medium, high, critical)

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm start
   \`\`\`

3. Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Technology Stack

- React 18 with TypeScript
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons
- Mock data service for demonstration

## Project Structure

\`\`\`
src/
├── components/          # React components
│   ├── MetricCard.tsx
│   ├── FlagChart.tsx
│   ├── HumanMetricsPanel.tsx
│   └── RecentFlags.tsx
├── types.ts           # TypeScript type definitions
├── mockData.ts        # Mock data generation
├── App.tsx           # Main application component
└── index.tsx         # Entry point
\`\`\`

The dashboard updates every 5 seconds with new mock data to simulate real-time inference engine activity.
