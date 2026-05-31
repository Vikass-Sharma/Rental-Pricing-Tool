/**
 * AI Copilot - Simulated AI responses for the Rental Pricing Tool (India edition)
 */

const AICopilot = {
    responses: {
        "why this price": {
            text: `The recommended price of <strong>₹85,500/month</strong> is based on the following analysis:

<br><br>📊 <strong>Comparable Analysis:</strong> 6 similar properties in the area achieved an average rent of ₹85,200/month over the past 6 months.

<br><br>📈 <strong>Positive Factors:</strong>
<br>• School quality in this catchment adds +₹3,500 (DPS Vasant Kunj within 0.6 km)
<br>• 2023 renovation adds +₹2,800 (modular kitchen and modern bathrooms)
<br>• Metro connectivity adds +₹1,800 (10-min walk to Vasant Vihar metro)

<br><br>📉 <strong>Negative Factors:</strong>
<br>• Power-cut frequency in summer reduces by −₹1,000
<br>• Distance from IGI Airport reduces by −₹1,300

<br><br>This places the property at the <strong>62nd percentile</strong> for 4-BHK builder floors in the 110070 PIN.`,
            followUp: ["Show me the market trend", "What about comparable #1?", "Remove the airport penalty"]
        },

        "explain comparable": {
            text: `<strong>D-8 Anand Niketan (Comparable #3)</strong>

<br><br>This property was selected because it shares key attributes with yours:

<br><br>✅ <strong>Similarities:</strong>
<br>• 4 bedrooms
<br>• Same energy rating (B)
<br>• Located 0.6 km away in the same micro-market
<br>• Let within the last 5 months (Jan 2026)
<br>• Similar condition

<br><br>⚠️ <strong>Key Differences:</strong>
<br>• Ground floor (yours is upper) — typically commands ₹1,500-2,000 less
<br>• Slightly smaller (1,780 sq ft vs 1,850 sq ft)
<br>• Smaller terrace

<br><br>💰 It achieved <strong>₹82,000/month</strong>, which is ₹3,500 below the recommendation for your property. The difference is explained by the floor level and terrace size advantages your property holds.`,
            followUp: ["Remove this comparable", "Why is it ranked #3?", "Find similar floors"]
        },

        "remove comparable": {
            text: `✅ Done. I've removed <strong>B-44 Vasant Kunj Enclave</strong> from the comparable set.

<br><br>📊 <strong>Updated recommendation: ₹86,000/month</strong> (previously ₹85,500)

<br><br>The removal increased the estimate by +₹500 because that property's lower rent (₹81,000) was pulling the average down — likely due to its main-road location and associated traffic noise, as you identified.

<br><br>The confidence level remains <strong>High</strong> with 5 remaining comparables.`,
            followUp: ["Why the ₹500 increase?", "Add a different comparable", "Accept this price"]
        },

        "last quarter": {
            text: `📊 <strong>Quarterly Comparison for 4-BHK builder floors in Vasant Kunj:</strong>

<br><br>• Q1 2026 average achieved rent: <strong>₹83,700/month</strong> (12 lettings)
<br>• Current recommendation: <strong>₹85,500/month</strong> (+2.2% uplift)

<br><br>This is consistent with the <strong>2.1% quarterly rent growth</strong> observed in this micro-market.

<br><br>📈 <strong>Additional context:</strong>
<br>• Average time-to-let last quarter: 18 days
<br>• Vacancy rate: 4.2% (below portfolio average of 5.1%)
<br>• No properties in this segment took longer than 28 days to let

<br><br>The market remains strong for this property type in Vasant Kunj, with demand outpacing supply by approximately 3:1 based on applicant data.`,
            followUp: ["Show year-over-year trend", "What about 3-BHK properties?", "Compare to Gurgaon"]
        },

        "epc": {
            text: `🔄 <strong>Scenario: Energy Rating C instead of A</strong>

<br><br>With an Energy Rating C, the estimated rent would decrease to <strong>₹82,200/month</strong> (−₹3,300).

<br><br>📊 <strong>Breakdown of impact:</strong>
<br>• Direct energy penalty: −₹1,800 (higher electricity bills, no inverter-ready load)
<br>• Reduced tenant pool: −₹1,500 (corporate expats and NRIs filter by energy rating)

<br><br>💡 <strong>Why energy rating matters here:</strong> In this PIN, 68% of successful tenants in the last year specified Energy Rating B or above. The expat and corporate demographic in Vasant Kunj is particularly energy-conscious.

<br><br>The actual Rating A is therefore a meaningful positive factor for this property.`,
            followUp: ["What's the ROI on solar panels?", "Reset to original", "Show rating distribution"]
        },

        "market trends": {
            text: `📈 <strong>Market Trends — Vasant Kunj 110070 (4-BHK properties)</strong>

<br><br><strong>Rent Growth:</strong>
<br>• Last 12 months: +4.8% year-on-year
<br>• Last 3 months: +2.1% quarter-on-quarter
<br>• Forecast next quarter: +1.5% to +2.0%

<br><br><strong>Supply & Demand:</strong>
<br>• Active listings (4-BHK): 23 properties
<br>• Registered applicants: 67 (ratio 2.9:1)
<br>• Average days to let: 16 days (down from 21 last year)

<br><br><strong>Key Drivers:</strong>
<br>• Magenta Line metro extension improving connectivity
<br>• New cafés and retail at Ambience Mall Vasant Kunj
<br>• School ranking improved (DPS Vasant Kunj moved up in NIRF rankings)

<br><br>The market supports pricing at or slightly above the model recommendation.`,
            followUp: ["What could cause a downturn?", "Compare to broader Delhi NCR", "Factor in the new school rating"]
        },

        "noise": {
            text: `✅ Thank you for that local insight. I've noted your feedback that noise levels at this location have improved due to recent traffic-calming measures by NDMC.

<br><br>🔄 <strong>Adjustment made:</strong>
<br>• Noise factor updated from "Moderate" → "Low"
<br>• Impact: +₹1,200/month

<br><br>📊 <strong>Updated recommendation: ₹86,700/month</strong>

<br><br>This feedback will be:
<br>1. Applied to this pricing session immediately
<br>2. Flagged for the data team to review
<br>3. If validated, incorporated into future assessments for this street and surrounding properties

<br><br>💡 The noise mapping data was last updated in September 2025. Your local knowledge helps us identify where official data lags behind reality.`,
            followUp: ["Apply to all properties on this street", "What other data might be outdated?", "Confirm this price"]
        },

        "default": {
            text: `I can help you with that. Here's what I can assist with for this property:

<br><br>• <strong>Price explanation</strong> — Why the AI suggests this price
<br>• <strong>Comparable analysis</strong> — Details on any comparable property
<br>• <strong>Scenario modeling</strong> — "What if" questions about different factors
<br>• <strong>Market context</strong> — Trends, supply/demand, seasonal patterns
<br>• <strong>Factor adjustments</strong> — Update local data based on your knowledge
<br>• <strong>Override support</strong> — Help justify a different price

<br><br>Try asking something specific about this property's pricing or comparables.`,
            followUp: ["Why this price?", "Show market trends", "Explain the school quality factor"]
        }
    },

    getResponse(message) {
        const msg = message.toLowerCase().trim();

        if (msg.includes("why") && (msg.includes("price") || msg.includes("this"))) {
            return this.responses["why this price"];
        }
        if (msg.includes("explain") && msg.includes("comparable") || msg.includes("why was") && msg.includes("included")) {
            return this.responses["explain comparable"];
        }
        if (msg.includes("remove") || msg.includes("exclude")) {
            return this.responses["remove comparable"];
        }
        if (msg.includes("quarter") || msg.includes("last") && msg.includes("compare")) {
            return this.responses["last quarter"];
        }
        if (msg.includes("epc") || msg.includes("energy") || msg.includes("rating")) {
            return this.responses["epc"];
        }
        if (msg.includes("trend") || msg.includes("market") || msg.includes("demand")) {
            return this.responses["market trends"];
        }
        if (msg.includes("noise") || msg.includes("traffic") || msg.includes("quiet")) {
            return this.responses["noise"];
        }

        return this.responses["default"];
    },

    getWelcomeMessage() {
        return `👋 Namaste! I'm your AI pricing assistant for <strong>B-12 Shanti Niketan, Vasant Kunj</strong>.

<br><br>I've analyzed this property against 6 comparable properties and local market data. The recommended price is <strong>₹85,500/month</strong> with high confidence.

<br><br>Ask me anything about the pricing, comparables, or local factors. I can also help you adjust the recommendation based on your expertise.`;
    }
};
