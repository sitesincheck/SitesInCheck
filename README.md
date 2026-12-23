# SitesInCheck - Agency Website Monitoring

A micro-SaaS for agencies to monitor client websites.

## Features
- Uptime monitoring (5-minute intervals)
- SSL certificate tracking
- Form testing
- White-label client reports
- Multi-channel alerts (Email, Slack, SMS)

## Tech Stack
- Next.js 14 (App Router)
- Prisma (PostgreSQL)
- Tailwind CSS
- Stripe (subscriptions)
- Resend (emails)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

4. Set up the database:
   ```bash
   npx prisma migrate dev --name init
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/sitesincheck)

## License

MIT
