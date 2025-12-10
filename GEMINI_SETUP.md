# 🎁 Gemini Pro Setup Guide

## Quick Setup for Gift Giver 3000

I've updated your backend to use **Google's Gemini Pro** instead of OpenAI! Here's how to get started.

---

## 🚀 Getting Started (3 Steps)

### Step 1: Get Your Gemini API Key

**Option A: Using Google AI Studio (Recommended)**

1. Go to: **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account (you can use your Meta email if it's linked to Google)
3. Click **"Get API key"** or **"Create API key"**
4. Select **"Create API key in new project"** or choose an existing project
5. Copy the API key

**Option B: Using Google Cloud Console**

1. Go to: **https://console.cloud.google.com/**
2. Create a new project or select existing one
3. Enable the **Generative Language API**
4. Go to **APIs & Services > Credentials**
5. Create credentials > **API key**
6. Copy the API key

### Step 2: Configure Your Server

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

Create your `.env` file:

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY=AIzaSy...your-actual-key-here
PORT=3000
NODE_ENV=development
```

### Step 3: Start the Server

```bash
npm start
```

You should see:
```
==========================================
🎁 Gift Giver 3000 Backend Server
==========================================
Server running on http://localhost:3000
✅ Gemini API key configured
==========================================
```

### Step 4: Open the App

```
http://localhost:3000/index.html
```

**Done!** 🎉 Your app now uses Gemini Pro for AI-powered recommendations!

---

## 🔑 About Gemini API Keys

### Free Tier
- **60 requests per minute**
- **1,500 requests per day**
- **1 million tokens per day**
- Perfect for development and testing!

### Paid Tier (Pay-as-you-go)
- Higher rate limits
- Better for production use
- Check pricing: https://ai.google.dev/pricing

### Cost Comparison
- **Gemini Pro**: FREE up to rate limits, then ~$0.00025/1K characters
- Much more cost-effective than OpenAI for this use case!

---

## ✨ What Changed?

### Updated Files

1. **`server/server.js`**
   - Changed from OpenAI API to Gemini API
   - Updated request/response format
   - Better error handling for Gemini's response format

2. **`server/.env.example`**
   - Changed `OPENAI_API_KEY` to `GEMINI_API_KEY`
   - Updated documentation links

3. **Documentation**
   - This file! Quick reference for Gemini setup

---

## 🧪 Testing

### Test 1: Health Check
```bash
curl http://localhost:3000/api/health
```

Expected:
```json
{"status":"ok","message":"Gift Giver 3000 API is running"}
```

### Test 2: Generate Recommendations
1. Open `http://localhost:3000/index.html`
2. Fill in the gift wizard
3. Click "Generate with Gift Giver 3000"
4. Watch Gemini Pro generate recommendations! ✨

---

## ⚠️ Troubleshooting

### Error: "GEMINI_API_KEY not configured"

**Solution:**
```bash
# Check if .env exists
dir server\.env        # Windows
ls server/.env         # Mac/Linux

# Make sure it contains your key
type server\.env       # Windows
cat server/.env        # Mac/Linux
```

### Error: 400 Bad Request from Gemini

**Possible causes:**
- Invalid API key format
- API key restrictions (check Google Cloud Console)
- Request quota exceeded

**Solution:**
1. Verify your API key is correct
2. Check API is enabled in Google Cloud Console
3. Review quota limits at: https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com/quotas

### Error: 403 Forbidden

**Solution:**
- Your API key may have restrictions
- Go to Google Cloud Console > Credentials
- Edit your API key and remove application/API restrictions
- Or create a new unrestricted key for development

### Rate Limit Exceeded (429)

**Solution:**
- Free tier: 60 requests/minute
- Wait a minute and try again
- Or upgrade to paid tier

---

## 🔒 Security Notes

### API Key Security
✅ **DO:**
- Keep API key in `.env` file only
- Add `.env` to `.gitignore` (already done)
- Use different keys for dev/prod
- Restrict API key by IP or referrer in production

❌ **DON'T:**
- Commit `.env` to version control
- Share API keys in screenshots
- Use production keys in development

### Google Cloud Security Best Practices
1. **Enable billing alerts** to monitor costs
2. **Set quota limits** to prevent unexpected charges
3. **Use API key restrictions** in production
4. **Rotate keys** periodically

---

## 🚀 Deploying to Production

### Update API Key Settings

Before deploying, configure API restrictions:

1. Go to **Google Cloud Console > Credentials**
2. Edit your API key
3. Under **API restrictions**, select **Restrict key**
4. Choose **Generative Language API**
5. Under **Application restrictions**:
   - For websites: Add your domain to **HTTP referrers**
   - For servers: Add IP addresses to **IP addresses**

### Deploy to Hosting Platform

Same as before - use Heroku, Railway, or DigitalOcean:

```bash
# Set environment variable on hosting platform
GEMINI_API_KEY=your-key-here
```

---

## 📊 Monitoring Usage

### Check Quota Usage

1. Go to: **https://console.cloud.google.com/apis/dashboard**
2. Select your project
3. View **Generative Language API** metrics
4. Monitor:
   - Requests per day
   - Token usage
   - Error rates

### Enable Billing Alerts

1. Go to **Google Cloud Console > Billing**
2. Set up **budget alerts**
3. Get notified when approaching limits

---

## 🆚 Gemini vs OpenAI Comparison

| Feature | Gemini Pro | OpenAI GPT-4 |
|---------|------------|--------------|
| **Free Tier** | ✅ Yes | ❌ No |
| **Cost** | FREE (with limits) | ~$0.065/request |
| **Rate Limit (Free)** | 60/min, 1500/day | N/A |
| **Quality** | Excellent | Excellent |
| **Speed** | Fast | Fast |
| **Best For** | Development, Testing | Production (if budget allows) |

---

## 💡 Tips & Tricks

### Optimize Token Usage

1. Be concise in prompts (reduce input tokens)
2. Request specific output formats (JSON)
3. Use system prompts effectively

### Handle Response Variations

Gemini sometimes wraps JSON in markdown:
```json
```json
{ "gifts": [...] }
```
```

Our server automatically handles this! ✨

### Model Selection

Current model: `gemini-pro`

Other options (update in `server.js`):
- `gemini-1.5-pro` - Newer, more capable
- `gemini-1.5-flash` - Faster, lighter

---

## 🔗 Useful Links

- **Google AI Studio**: https://aistudio.google.com/
- **Gemini API Docs**: https://ai.google.dev/docs
- **Pricing**: https://ai.google.dev/pricing
- **Quota Management**: https://console.cloud.google.com/apis/dashboard
- **API Key Management**: https://console.cloud.google.com/apis/credentials

---

## ❓ FAQ

**Q: Can I use my Meta email to sign up?**
A: Yes! If your Meta email is a Google account or linked to one, you can use it directly at https://aistudio.google.com/

**Q: Is Gemini Pro really free?**
A: Yes! The free tier includes 60 requests/minute and 1,500/day. Perfect for development.

**Q: Which is better, Gemini or GPT-4?**
A: Both are excellent! Gemini Pro is free and great for development. GPT-4 has slightly better reasoning but costs money.

**Q: Can I switch back to OpenAI?**
A: Yes! I can help you set up a dual-provider system or switch back anytime.

**Q: What if I hit rate limits?**
A: Wait a minute and try again, or upgrade to pay-as-you-go for higher limits.

---

## 🎉 You're All Set!

Your Gift Giver 3000 now uses:
- ✅ **Google Gemini Pro** for AI recommendations
- ✅ **FREE API** with generous limits
- ✅ **Secure backend** protecting your keys
- ✅ **Graceful fallback** to mock data

**Start generating personalized gift recommendations!** 🎁

---

**Last Updated**: December 2025
**Need Help?** Check troubleshooting section above or the main `server/README.md`
