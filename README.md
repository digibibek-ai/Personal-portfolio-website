# DIGIBIBEK

Premium AI marketing consultant portfolio website for Bibek Bhandari.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Next.js API routes

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Lead APIs

- `POST /api/contact`
- `POST /api/consultation`

Both endpoints validate consultation requests and store leads in a database-ready server module. Email notification payloads are prepared as structured data and can be connected to Resend, SendGrid, or another provider later.

## Deployment

Deploy on Vercel for the simplest production setup:

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Use the default Next.js build command: `npm run build`.
4. Add real environment variables later for email, analytics, or database integrations.

## Content Updates

- Brand details: `lib/constants.ts`
- Services: `lib/data/services.ts`
- Blog seed posts: `lib/data/blog.ts`
