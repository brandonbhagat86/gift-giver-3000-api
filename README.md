# Backend Server Setup Guide

This guide will help you set up the secure backend server for Gift Giver 3000 that handles API keys and generates AI-powered gift recommendations.

---

## 📋 Prerequisites

Before you begin, make sure you have:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Check your version: `node --version`

2. **OpenAI API Key**
   - Sign up at: https://platform.openai.com/
   - Create an API key at: https://platform.openai.com/api-keys
   - **Note:** OpenAI API usage costs money. Check pricing at https://openai.com/pricing

---

## 🚀 Quick Start (5 minutes)

### Step 1: Install Dependencies

Open a terminal in the `server` directory:

```bash
cd server
npm install
```

This will install:
- `express` - Web server framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `nodemon` (dev only) - Auto-restart on file changes

### Step 2: Configure API Keys

Create a `.env` file in the `server` directory:

```bash
# On Windows PowerShell:
Copy-Item .env.example .env

# On macOS/Linux:
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API key:

```bash
OPENAI_API_KEY=sk-your-actual-openai-key-here
PORT=3000
NODE_ENV=development
```

⚠️ **IMPORTANT:** Never commit the `.env` file to version control!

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
API endpoint: http://localhost:3000/api/recommendations
Health check: http://localhost:3000/api/health
==========================================
Frontend: http://localhost:3000/index.html
==========================================
✅ OpenAI API key configured
==========================================
```

### Step 4: Access the Application

Open your browser and go to:

```
http://localhost:3000/index.html
```

The app will now use AI to generate personalized gift recommendations! 🎉

---

## 🔧 Development Mode

For development with auto-restart on file changes:

```bash
npm run dev
```

This uses `nodemon` which will automatically restart the server when you make code changes.

---

## 🧪 Testing the Backend

### Health Check

Test if the server is running:

```bash
# Using curl (macOS/Linux/Windows with WSL):
curl http://localhost:3000/api/health

# Using PowerShell:
Invoke-WebRequest -Uri http://localhost:3000/api/health
```

Expected response:
```json
{"status":"ok","message":"Gift Giver 3000 API is running"}
```

### Test Recommendations Endpoint

Create a test file `test-api.js` in the `server` directory:

```javascript
const testData = {
    formData: {
        relationship: "My best friend",
        interests: "Photography, coffee, hiking",
        budget: "$100-200",
        personalityType: "Creative and adventurous"
    },
    score: 75
};

fetch('http://localhost:3000/api/recommendations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(testData)
})
.then(res => res.json())
.then(data => console.log(JSON.stringify(data, null, 2)))
.catch(err => console.error(err));
```

Run it:
```bash
node test-api.js
```

---

## 🏗️ Architecture

```
Frontend (Browser)
      ↓
   HTTP Request
      ↓
Backend Server (Express)
      ↓
   Secure API Call
      ↓
OpenAI API (GPT-4)
      ↓
   AI-Generated Gifts
      ↓
Backend Server
      ↓
   HTTP Response
      ↓
Frontend (Display Results)
```

**Why use a backend?**
- 🔒 **Security**: API keys stay on the server, never exposed to users
- 💰 **Cost Control**: You can implement rate limiting and usage tracking
- 🛡️ **Validation**: Server validates requests before calling external APIs
- 📊 **Analytics**: Track usage patterns and costs

---

## 📁 File Structure

```
server/
├── server.js          # Main Express server
├── package.json       # Dependencies and scripts
├── .env              # API keys (DO NOT COMMIT!)
├── .env.example      # Template for .env
├── .gitignore        # Prevents committing sensitive files
└── README.md         # This file
```

---

## 🔑 Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | - | Your OpenAI API key |
| `PORT` | ❌ No | 3000 | Server port number |
| `NODE_ENV` | ❌ No | development | Environment mode |

---

## 🌐 API Endpoints

### `GET /api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Gift Giver 3000 API is running"
}
```

### `POST /api/recommendations`

Generate gift recommendations.

**Request Body:**
```json
{
  "formData": {
    "relationship": "string",
    "interests": "string",
    "budget": "string",
    "personalityType": "string",
    ...
  },
  "score": 75
}
```

**Response:**
```json
{
  "success": true,
  "recommendations": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 99,
      "priceDisplay": "$99",
      "category": "Category",
      "description": "Description",
      "matchScore": 88,
      "keywords": ["keyword1", "keyword2"],
      "whyThisGift": "Personalized explanation",
      "purchaseUrl": "https://..."
    }
  ],
  "score": 75
}
```

---

## ⚠️ Troubleshooting

### Error: "OPENAI_API_KEY not configured"

**Solution:** Make sure your `.env` file exists and contains a valid API key:

```bash
# Check if .env exists
ls -la .env    # macOS/Linux
dir .env       # Windows

# Make sure it contains your key
cat .env       # macOS/Linux
type .env      # Windows
```

### Error: "Cannot find module 'express'"

**Solution:** Install dependencies:

```bash
npm install
```

### Error: "Port 3000 already in use"

**Solution:** Either:
1. Stop the other process using port 3000
2. Change the port in `.env`:
   ```
   PORT=3001
   ```

### Frontend shows "Backend server not responding"

**Solution:**
1. Make sure the server is running: `npm start`
2. Check console for errors
3. Verify `.env` has valid API key
4. Test health endpoint: `curl http://localhost:3000/api/health`

### OpenAI API errors

**Common issues:**
- **401 Unauthorized**: Invalid API key
- **429 Too Many Requests**: Rate limit exceeded
- **500 Server Error**: Issue with OpenAI service

**Solution:**
1. Verify your API key is correct
2. Check your OpenAI account has credits
3. Review OpenAI status: https://status.openai.com/

---

## 💰 Cost Estimation

OpenAI API pricing (as of Dec 2024):

**GPT-4 Model:**
- Input: ~$0.03 per 1K tokens
- Output: ~$0.06 per 1K tokens

**Typical request cost:**
- ~500 tokens input + ~800 tokens output = ~$0.065 per recommendation

**Budget planning:**
- 100 recommendations ≈ $6.50
- 1,000 recommendations ≈ $65

💡 **Tip:** Start with GPT-3.5-Turbo for lower costs (~10x cheaper)

To use GPT-3.5-Turbo, edit `server/server.js`:
```javascript
model: 'gpt-3.5-turbo',  // Change from 'gpt-4'
```

---

## 🔒 Security Best Practices

### ✅ DO:
- ✅ Keep `.env` file in `.gitignore`
- ✅ Use environment variables for all secrets
- ✅ Implement rate limiting in production
- ✅ Add request validation
- ✅ Use HTTPS in production
- ✅ Monitor API usage and costs

### ❌ DON'T:
- ❌ Commit `.env` file to Git
- ❌ Share API keys in screenshots or logs
- ❌ Hardcode API keys in source code
- ❌ Allow unlimited API requests (prevent abuse)
- ❌ Use development settings in production

---

## 🚢 Deploying to Production

### Option 1: Heroku

1. Create a Heroku app:
   ```bash
   heroku create your-app-name
   ```

2. Set environment variables:
   ```bash
   heroku config:set OPENAI_API_KEY=your-key
   heroku config:set NODE_ENV=production
   ```

3. Deploy:
   ```bash
   git push heroku main
   ```

### Option 2: Railway

1. Connect your GitHub repo to Railway
2. Add environment variables in Railway dashboard
3. Railway will auto-deploy on push

### Option 3: DigitalOcean App Platform

1. Create a new app from your repo
2. Configure environment variables
3. Deploy automatically

### Update Frontend for Production

In `js/api-service.js`, change:
```javascript
baseURL: 'https://your-production-domain.com',
```

---

## 🛠️ Advanced Configuration

### Add Rate Limiting

Install rate limiter:
```bash
npm install express-rate-limit
```

Add to `server.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10 // limit each IP to 10 requests per windowMs
});

app.use('/api/', limiter);
```

### Add Request Logging

```bash
npm install morgan
```

```javascript
const morgan = require('morgan');
app.use(morgan('combined'));
```

### Add API Key Authentication

For additional security, require clients to use an API key:

```javascript
const API_SECRET = process.env.API_SECRET;

app.use('/api/', (req, res, next) => {
    const clientKey = req.headers['x-api-key'];
    if (clientKey !== API_SECRET) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
});
```

---

## 📊 Monitoring

### Track API Usage

Add usage tracking:

```javascript
let requestCount = 0;

app.post('/api/recommendations', async (req, res) => {
    requestCount++;
    console.log(`Total requests: ${requestCount}`);
    // ... rest of code
});
```

### Log Costs (Approximate)

```javascript
const estimatedCost = 0.065; // per request
console.log(`Estimated cost: $${(requestCount * estimatedCost).toFixed(2)}`);
```

---

## 🤝 Support

If you encounter issues:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review server logs in the terminal
3. Test API endpoints manually with curl/Postman
4. Check OpenAI service status: https://status.openai.com/

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [dotenv Documentation](https://github.com/motdotla/dotenv)

---

## 📝 License

This is a prototype application for demonstration purposes.

---

**Built with ❤️ for Gift Giver 3000**
