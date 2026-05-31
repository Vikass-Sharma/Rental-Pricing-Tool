# AI Rental Pricing Tool — Prototype

A fully interactive web-based prototype demonstrating the AI-powered Rental Pricing Tool for real estate.

## Quick Start

1. Open `index.html` in any modern web browser (Chrome, Edge, Firefox)
2. No build step or server required — runs entirely client-side

## Features Demonstrated

### 1. Task Queue
- View pending pricing tasks with priority/status
- Filter by region, property type, priority
- Click "Price" to open the workspace

### 2. Pricing Workspace (Three-Panel Layout)
- **Left Panel:** Property details + location intelligence scores
- **Center Panel:** AI price recommendation, comparable properties, map, explanation waterfall, feedback form
- **Right Panel:** AI Copilot chat with natural language Q&A

### 3. AI Copilot Chat
Supports natural language interactions including:
- "Why this price?" — Full explanation of pricing factors
- "Explain comparable #3" — Why a comparable was selected
- "Remove comparable #5" — Remove with price recalculation
- "How does this compare to last quarter?" — Market context
- "What if EPC was D?" — Scenario analysis
- "The noise data is outdated" — Local knowledge override

### 4. Interactive Features
- Remove comparables with real-time price update
- View factor-level waterfall explanation
- Submit final price with override reasoning
- Confidence rating for feedback loop
- Interactive map with property pins

### 5. Performance Dashboard
- Model accuracy metrics
- Regional performance comparison
- Feedback loop health indicators

## Project Structure

```
rental-pricing-tool/
├── index.html          # Main HTML page
├── css/
│   ├── styles.css      # Core styles
│   └── components.css  # Reusable component styles
├── js/
│   ├── data.js         # Mock data (properties, comparables, scores)
│   ├── copilot.js      # AI response simulation engine
│   └── app.js          # Main application logic
└── README.md           # This file
```

## Technology Stack

- **HTML5 / CSS3 / Vanilla JavaScript** — No framework dependencies
- **Leaflet.js** — Interactive map (loaded from CDN)
- **Font Awesome** — Icons (loaded from CDN)
- **OpenStreetMap** — Map tiles

## Notes

- This is a **UI prototype** with simulated AI responses for demonstration purposes
- In production, the copilot would connect to Azure OpenAI / GPT-4 via an API
- The pricing model and comparable selector would be ML services running server-side
- All data shown is fictional and for demonstration only
