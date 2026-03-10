# Backend

Express API for Wallet_App.

For full project setup, environment variables, and repository structure, start with the root [README](../README.md).

## Local Setup

Create `backend/.env` from `backend/.env.example`.

Required variables:

- `DATABASE_URL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `API_URL`
- `PORT`
- `NODE_ENV`

Install dependencies:

```bash
npm install
```

Start the API in development:

```bash
npm run dev
```

Start the API in production mode:

```bash
npm start
```
