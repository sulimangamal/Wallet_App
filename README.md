# Wallet_App

Monorepo for the Wallet App mobile client and backend API.

## Structure

```text
Wallet_App/
|- frontend/   Expo React Native app
|- backend/    Express API
```

## Stack

- Frontend: Expo, React Native, Expo Router, Clerk
- Backend: Express, Neon Postgres, Upstash Redis rate limiting

## Prerequisites

- Node.js 20+
- npm
- Expo Go or Android/iOS emulator for the mobile app
- Neon database
- Upstash Redis instance
- Clerk application

## Environment Variables

### Frontend

Create `frontend/.env` from `frontend/.env.example`.

Required values:

- `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `EXPO_PUBLIC_API_URL`

Example:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
EXPO_PUBLIC_API_URL=https://your-api-domain.example.com/api
```

### Backend

Create `backend/.env` from `backend/.env.example`.

Required values:

- `DATABASE_URL`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `API_URL`
- `PORT`
- `NODE_ENV`

Example:

```env
DATABASE_URL=postgresql://username:password@host/database
UPSTASH_REDIS_REST_URL=https://your-upstash-instance.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_upstash_rest_token
API_URL=http://localhost:5001/api/health
PORT=5001
NODE_ENV=development
```

## Install

Install dependencies in each app:

```bash
cd frontend
npm install

cd ../backend
npm install
```

## Run Locally

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a second terminal:

```bash
cd frontend
npm start
```

## Publish Notes

- Do not commit real `.env` files.
- Configure production environment variables in your hosting providers instead of Git.
- `frontend/constants/api.js` now reads `EXPO_PUBLIC_API_URL` from environment variables.
- Previous standalone repo history was preserved in `.repo-history/` during the monorepo conversion and is ignored by Git.

## Suggested Repository Name

`Wallet_App`
