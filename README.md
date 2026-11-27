# 📈 Stock Market Agent

An agent that provides real-time stock market analysis in **English** and **Kannada**, shown on screen and delivered to WhatsApp.

## How it works
1. **Submit**: The web UI (or any HTTP client) posts market data to `POST /api/analyze-stocks`.
2. **AI Analysis**: Gemini analyzes the data and produces a summary plus bilingual analysis.
3. **WhatsApp Delivery**: The formatted `whatsappMessage` is sent to your phone via **TextMeBot**.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment** (copy `.env.example` to `.env`):
   ```
   GEMINI_API_KEY=...
   WHATSAPP_PHONE=+91XXXXXXXXXX
   TEXTMEBOT_API_KEY=...
   PORT=3004
   ```

3. **Run the Service**:
   ```bash
   node server.js
   ```
   Open http://localhost:3004

## API
- `POST /api/analyze-stocks` — body: raw market data JSON (e.g. top gainers/losers) → `{ success, data: { summary, analysis_en, analysis_kn, whatsappMessage }, whatsapp: { sent, detail } }`
- `GET /status` — health check.

## Deployment
- **Frontend**: static `public/` on Netlify (see `netlify.toml`). Set the Render URL in `public/config.js`.
- **Backend**: Render web service (see `render.yaml`).

## Project Structure
- `server.js`: Express API + Gemini analysis + TextMeBot delivery.
- `public/`: web UI.
- `data/`: storage for analysis history.
- `n8n/`: legacy workflow, superseded by direct TextMeBot delivery.
