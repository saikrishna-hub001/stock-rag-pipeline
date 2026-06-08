# Real-Time Stock Market RAG Pipeline
### Built by Sai Krishna Pothana | Data Engineer

**Stack:** Kafka → Spark Structured Streaming → PostgreSQL → RAG (Llama 3 via Groq — FREE)

---
hello
## 🚀 Deploy to Vercel (5 minutes, completely free)

### Step 1 — Get your FREE Groq API Key
1. Go to https://console.groq.com
2. Sign up — no credit card needed
3. Click **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

### Step 2 — Push to GitHub
```bash
git init
git add .
git commit -m "Stock RAG Pipeline"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/stock-rag-pipeline.git
git push -u origin main
```

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → sign in with GitHub
2. Click **Add New Project** → import your repo
3. Go to **Environment Variables** and add:
   - Key:   `GROQ_API_KEY`
   - Value: `gsk_your_key_here`
4. Click **Deploy**
5. ✅ Live at `https://stock-rag-pipeline.vercel.app`

---

## 📁 Project Structure (Vercel-ready)

```
stock-rag-pipeline/
├── index.html        ← Frontend dashboard (served at /)
├── api/
│   └── query.js      ← Serverless function (served at /api/query)
├── package.json
├── vercel.json
└── .gitignore
```

---

## 💻 Run Locally

```bash
npm install
npx vercel dev
# → Open http://localhost:3000
# (requires Vercel CLI: npm i -g vercel)
```

---

## 💬 Example RAG Queries

- "Which stock has the highest price right now?"
- "Give me a full market summary"
- "Which stocks are above their 30-tick average?"
- "How many Kafka events have been processed?"

---

## 🔧 Tech Stack

| Layer        | Technology                      |
|--------------|---------------------------------|
| Streaming    | Apache Kafka (simulated)        |
| Processing   | Spark Structured Streaming      |
| Storage      | PostgreSQL                      |
| RAG / LLM    | Llama 3 8B via Groq (free)      |
| Backend      | Vercel Serverless Function      |
| Frontend     | Vanilla JS + Chart.js           |
| Deployment   | Vercel (free tier)              |
