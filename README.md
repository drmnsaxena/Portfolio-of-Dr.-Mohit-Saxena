# Dr. Mohit Saxena — Executive Portfolio

A production-oriented personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Vercel.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and provide a Resend API key.
3. Run `npm run dev` for local development.
4. Run `npm run verify` before deployment.

The sanitized résumé is generated on demand at `/resume.pdf`.

## Publishing controls

Structured content uses `draft`, `verified`, and `hidden` statuses. Public exports filter out everything except verified records. Do not add client-identifying details, private phone numbers, financial values, invented testimonials, or unapproved attributed quotations.

## Deployment

Connect the repository to Vercel, add the environment variables from `.env.example`, and configure `drmohitsaxena.com` after the domain is secured. The contact form sends to the configured `CONTACT_TO_EMAIL` address.

## Rights

No open-source license is granted. All personal content, imagery, and branding are © Dr. Mohit Saxena. All rights reserved.
