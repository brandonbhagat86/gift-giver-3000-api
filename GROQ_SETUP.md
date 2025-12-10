# Groq API Setup Guide

## Quick Setup (5 minutes)

### Step 1: Get Your Free Groq API Key

1. Go to [Groq Console](https://console.groq.com/keys)
2. Sign up for a free account (Google, GitHub, or email)
3. Click **"Create API Key"**
4. Copy your API key

### Step 2: Configure the App

1. Open the `.env` file in the `server` folder
2. Replace `your_groq_api_key_here` with your actual API key:

```
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Step 3: Start the Server

```bash
cd server
npm install
npm start
```

### Step 4: Open the App

Navigate to: http://localhost:3000

---

## Why Groq?

| Feature | Groq | Gemini |
|---------|------|--------|
| **Speed** | ⚡ Extremely fast (~500 tokens/sec) | Moderate |
| **Free Tier** | Generous (7,000 requests/day) | Limited (60 requests/min) |
| **Rate Limits** | Rarely hit | Frequently rate-limited |
| **Model Quality** | Llama 3.3 70B (excellent) | Gemini 2.0 Flash |

---

## Troubleshooting

### "GROQ_API_KEY not configured"
Make sure your `.env` file exists and contains your API key.

### "Invalid API Key"
Double-check you copied the full API key (starts with `gsk_`).

### "Rate Limit Exceeded"
Groq has generous limits, but if hit:
- Wait a few minutes
- Free tier: 7,000 requests/day, 30 requests/minute

### "Model not found"
The app uses `llama-3.3-70b-versatile`. If there are issues, you can change to `llama-3.1-8b-instant` in `server.js` for faster responses.

---

## Available Groq Models

| Model | Best For |
|-------|----------|
| `llama-3.3-70b-versatile` | Best quality (default) |
| `llama-3.1-8b-instant` | Fastest responses |
| `mixtral-8x7b-32768` | Good balance |

To change models, edit `server.js` line ~52:
```javascript
model: 'llama-3.3-70b-versatile',  // Change this
```

---

## Security Notes

- **Never** commit your `.env` file to Git
- Keep your API key private
- The `.gitignore` file is configured to exclude `.env`
