# Discrv Dash — Product Discovery with AI Assist

Mini end-to-end product discovery experience:

- **Backend API**: serves a small product catalog + an **LLM-backed** “ask” endpoint
- **Frontend**: Next.js UI to browse products and use a natural-language “Ask” box

---

## Tech stack

- **Backend**: Node.js + Express + TypeScript (`backend/`)
- **Frontend**: Next.js (App Router) + Tailwind + Framer Motion (`frontend/`)
- **LLM**: OpenAI / OpenAI-compatible via `OPENAI_BASE_URL`

---

## API

### `GET /api/products`

Query params (optional): `category`, `q`, `minPrice`, `maxPrice`

Response:

```json
{ "products": [...], "count": 8 }
```

### `POST /api/ask`

Body:

```json
{ "query": "budget laptops" }
```

Response:

```json
{
  "query": "budget laptops",
  "productIds": ["p_lap_aurora_14"],
  "summary": "…",
  "products": [{ "...": "..." }]
}
```

If the LLM is not configured, you’ll get **503** with a safe message.
If the LLM provider fails/times out, you’ll get **502** with a safe message.

---

## Setup & run (local)

### 1) Backend

```bash
cd backend
npm install
```

Create `.env` (copy from `.env.example`) and set:

- `OPENAI_API_KEY` (**required** to use `/api/ask`)
- `OPENAI_BASE_URL` (optional; default `https://api.openai.com/v1`)
- `OPENAI_MODEL` (optional; default `gpt-4o-mini`)

Run:

```bash
npm run dev
```

Backend runs at `http://localhost:8787`.

### 2) Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env.local` (copy from `frontend/.env.example`) and set:

- `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:8787`)

Run:

```bash
npm run dev
```

Open:

- Home: `http://localhost:3000` (if busy, Next.js will pick the next free port)
- Dashboard: `/dashboard`

---

## What’s implemented

- **Catalog**: 8 in-memory products with `id`, `name`, `category`, `price`, `description`, `tags`, `rating`
- **Backend endpoints**:
  - `GET /api/products` list + filters
  - `POST /api/ask` LLM prompt includes product context and returns structured JSON
- **Frontend**:
  - Product list (cards)
  - Natural-language “Ask” input with loading/error states + AI summary display

