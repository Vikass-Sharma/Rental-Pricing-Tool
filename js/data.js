/**
 * Mock Data for AI Rental Pricing Tool Prototype (India edition)
 */

const MockData = {
    // Task Queue Data
    tasks: [
        {
            id: 1,
            address: "B-12 Shanti Niketan, Vasant Kunj",
            postcode: "110070",
            type: "Builder Floor",
            bedrooms: 4,
            taskType: "new",
            priority: "high",
            region: "north",
            dueDate: "2026-06-02",
            status: "pending"
        },
        {
            id: 2,
            address: "Flat 304, Sai Sagar Apartments, Andheri West",
            postcode: "400053",
            type: "Apartment",
            bedrooms: 2,
            taskType: "review",
            priority: "medium",
            region: "west",
            dueDate: "2026-06-03",
            status: "pending"
        },
        {
            id: 3,
            address: "House No. 28, Greater Kailash-II",
            postcode: "110048",
            type: "Independent House",
            bedrooms: 3,
            taskType: "new",
            priority: "high",
            region: "north",
            dueDate: "2026-06-01",
            status: "in-progress"
        },
        {
            id: 4,
            address: "Flat 7A, Indiranagar Heights",
            postcode: "560038",
            type: "Apartment",
            bedrooms: 1,
            taskType: "review",
            priority: "low",
            region: "south",
            dueDate: "2026-06-05",
            status: "pending"
        },
        {
            id: 5,
            address: "Aishwarya Villa, Koregaon Park Lane 5",
            postcode: "411001",
            type: "Independent Villa",
            bedrooms: 5,
            taskType: "new",
            priority: "medium",
            region: "west",
            dueDate: "2026-06-04",
            status: "pending"
        },
        {
            id: 6,
            address: "Flat 502, Prestige Greens, Koramangala",
            postcode: "560034",
            type: "Apartment",
            bedrooms: 2,
            taskType: "review",
            priority: "medium",
            region: "south",
            dueDate: "2026-06-03",
            status: "in-progress"
        },
        {
            id: 7,
            address: "Flat 12, Sunshine Heights, Salt Lake Sector V",
            postcode: "700091",
            type: "Apartment",
            bedrooms: 3,
            taskType: "new",
            priority: "low",
            region: "east",
            dueDate: "2026-06-07",
            status: "pending"
        },
        {
            id: 8,
            address: "Plot 14, Adyar Gardens",
            postcode: "600020",
            type: "Independent House",
            bedrooms: 4,
            taskType: "new",
            priority: "high",
            region: "south",
            dueDate: "2026-06-02",
            status: "pending"
        }
    ],

    // Backward-compatibility default
    currentProperty: {
        id: 1,
        address: "B-12 Shanti Niketan",
        area: "Vasant Kunj, New Delhi",
        postcode: "110070",
        type: "Builder Floor",
        bedrooms: 4,
        bathrooms: 3,
        sqft: 1850,
        epc: "A",
        condition: "Excellent",
        parking: "Covered (2)",
        garden: "Terrace Garden",
        yearBuilt: 2015,
        lastRefurb: 2023,
        lat: 28.5419,
        lng: 77.1574,
        locationScores: {
            schoolQuality: { score: 8.5, max: 10, rating: "excellent" },
            transport: { score: 7.8, max: 10, rating: "good" },
            amenities: { score: 8.2, max: 10, rating: "excellent" },
            noise: { score: 8.0, max: 10, label: "Low", rating: "excellent" },
            floodRisk: { score: 9.0, max: 10, label: "None", rating: "excellent" },
            crime: { score: 7.5, max: 10, label: "Below Avg", rating: "good" }
        }
    },

    // All properties keyed by task ID
    properties: {
        1: {
            address: "B-12 Shanti Niketan",
            area: "Vasant Kunj, New Delhi",
            postcode: "110070",
            type: "Builder Floor",
            bedrooms: 4,
            bathrooms: 3,
            sqft: 1850,
            epc: "A",
            condition: "Excellent",
            parking: "Covered (2)",
            garden: "Terrace Garden",
            yearBuilt: 2015,
            lastRefurb: 2023,
            lat: 28.5419,
            lng: 77.1574,
            locationScores: {
                schoolQuality: { score: 8.5, max: 10, rating: "excellent" },
                transport: { score: 7.8, max: 10, rating: "good" },
                amenities: { score: 8.2, max: 10, rating: "excellent" },
                noise: { score: 8.0, max: 10, label: "Low", rating: "excellent" },
                floodRisk: { score: 9.0, max: 10, label: "None", rating: "excellent" },
                crime: { score: 7.5, max: 10, label: "Below Avg", rating: "good" }
            },
            price: { price: 85500, low: 82000, high: 89000, confidence: "high", percentile: 62, basedOn: 6 },
            comparables: [1, 2, 3, 4, 5, 6],
            factors: [
                { label: "Base (Market Avg)", value: 78000, type: "base" },
                { label: "DPS School Catchment", value: 3500, type: "positive" },
                { label: "Recent Renovation (2023)", value: 2800, type: "positive" },
                { label: "Metro Connectivity", value: 1800, type: "positive" },
                { label: "Terrace Garden", value: 1500, type: "positive" },
                { label: "Energy Rating A", value: 1200, type: "positive" },
                { label: "Power Cut Frequency", value: -1000, type: "negative" },
                { label: "Distance from IGI Airport", value: -1300, type: "negative" }
            ]
        },
        2: {
            address: "Flat 304, Sai Sagar Apartments",
            area: "Andheri West, Mumbai",
            postcode: "400053",
            type: "Apartment",
            bedrooms: 2,
            bathrooms: 2,
            sqft: 920,
            epc: "B",
            condition: "Good",
            parking: "Covered (1)",
            garden: "Society Garden",
            yearBuilt: 2010,
            lastRefurb: 2021,
            lat: 19.1364,
            lng: 72.8296,
            locationScores: {
                schoolQuality: { score: 7.0, max: 10, rating: "good" },
                transport: { score: 9.2, max: 10, rating: "excellent" },
                amenities: { score: 8.5, max: 10, rating: "excellent" },
                noise: { score: 5.0, max: 10, label: "Moderate", rating: "average" },
                floodRisk: { score: 5.5, max: 10, label: "Moderate", rating: "average" },
                crime: { score: 7.0, max: 10, label: "Below Avg", rating: "good" }
            },
            price: { price: 78000, low: 74000, high: 82000, confidence: "high", percentile: 55, basedOn: 5 },
            comparables: [7, 8, 9, 10, 11],
            factors: [
                { label: "Base (Market Avg)", value: 72000, type: "base" },
                { label: "Metro Station Walking Distance", value: 3500, type: "positive" },
                { label: "Society Amenities (Gym, Pool)", value: 2200, type: "positive" },
                { label: "Reserved Parking", value: 1500, type: "positive" },
                { label: "Monsoon Flooding Risk", value: -1200, type: "negative" },
                { label: "Traffic Noise (S.V. Road)", value: -800, type: "negative" }
            ]
        },
        3: {
            address: "House No. 28, Greater Kailash-II",
            area: "South Delhi",
            postcode: "110048",
            type: "Independent House",
            bedrooms: 3,
            bathrooms: 3,
            sqft: 1650,
            epc: "B",
            condition: "Excellent",
            parking: "Driveway (2)",
            garden: "Front & Back",
            yearBuilt: 1995,
            lastRefurb: 2024,
            lat: 28.5400,
            lng: 77.2444,
            locationScores: {
                schoolQuality: { score: 9.0, max: 10, rating: "excellent" },
                transport: { score: 7.5, max: 10, rating: "good" },
                amenities: { score: 9.2, max: 10, rating: "excellent" },
                noise: { score: 8.5, max: 10, label: "Low", rating: "excellent" },
                floodRisk: { score: 9.5, max: 10, label: "None", rating: "excellent" },
                crime: { score: 8.0, max: 10, label: "Low", rating: "excellent" }
            },
            price: { price: 165000, low: 158000, high: 172000, confidence: "medium", percentile: 70, basedOn: 4 },
            comparables: [12, 13, 14, 15],
            factors: [
                { label: "Base (Market Avg)", value: 150000, type: "base" },
                { label: "Premium School Catchment", value: 6500, type: "positive" },
                { label: "M-Block Market Proximity", value: 4500, type: "positive" },
                { label: "Recent Full Renovation", value: 4000, type: "positive" },
                { label: "Quiet Posh Colony", value: 3000, type: "positive" },
                { label: "Heritage Bungalow Premium", value: 2500, type: "positive" },
                { label: "Older Plumbing System", value: -1500, type: "negative" }
            ]
        },
        4: {
            address: "Flat 7A, Indiranagar Heights",
            area: "Indiranagar, Bangalore",
            postcode: "560038",
            type: "Apartment",
            bedrooms: 1,
            bathrooms: 1,
            sqft: 580,
            epc: "C",
            condition: "Good",
            parking: "Covered (1)",
            garden: "Society",
            yearBuilt: 2008,
            lastRefurb: 2020,
            lat: 12.9716,
            lng: 77.6411,
            locationScores: {
                schoolQuality: { score: 6.5, max: 10, rating: "good" },
                transport: { score: 8.8, max: 10, rating: "excellent" },
                amenities: { score: 9.0, max: 10, rating: "excellent" },
                noise: { score: 5.5, max: 10, label: "Moderate", rating: "average" },
                floodRisk: { score: 8.0, max: 10, label: "Low", rating: "excellent" },
                crime: { score: 7.2, max: 10, label: "Below Avg", rating: "good" }
            },
            price: { price: 38500, low: 36500, high: 40500, confidence: "high", percentile: 58, basedOn: 6 },
            comparables: [16, 17, 18, 19, 20, 21],
            factors: [
                { label: "Base (Market Avg)", value: 36000, type: "base" },
                { label: "100ft Road Pubs & Cafés", value: 1800, type: "positive" },
                { label: "Metro Access (Purple Line)", value: 1500, type: "positive" },
                { label: "Tech Park Proximity", value: 1200, type: "positive" },
                { label: "Old Construction (No Lift)", value: -1000, type: "negative" },
                { label: "Weekend Traffic Noise", value: -1000, type: "negative" }
            ]
        },
        5: {
            address: "Aishwarya Villa, Koregaon Park Lane 5",
            area: "Koregaon Park, Pune",
            postcode: "411001",
            type: "Independent Villa",
            bedrooms: 5,
            bathrooms: 4,
            sqft: 3200,
            epc: "A",
            condition: "Excellent",
            parking: "Driveway (3)",
            garden: "Landscaped (Large)",
            yearBuilt: 2018,
            lastRefurb: 2023,
            lat: 18.5362,
            lng: 73.8939,
            locationScores: {
                schoolQuality: { score: 8.8, max: 10, rating: "excellent" },
                transport: { score: 7.0, max: 10, rating: "good" },
                amenities: { score: 8.5, max: 10, rating: "excellent" },
                noise: { score: 9.0, max: 10, label: "Very Low", rating: "excellent" },
                floodRisk: { score: 7.5, max: 10, label: "Low", rating: "good" },
                crime: { score: 8.8, max: 10, label: "Very Low", rating: "excellent" }
            },
            price: { price: 215000, low: 205000, high: 225000, confidence: "medium", percentile: 68, basedOn: 4 },
            comparables: [22, 23, 24, 25],
            factors: [
                { label: "Base (Market Avg)", value: 195000, type: "base" },
                { label: "Symbiosis School Catchment", value: 7500, type: "positive" },
                { label: "Large Landscaped Garden", value: 6000, type: "positive" },
                { label: "Triple Parking + Servant Quarter", value: 4500, type: "positive" },
                { label: "Quiet Posh Lane", value: 3500, type: "positive" },
                { label: "Modern Construction (2018)", value: 3000, type: "positive" },
                { label: "Mula-Mutha River Flood Zone", value: -2500, type: "negative" }
            ]
        },
        6: {
            address: "Flat 502, Prestige Greens",
            area: "Koramangala, Bangalore",
            postcode: "560034",
            type: "Apartment",
            bedrooms: 2,
            bathrooms: 2,
            sqft: 1100,
            epc: "B",
            condition: "Good",
            parking: "Covered (1)",
            garden: "Society",
            yearBuilt: 2014,
            lastRefurb: 2022,
            lat: 12.9352,
            lng: 77.6245,
            locationScores: {
                schoolQuality: { score: 7.5, max: 10, rating: "good" },
                transport: { score: 8.5, max: 10, rating: "excellent" },
                amenities: { score: 9.3, max: 10, rating: "excellent" },
                noise: { score: 5.5, max: 10, label: "Moderate", rating: "average" },
                floodRisk: { score: 6.0, max: 10, label: "Moderate", rating: "average" },
                crime: { score: 7.5, max: 10, label: "Below Avg", rating: "good" }
            },
            price: { price: 62000, low: 59000, high: 65000, confidence: "high", percentile: 60, basedOn: 7 },
            comparables: [26, 27, 28, 29, 30, 31, 32],
            factors: [
                { label: "Base (Market Avg)", value: 57000, type: "base" },
                { label: "Startup Hub Premium", value: 2800, type: "positive" },
                { label: "Forum Mall Walking Distance", value: 2200, type: "positive" },
                { label: "Gated Community", value: 1500, type: "positive" },
                { label: "Monsoon Waterlogging Risk", value: -1000, type: "negative" },
                { label: "Heavy Office Traffic", value: -500, type: "negative" }
            ]
        },
        7: {
            address: "Flat 12, Sunshine Heights, Salt Lake Sector V",
            area: "Salt Lake, Kolkata",
            postcode: "700091",
            type: "Apartment",
            bedrooms: 3,
            bathrooms: 2,
            sqft: 1450,
            epc: "B",
            condition: "Good",
            parking: "Covered (1)",
            garden: "Society",
            yearBuilt: 2012,
            lastRefurb: 2021,
            lat: 22.5848,
            lng: 88.4172,
            locationScores: {
                schoolQuality: { score: 7.8, max: 10, rating: "good" },
                transport: { score: 8.2, max: 10, rating: "excellent" },
                amenities: { score: 8.0, max: 10, rating: "good" },
                noise: { score: 7.0, max: 10, label: "Low", rating: "good" },
                floodRisk: { score: 7.5, max: 10, label: "Low", rating: "good" },
                crime: { score: 7.5, max: 10, label: "Below Avg", rating: "good" }
            },
            price: { price: 48500, low: 46000, high: 51000, confidence: "high", percentile: 52, basedOn: 6 },
            comparables: [33, 34, 35, 36, 37, 38],
            factors: [
                { label: "Base (Market Avg)", value: 45000, type: "base" },
                { label: "IT Sector V Proximity", value: 2200, type: "positive" },
                { label: "City Centre Mall Close", value: 1500, type: "positive" },
                { label: "Modern Apartment Complex", value: 1300, type: "positive" },
                { label: "Power Backup Available", value: 800, type: "positive" },
                { label: "Limited Metro Access", value: -1300, type: "negative" }
            ]
        },
        8: {
            address: "Plot 14, Adyar Gardens",
            area: "Adyar, Chennai",
            postcode: "600020",
            type: "Independent House",
            bedrooms: 4,
            bathrooms: 3,
            sqft: 2100,
            epc: "B",
            condition: "Excellent",
            parking: "Driveway (2)",
            garden: "Front & Back",
            yearBuilt: 2005,
            lastRefurb: 2022,
            lat: 13.0067,
            lng: 80.2543,
            locationScores: {
                schoolQuality: { score: 9.0, max: 10, rating: "excellent" },
                transport: { score: 7.2, max: 10, rating: "good" },
                amenities: { score: 8.0, max: 10, rating: "good" },
                noise: { score: 8.5, max: 10, label: "Low", rating: "excellent" },
                floodRisk: { score: 6.5, max: 10, label: "Moderate", rating: "average" },
                crime: { score: 8.5, max: 10, label: "Low", rating: "excellent" }
            },
            price: { price: 95000, low: 91000, high: 99000, confidence: "high", percentile: 60, basedOn: 5 },
            comparables: [39, 40, 41, 42, 43],
            factors: [
                { label: "Base (Market Avg)", value: 87000, type: "base" },
                { label: "IIT Madras Area Premium", value: 3500, type: "positive" },
                { label: "Beach Proximity", value: 2500, type: "positive" },
                { label: "Quiet Residential Plot", value: 2200, type: "positive" },
                { label: "Spacious Garden", value: 1800, type: "positive" },
                { label: "Chennai Flood History", value: -1500, type: "negative" },
                { label: "Limited Metro Coverage", value: -500, type: "negative" }
            ]
        }
    },

    // All comparables (extended set for different properties)
    allComparables: {
        // Comparables for property 1 (Shanti Niketan, Vasant Kunj)
        1: { id: 1, address: "C-14 Vasant Vihar", postcode: "110057", rent: 84000, letDate: "2026-02-15", similarity: 91, bedrooms: 4, sqft: 1820, type: "Builder Floor", epc: "B", distance: 0.4, lat: 28.5395, lng: 77.1590, diffs: [{ label: "Similar size", type: "neutral" }, { label: "Lower energy rating", type: "negative" }, { label: "Same catchment", type: "positive" }] },
        2: { id: 2, address: "A-7 Shanti Niketan", postcode: "110021", rent: 87000, letDate: "2026-03-22", similarity: 88, bedrooms: 4, sqft: 1900, type: "Builder Floor", epc: "A", distance: 0.2, lat: 28.5430, lng: 77.1560, diffs: [{ label: "Slightly larger", type: "neutral" }, { label: "Same energy rating", type: "positive" }, { label: "Higher floor", type: "positive" }] },
        3: { id: 3, address: "D-8 Anand Niketan", postcode: "110021", rent: 82000, letDate: "2026-01-10", similarity: 85, bedrooms: 4, sqft: 1780, type: "Builder Floor", epc: "B", distance: 0.6, lat: 28.5470, lng: 77.1620, diffs: [{ label: "Ground floor", type: "negative" }, { label: "Smaller terrace", type: "negative" }, { label: "Same locality grade", type: "positive" }] },
        4: { id: 4, address: "F-22 Westend Colony", postcode: "110021", rent: 91000, letDate: "2026-04-05", similarity: 82, bedrooms: 4, sqft: 1980, type: "Independent Floor", epc: "A", distance: 1.1, lat: 28.5480, lng: 77.1700, diffs: [{ label: "Larger property", type: "positive" }, { label: "Modular kitchen", type: "positive" }, { label: "Further away", type: "negative" }] },
        5: { id: 5, address: "B-44 Vasant Kunj Enclave", postcode: "110070", rent: 81000, letDate: "2026-03-01", similarity: 78, bedrooms: 4, sqft: 1840, type: "Builder Floor", epc: "C", distance: 0.5, lat: 28.5380, lng: 77.1620, diffs: [{ label: "Near main road", type: "negative" }, { label: "Similar size", type: "neutral" }, { label: "Lower energy rating", type: "negative" }] },
        6: { id: 6, address: "C-21 Vasant Enclave", postcode: "110070", rent: 88000, letDate: "2026-04-18", similarity: 80, bedrooms: 4, sqft: 1880, type: "Independent Floor", epc: "B", distance: 0.9, lat: 28.5410, lng: 77.1500, diffs: [{ label: "Independent floor", type: "neutral" }, { label: "Recently renovated", type: "positive" }, { label: "Quiet lane", type: "positive" }] },
        // Comparables for property 2 (Sai Sagar, Andheri West)
        7: { id: 7, address: "Flat 1102, Lokhandwala Heights", postcode: "400053", rent: 76000, letDate: "2026-03-10", similarity: 89, bedrooms: 2, sqft: 900, type: "Apartment", epc: "B", distance: 0.3, lat: 19.1380, lng: 72.8320, diffs: [{ label: "Similar size", type: "neutral" }, { label: "Same energy rating", type: "positive" }, { label: "No reserved parking", type: "negative" }] },
        8: { id: 8, address: "Flat 502, Veera Desai Tower", postcode: "400053", rent: 81000, letDate: "2026-02-20", similarity: 85, bedrooms: 2, sqft: 940, type: "Apartment", epc: "A", distance: 0.5, lat: 19.1340, lng: 72.8260, diffs: [{ label: "Better energy rating", type: "positive" }, { label: "Slightly larger", type: "neutral" }, { label: "Sea-facing view", type: "positive" }] },
        9: { id: 9, address: "Flat 305, Yash Apartments", postcode: "400053", rent: 74000, letDate: "2026-04-01", similarity: 83, bedrooms: 2, sqft: 880, type: "Apartment", epc: "B", distance: 0.7, lat: 19.1395, lng: 72.8350, diffs: [{ label: "Smaller", type: "negative" }, { label: "Same energy rating", type: "positive" }, { label: "Limited amenities", type: "negative" }] },
        10: { id: 10, address: "Flat 1801, Lodha Splendora", postcode: "400053", rent: 84000, letDate: "2026-01-15", similarity: 79, bedrooms: 2, sqft: 960, type: "Apartment", epc: "A", distance: 1.2, lat: 19.1410, lng: 72.8200, diffs: [{ label: "Premium high-rise", type: "positive" }, { label: "Further away", type: "negative" }, { label: "Better energy rating", type: "positive" }] },
        11: { id: 11, address: "Flat 201, Sona Society", postcode: "400053", rent: 71000, letDate: "2026-03-28", similarity: 76, bedrooms: 2, sqft: 870, type: "Apartment", epc: "C", distance: 0.4, lat: 19.1330, lng: 72.8310, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Main road noise", type: "negative" }, { label: "Close proximity", type: "positive" }] },
        // Comparables for property 3 (Greater Kailash-II)
        12: { id: 12, address: "House 12, Greater Kailash-I", postcode: "110048", rent: 168000, letDate: "2026-02-28", similarity: 87, bedrooms: 3, sqft: 1700, type: "Independent House", epc: "B", distance: 0.6, lat: 28.5440, lng: 77.2400, diffs: [{ label: "GK-I premium", type: "positive" }, { label: "Similar size", type: "neutral" }, { label: "Heritage features", type: "positive" }] },
        13: { id: 13, address: "House 45, Defence Colony", postcode: "110024", rent: 162000, letDate: "2026-03-15", similarity: 84, bedrooms: 3, sqft: 1620, type: "Independent House", epc: "C", distance: 1.5, lat: 28.5710, lng: 77.2310, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Smaller", type: "negative" }, { label: "Same neighbourhood tier", type: "positive" }] },
        14: { id: 14, address: "House 7, New Friends Colony", postcode: "110025", rent: 172000, letDate: "2026-01-20", similarity: 81, bedrooms: 3, sqft: 1750, type: "Independent House", epc: "B", distance: 2.2, lat: 28.5630, lng: 77.2780, diffs: [{ label: "Embassy area", type: "neutral" }, { label: "Slightly larger", type: "positive" }, { label: "Premium street", type: "positive" }] },
        15: { id: 15, address: "Flat 4A, Hauz Khas Enclave", postcode: "110016", rent: 158000, letDate: "2026-04-10", similarity: 77, bedrooms: 3, sqft: 1550, type: "Apartment", epc: "A", distance: 3.0, lat: 28.5495, lng: 77.2010, diffs: [{ label: "Apartment (not house)", type: "negative" }, { label: "Better energy rating", type: "positive" }, { label: "Near Deer Park", type: "neutral" }] },
        // Comparables for property 4 (Indiranagar Heights)
        16: { id: 16, address: "Flat 3B, 12th Main Indiranagar", postcode: "560038", rent: 39000, letDate: "2026-03-05", similarity: 90, bedrooms: 1, sqft: 590, type: "Apartment", epc: "C", distance: 0.3, lat: 12.9730, lng: 77.6420, diffs: [{ label: "Very similar", type: "positive" }, { label: "Same energy rating", type: "neutral" }, { label: "Above shops", type: "negative" }] },
        17: { id: 17, address: "Flat 2A, HAL Stage 2", postcode: "560008", rent: 36500, letDate: "2026-02-12", similarity: 86, bedrooms: 1, sqft: 560, type: "Apartment", epc: "D", distance: 0.5, lat: 12.9690, lng: 77.6430, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Smaller", type: "negative" }, { label: "Busy road", type: "negative" }] },
        18: { id: 18, address: "Flat 6C, Jeevan Bima Nagar", postcode: "560075", rent: 39500, letDate: "2026-04-20", similarity: 84, bedrooms: 1, sqft: 600, type: "Apartment", epc: "B", distance: 0.7, lat: 12.9665, lng: 77.6510, diffs: [{ label: "Better energy rating", type: "positive" }, { label: "Similar size", type: "neutral" }, { label: "Main road", type: "negative" }] },
        19: { id: 19, address: "Flat 1A, Domlur Layout", postcode: "560071", rent: 37000, letDate: "2026-01-30", similarity: 82, bedrooms: 1, sqft: 570, type: "Apartment", epc: "C", distance: 1.0, lat: 12.9610, lng: 77.6390, diffs: [{ label: "Same energy rating", type: "neutral" }, { label: "Quieter street", type: "positive" }, { label: "Smaller", type: "negative" }] },
        20: { id: 20, address: "Flat 5C, CMH Road", postcode: "560038", rent: 38500, letDate: "2026-03-18", similarity: 80, bedrooms: 1, sqft: 610, type: "Apartment", epc: "C", distance: 0.6, lat: 12.9740, lng: 77.6380, diffs: [{ label: "Slightly larger", type: "positive" }, { label: "Same energy rating", type: "neutral" }, { label: "Near market", type: "positive" }] },
        21: { id: 21, address: "Flat 2B, Old Madras Road", postcode: "560038", rent: 35500, letDate: "2026-02-25", similarity: 78, bedrooms: 1, sqft: 540, type: "Apartment", epc: "D", distance: 0.9, lat: 12.9755, lng: 77.6470, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Older building", type: "negative" }, { label: "Further away", type: "negative" }] },
        // Comparables for property 5 (Koregaon Park, Pune)
        22: { id: 22, address: "Villa 11, North Main Road", postcode: "411001", rent: 218000, letDate: "2026-02-14", similarity: 86, bedrooms: 5, sqft: 3150, type: "Independent Villa", epc: "A", distance: 0.6, lat: 18.5380, lng: 73.8920, diffs: [{ label: "Similar size", type: "neutral" }, { label: "Same energy rating", type: "positive" }, { label: "Smaller garden", type: "negative" }] },
        23: { id: 23, address: "Bungalow 4, Lane 7 KP", postcode: "411001", rent: 208000, letDate: "2026-03-20", similarity: 83, bedrooms: 5, sqft: 3050, type: "Independent Villa", epc: "B", distance: 0.8, lat: 18.5340, lng: 73.8960, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Near Osho Garden", type: "positive" }, { label: "Slightly smaller", type: "negative" }] },
        24: { id: 24, address: "Villa 28, Boat Club Road", postcode: "411001", rent: 228000, letDate: "2026-01-25", similarity: 80, bedrooms: 5, sqft: 3350, type: "Independent Villa", epc: "A", distance: 1.2, lat: 18.5320, lng: 73.8870, diffs: [{ label: "Larger", type: "positive" }, { label: "Same energy rating", type: "positive" }, { label: "Posh address", type: "positive" }] },
        25: { id: 25, address: "Bungalow 6, Kalyani Nagar", postcode: "411006", rent: 198000, letDate: "2026-04-08", similarity: 77, bedrooms: 4, sqft: 2800, type: "Independent Villa", epc: "B", distance: 2.1, lat: 18.5480, lng: 73.9050, diffs: [{ label: "Fewer bedrooms (4)", type: "negative" }, { label: "Smaller", type: "negative" }, { label: "Good school catchment", type: "positive" }] },
        // Comparables for property 6 (Prestige Greens, Koramangala)
        26: { id: 26, address: "Flat 5B, Sobha Pearl", postcode: "560034", rent: 61000, letDate: "2026-03-12", similarity: 90, bedrooms: 2, sqft: 1080, type: "Apartment", epc: "B", distance: 0.2, lat: 12.9340, lng: 77.6270, diffs: [{ label: "Very close", type: "positive" }, { label: "Same energy rating", type: "positive" }, { label: "Similar size", type: "neutral" }] },
        27: { id: 27, address: "Flat 18A, Brigade Gardenia", postcode: "560034", rent: 59000, letDate: "2026-02-08", similarity: 87, bedrooms: 2, sqft: 1050, type: "Apartment", epc: "B", distance: 0.4, lat: 12.9370, lng: 77.6210, diffs: [{ label: "Slightly smaller", type: "negative" }, { label: "Quieter block", type: "positive" }, { label: "Same energy rating", type: "positive" }] },
        28: { id: 28, address: "Flat 9C, Adarsh Palm Retreat", postcode: "560102", rent: 63000, letDate: "2026-04-15", similarity: 85, bedrooms: 2, sqft: 1120, type: "Apartment", epc: "A", distance: 0.6, lat: 12.9320, lng: 77.6310, diffs: [{ label: "Better energy rating", type: "positive" }, { label: "Outer Ring Road", type: "negative" }, { label: "Similar size", type: "neutral" }] },
        29: { id: 29, address: "Flat 33B, Hosur Road Heights", postcode: "560029", rent: 57000, letDate: "2026-01-22", similarity: 82, bedrooms: 2, sqft: 1020, type: "Apartment", epc: "C", distance: 0.5, lat: 12.9300, lng: 77.6240, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Smaller", type: "negative" }, { label: "Quiet block", type: "positive" }] },
        30: { id: 30, address: "Flat 12A, Sarjapur Road", postcode: "560035", rent: 64000, letDate: "2026-03-30", similarity: 79, bedrooms: 2, sqft: 1150, type: "Apartment", epc: "B", distance: 1.0, lat: 12.9280, lng: 77.6350, diffs: [{ label: "Tech corridor", type: "neutral" }, { label: "Slightly larger", type: "positive" }, { label: "Further away", type: "negative" }] },
        31: { id: 31, address: "Flat 7B, BTM Layout 2nd Stage", postcode: "560076", rent: 55000, letDate: "2026-02-18", similarity: 76, bedrooms: 2, sqft: 1000, type: "Apartment", epc: "C", distance: 1.1, lat: 12.9180, lng: 77.6100, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Main road noise", type: "negative" }, { label: "Larger area", type: "neutral" }] },
        32: { id: 32, address: "Flat 4D, HSR Layout Sector 7", postcode: "560102", rent: 61500, letDate: "2026-04-22", similarity: 74, bedrooms: 2, sqft: 1090, type: "Apartment", epc: "B", distance: 1.3, lat: 12.9120, lng: 77.6450, diffs: [{ label: "Good amenities", type: "positive" }, { label: "Further away", type: "negative" }, { label: "Same energy rating", type: "positive" }] },
        // Comparables for property 7 (Sunshine Heights, Salt Lake)
        33: { id: 33, address: "Flat 8A, DC Block Salt Lake", postcode: "700064", rent: 47500, letDate: "2026-03-08", similarity: 88, bedrooms: 3, sqft: 1420, type: "Apartment", epc: "B", distance: 0.3, lat: 22.5830, lng: 88.4150, diffs: [{ label: "Very close", type: "positive" }, { label: "Same energy rating", type: "neutral" }, { label: "Similar size", type: "neutral" }] },
        34: { id: 34, address: "Flat 11B, AA Block New Town", postcode: "700156", rent: 46000, letDate: "2026-02-15", similarity: 85, bedrooms: 3, sqft: 1380, type: "Apartment", epc: "B", distance: 1.5, lat: 22.5800, lng: 88.4640, diffs: [{ label: "Slightly smaller", type: "negative" }, { label: "Same energy rating", type: "neutral" }, { label: "Near Eco Park", type: "positive" }] },
        35: { id: 35, address: "Flat 14C, EE Block Sector 2", postcode: "700091", rent: 49500, letDate: "2026-04-02", similarity: 82, bedrooms: 3, sqft: 1480, type: "Apartment", epc: "A", distance: 0.7, lat: 22.5870, lng: 88.4190, diffs: [{ label: "Better energy rating", type: "positive" }, { label: "Busier area", type: "negative" }, { label: "Similar size", type: "neutral" }] },
        36: { id: 36, address: "Flat 5D, BB Block Sector 1", postcode: "700064", rent: 45000, letDate: "2026-01-28", similarity: 80, bedrooms: 3, sqft: 1350, type: "Apartment", epc: "C", distance: 0.6, lat: 22.5810, lng: 88.4120, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Smaller", type: "negative" }, { label: "Lake proximity", type: "positive" }] },
        37: { id: 37, address: "Flat 9B, GD Block", postcode: "700091", rent: 47000, letDate: "2026-03-22", similarity: 78, bedrooms: 3, sqft: 1430, type: "Apartment", epc: "B", distance: 0.4, lat: 22.5860, lng: 88.4180, diffs: [{ label: "Same energy rating", type: "neutral" }, { label: "Noisier street", type: "negative" }, { label: "Recently painted", type: "positive" }] },
        38: { id: 38, address: "Flat 3A, Rajarhat Action Area I", postcode: "700156", rent: 44000, letDate: "2026-02-05", similarity: 75, bedrooms: 3, sqft: 1320, type: "Apartment", epc: "B", distance: 2.0, lat: 22.5780, lng: 88.4720, diffs: [{ label: "Further away", type: "negative" }, { label: "Newer construction", type: "positive" }, { label: "Smaller", type: "negative" }] },
        // Comparables for property 8 (Adyar Gardens, Chennai)
        39: { id: 39, address: "Plot 11, Besant Nagar 2nd Avenue", postcode: "600090", rent: 96000, letDate: "2026-03-14", similarity: 90, bedrooms: 4, sqft: 2150, type: "Independent House", epc: "B", distance: 0.4, lat: 13.0030, lng: 80.2680, diffs: [{ label: "Very similar", type: "positive" }, { label: "Same energy rating", type: "neutral" }, { label: "Similar size", type: "neutral" }] },
        40: { id: 40, address: "Plot 5, Kalakshetra Colony", postcode: "600090", rent: 98000, letDate: "2026-02-20", similarity: 87, bedrooms: 4, sqft: 2200, type: "Independent House", epc: "A", distance: 0.5, lat: 13.0050, lng: 80.2620, diffs: [{ label: "Better energy rating", type: "positive" }, { label: "Slightly larger", type: "neutral" }, { label: "Heritage colony", type: "positive" }] },
        41: { id: 41, address: "House 22, Thiruvanmiyur East Coast Rd", postcode: "600041", rent: 91000, letDate: "2026-04-05", similarity: 83, bedrooms: 4, sqft: 2050, type: "Independent House", epc: "B", distance: 0.9, lat: 12.9900, lng: 80.2600, diffs: [{ label: "ECR exposure", type: "neutral" }, { label: "Beach proximity", type: "positive" }, { label: "Smaller", type: "negative" }] },
        42: { id: 42, address: "House 8, Mylapore Mada Street", postcode: "600004", rent: 93000, letDate: "2026-01-18", similarity: 80, bedrooms: 4, sqft: 2080, type: "Independent House", epc: "C", distance: 3.5, lat: 13.0340, lng: 80.2680, diffs: [{ label: "Lower energy rating", type: "negative" }, { label: "Further away", type: "negative" }, { label: "Temple area culture", type: "positive" }] },
        43: { id: 43, address: "Plot 14, Indira Nagar Adyar", postcode: "600020", rent: 99500, letDate: "2026-03-25", similarity: 78, bedrooms: 4, sqft: 2280, type: "Independent House", epc: "A", distance: 0.6, lat: 13.0080, lng: 80.2510, diffs: [{ label: "Better energy rating", type: "positive" }, { label: "Larger", type: "positive" }, { label: "Premium pocket", type: "positive" }] }
    },

    // Chat suggestions
    chatSuggestions: [
        "Why this price?",
        "Explain comparable #3",
        "How does this compare to last quarter?",
        "What if energy rating was C?",
        "Show market trends"
    ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MockData;
}
