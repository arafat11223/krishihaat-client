# KrishiHaat Client

KrishiHaat is a farm-to-home harvest pre-order platform connecting buyers with verified farmer groups in Bangladesh.

## Live Application
https://krishihaat-client-blush.vercel.app

## Technology
- Next.js 16 and React 19
- TypeScript
- Tailwind CSS
- Better Auth
- TanStack Query and Axios
- React Hook Form and Zod
- Lucide React and Sonner

## Features

### Buyer
- Browse available harvest batches
- View crop, district, harvest date and pricing
- Place harvest orders
- View order history and payment status
- Retry pending payments

### Operator
- Create and manage harvest batches
- Track harvest quantities
- Update batch delivery status

### Admin
- View dashboard statistics
- Manage buyers and operators
- Verify operator accounts
- Manage crop information

### General
- Responsive user interface
- Login and registration
- About and Contact pages
- Payment status pages
- Role-based navigation

## Setup

Install dependencies:

npm install

Create a `.env.local` file:

NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_AUTH_URL=http://localhost:5000

## Development

npm run dev

## Production Build

npm run build

## Lint

npm run lint

## Backend API

https://krishihaat-server-ux2l.onrender.com

## Deployment

https://krishihaat-client-blush.vercel.app