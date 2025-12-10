# Deploying Gift Giver 3000 Backend to Render.com

## Step 1: Create a GitHub Repository for the Server

1. Go to [GitHub](https://github.com) and create a new repository called `gift-giver-3000-api`
2. In your terminal, navigate to the server folder and push it:

```bash
cd server
git init
git add .
git commit -m "Initial commit - Gift Giver 3000 Backend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gift-giver-3000-api.git
git push -u origin main
```

**Important:** Make sure `.env` is in your `.gitignore` (it should be already) so you don't expose your API key!

---

## Step 2: Deploy to Render.com

1. Go to [Render.com](https://render.com) and sign up (free, no credit card)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account if prompted
4. Select your `gift-giver-3000-api` repository
5. Configure the service:
   - **Name:** `gift-giver-3000-api`
   - **Region:** Choose closest to you
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`

6. Click **"Advanced"** and add environment variable:
   - **Key:** `GROQ_API_KEY`
   - **Value:** Your Groq API key (from https://console.groq.com/keys)

7. Click **"Create Web Service"**

---

## Step 3: Get Your Render URL

After deployment completes (2-3 minutes), Render will give you a URL like:
```
https://gift-giver-3000-api.onrender.com
```

Test it by visiting:
```
https://gift-giver-3000-api.onrender.com/api/health
```

You should see: `{"status":"ok","message":"Gift Giver 3000 API is running"}`

---

## Step 4: Update Your Frontend

Edit `js/api-service.js` and update line 11 with your actual Render URL:

```javascript
serverUrl: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000'
    : 'https://YOUR-ACTUAL-RENDER-URL.onrender.com',  // <-- UPDATE THIS
```

---

## Step 5: Re-upload to Protohub

Upload your updated frontend files to Protohub. The app will now call your Render backend!

---

## Notes

- **Free tier limitations:** Render's free tier spins down after 15 minutes of inactivity. First request after idle may take 30-60 seconds.
- **Logs:** View logs in Render dashboard → your service → "Logs" tab
- **Updates:** Push to GitHub and Render will auto-deploy

---

## Troubleshooting

### "Service unavailable" or timeout
- Check Render dashboard for deployment errors
- Verify GROQ_API_KEY is set in environment variables

### CORS errors in browser console
- The server is configured to allow Protohub and Render domains
- If using a different frontend host, add it to the CORS config in `server.js`

### "Invalid API key"
- Double-check GROQ_API_KEY in Render's environment variables
- Make sure there are no extra spaces
