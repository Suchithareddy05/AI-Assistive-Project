# VoltFix

Full-stack electrician booking platform with:

- JWT auth for customer, admin, and electrician roles
- Service marketplace and booking flow
- QR payment with mock verification
- Nearest-electrician auto assignment using the Haversine formula
- Flipkart-style order tracking timeline
- PDF invoice download
- Booking history and booking details
- Support tickets and reviews
- Admin panel and electrician dashboard

## Project structure

```text
voltfix/
  client/   React + Vite + Tailwind frontend
  server/   Express + MongoDB backend
```

## Demo credentials after seeding

- Admin: `admin@voltfix.com` / `admin123`
- User: `user@voltfix.com` / `user123`
- Electrician: `rakesh@voltfix.com` / `electric123`

## Local setup

1. Copy `server/.env.example` to `server/.env`
2. Copy `client/.env.example` to `client/.env`
3. Start MongoDB locally
4. Install packages:
   - `npm install`
5. Seed sample data:
   - `npm run seed`
6. Start both apps:
   - `npm run dev`

Frontend runs at `http://localhost:5173`

Backend runs at `http://localhost:5000`

## Deploy

Recommended setup:

- Frontend: Vercel
- Backend API: Render
- Database: MongoDB Atlas

### 1. Deploy MongoDB

Create a MongoDB Atlas cluster and copy the connection string for `MONGO_URI`.

### 2. Deploy the backend on Render

Render can use [render.yaml](/Users/Mounika/Desktop/New%20folder/voltfix/render.yaml).

Backend root:

- `server`

Required environment variables on Render:

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN=7d`
- `CLIENT_URL=https://your-frontend-domain.vercel.app`
- `MERCHANT_UPI_ID=voltfix@upi`
- `SUPPORT_EMAIL=support@yourdomain.com`
- `SUPPORT_PHONE=+91-9876543210`

Start command:

- `npm start`

After deploy, your API URL will look like:

- `https://your-render-service.onrender.com/api`

### 3. Deploy the frontend on Vercel

Project root for Vercel:

- `client`

Set this environment variable in Vercel:

- `VITE_API_URL=https://your-render-service.onrender.com/api`

SPA routing is already handled by [client/vercel.json](/Users/Mounika/Desktop/New%20folder/voltfix/client/vercel.json).

### 4. Seed production or staging data

Do not use demo passwords for real production. For a test deployment, you can connect to the deployed database and run:

- `npm run seed --workspace server`

Use this only for a demo/staging environment.

## Key routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/services`
- `POST /api/bookings`
- `POST /api/payments/qr`
- `PATCH /api/payments/:id/verify`
- `GET /api/invoices/:bookingId/download`
- `POST /api/support`
- `POST /api/reviews`

## Notes

- QR verification is mocked for local development.
- Invoice PDFs are generated on demand.
- Booking assignment prefers the nearest available electrician whose skills match the requested service.
- For real production, replace mock payment verification and demo seed credentials.
