# KrishiHaat Client

KrishiHaat is a farm-to-home harvest pre-order platform connecting buyers with verified farmer groups in Bangladesh.

## Live Application
https://krishihaat-client-blush.vercel.app

## Technology
- Next.js 16, React 19, TypeScript
- Tailwind CSS
- Better Auth
- TanStack Query and Axios
- React Hook Form and Zod
- Lucide React, Sonner, Framer Motion and Recharts

## Features

### Buyer
- Browse and search harvest batches.
- Place harvest orders.
- View order history and payment status.
- Retry pending payments.

### Operator
- Create and manage harvest batches.
- Track harvest quantities.
- Update batch delivery status.

### Admin
- View dashboard statistics.
- Manage buyers and operators.
- Verify operator accounts.
- Manage crop information.

### General
- Responsive interface and role-based navigation.
- Login and registration.
- About and Contact pages.
- Payment status pages.
- Loading, error and custom 404 pages.
- SEO metadata, robots.txt and sitemap.xml.

## Requirements
- Node.js 20 or later
- npm
- Running KrishiHaat backend

## Installation

```bash
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

## Development

```bash
npm run dev
```

## Production

```bash
npm run build
npm start
```

## Lint

```bash
npm run lint
```

## Backend API
https://krishihaat-server-ux2l.onrender.com

## GitHub
https://github.com/arafat11223/krishihaat-client

## Deployment
https://krishihaat-client-blush.vercel.app