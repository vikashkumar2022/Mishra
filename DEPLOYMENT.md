# Deployment Guide

## Quick Deployment Steps

### 1. Update User Details
Before deploying, update the `USER_DETAILS` object in `server.js`:

```javascript
const USER_DETAILS = {
    user_id: "your_name_ddmmyyyy", // Format: firstname_lastname_ddmmyyyy
    email: "your.email@vit.ac.in",
    roll_number: "your_roll_number"
};
```

### 2. Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts and your API will be live!

### 3. Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Connect your GitHub repository
3. Deploy automatically

### 4. Deploy to Render

1. Go to [render.com](https://render.com)
2. Connect your GitHub repository
3. Select "Web Service"
4. Use Node.js environment
5. Build command: `npm install`
6. Start command: `npm start`

### 5. Deploy to Heroku

1. Install Heroku CLI
2. Create a new app:
```bash
heroku create your-app-name
```

3. Add a Procfile:
```
web: node server.js
```

4. Deploy:
```bash
git push heroku main
```

## Testing Your Deployed API

Once deployed, test your API endpoint:

**POST** `https://your-domain.com/bfhl`

Example request:
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

## GitHub Repository Setup

1. Create a new repository on GitHub
2. Add the remote:
```bash
git remote add origin https://github.com/yourusername/bfhl-api.git
```

3. Push to GitHub:
```bash
git branch -M main
git push -u origin main
```

## Important Notes

- Make sure your deployed URL ends with `/bfhl`
- Test all three examples from the question paper
- Submit the URL in the format: `https://your-domain.com/bfhl`
- Ensure CORS is enabled for frontend testing
- The API returns all numbers as strings as required

## Environment Variables (Optional)

For production, you can use environment variables:

```javascript
const USER_DETAILS = {
    user_id: process.env.USER_ID || "vikas_mishra_29082001",
    email: process.env.EMAIL || "vikas.mishra@vit.ac.in",
    roll_number: process.env.ROLL_NUMBER || "21BCE0001"
};
```
