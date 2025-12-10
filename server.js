// ==========================================
// Gift Giver 3000 - Backend Server
// Secure API proxy for Groq and other AI services
// ==========================================

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        /\.protohub\.cloud$/,
        /\.onrender\.com$/
    ],
    methods: ['GET', 'POST'],
    credentials: true
}));
app.use(express.json());

// Serve static files from the parent directory
app.use(express.static(path.join(__dirname, '..')));

// Health check endpoint
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', message: 'Gift Giver 3000 API is running' });
});

// Generate gift recommendations endpoint
app.post('/api/recommendations', async (req, res) => {
    try {
        const { formData, score } = req.body;

        if (!formData || score === undefined) {
            return res.status(400).json({
                error: 'Missing required fields: formData and score'
            });
        }

        // Check if API key is configured
        if (!process.env.GROQ_API_KEY) {
            console.error('GROQ_API_KEY not configured');
            return res.status(500).json({
                error: 'Server configuration error: Groq API key not set'
            });
        }

        console.log('Generating recommendations for score:', score);

        // Build the prompt
        const prompt = buildPrompt(formData, score);

        // Call Groq API (using llama-3.3-70b-versatile - fast and capable)
        const apiUrl = 'https://api.groq.com/openai/v1/chat/completions';

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful gift recommendation assistant. Always respond with valid JSON only, no markdown or additional text.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 2048,
                response_format: { type: 'json_object' }
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Groq API error:', errorData);
            throw new Error(`Groq API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
        }

        const data = await response.json();

        // Extract text from Groq response (OpenAI-compatible format)
        if (!data.choices || !data.choices[0]?.message?.content) {
            console.error('Unexpected Groq response format:', data);
            throw new Error('Invalid response format from Groq');
        }

        const content = data.choices[0].message.content;

        // Parse the JSON response
        let recommendations;
        try {
            // Remove markdown code blocks if present (fallback)
            const cleanedContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            const parsed = JSON.parse(cleanedContent);

            // Handle if the response is wrapped in a "gifts" or "recommendations" key
            recommendations = parsed.gifts || parsed.recommendations || parsed;

            // Ensure it's an array
            if (!Array.isArray(recommendations)) {
                recommendations = [recommendations];
            }
        } catch (parseError) {
            console.error('Failed to parse Groq response:', content);
            throw new Error('Invalid response format from AI');
        }

        console.log(`Successfully generated ${recommendations.length} recommendations`);

        res.json({
            success: true,
            recommendations: recommendations,
            score: score
        });

    } catch (error) {
        console.error('Error generating recommendations:', error);
        res.status(500).json({
            error: 'Failed to generate recommendations',
            message: error.message
        });
    }
});

// Helper function to build the AI prompt
function buildPrompt(formData, score) {
    return `Generate 6 personalized gift recommendations based on the following information.

**Recipient Information:**
- Relationship: ${formData.relationship || 'Not specified'}
- Age Range: ${formData.ageRange || 'Not specified'}
- Lifestyle: ${formData.lifestyleContext || 'Not specified'}
- Constraints: ${formData.constraints || 'None'}
- Categories to Avoid: ${formData.categoriesToAvoid || 'None'}
- Personality: ${formData.personalityType || 'Not specified'}
- Aspirations: ${formData.aspirations || 'Not specified'}

**Interests & Preferences:**
- Interests: ${formData.interests || 'Not specified'}
- Emotional Tone: ${formData.emotionalTone || 'Not specified'}

**Budget & Logistics:**
- Budget: ${formData.budget || 'Not specified'}
- Gift Style: ${formData.giftStyle || 'Not specified'}
- Relationship Duration: ${formData.relationshipDuration || 'Not specified'}

**Gift Insight Score:** ${score}/100

Return a JSON object with a "gifts" array containing exactly 6 gift objects. Each gift object must have this exact structure:
{
    "gifts": [
        {
            "id": 1,
            "name": "Specific Product Name",
            "price": 95,
            "priceDisplay": "$95",
            "category": "Category Name",
            "description": "Brief, compelling description (max 100 characters)",
            "matchScore": 88,
            "keywords": ["keyword1", "keyword2", "keyword3"],
            "whyThisGift": "Personalized explanation that references specific details from the recipient's profile (2-3 sentences)",
            "purchaseUrl": "https://www.amazon.com/..."
        }
    ]
}

Requirements:
1. Recommend REAL products that can actually be purchased online
2. Include working purchase URLs (Amazon, Etsy, specialty retailers)
3. Match scores should be between 75-95 based on how well the gift fits
4. Stay within the specified budget range
5. Avoid any categories mentioned in "Categories to Avoid"
6. Consider all constraints (allergies, sensitivities, etc.)
7. Make "whyThisGift" highly personalized by referencing their specific interests, aspirations, or personality
8. Ensure diversity in gift categories (don't recommend 6 similar items)

Return ONLY the JSON object, no additional text or markdown.`;
}

// Error handling middleware
app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log('==========================================');
    console.log('🎁 Gift Giver 3000 Backend Server');
    console.log('==========================================');
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api/recommendations`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log('==========================================');
    console.log(`Frontend: http://localhost:${PORT}/index.html`);
    console.log('==========================================');

    if (!process.env.GROQ_API_KEY) {
        console.warn('⚠️  WARNING: GROQ_API_KEY not configured!');
        console.warn('⚠️  Create a .env file with your Groq API key');
        console.warn('⚠️  Get your free key at: https://console.groq.com/keys');
    } else {
        console.log('✅ Groq API key configured');
    }
    console.log('==========================================');
});
