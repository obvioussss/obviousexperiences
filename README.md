# Obvious Experiences

Bilingual Next.js site for Portal, collaborative murals and Magic Mirror.

## Local development

Node 24. Run `npm ci`, then `npm run dev`. Checks: `npm test` and `npm run build`.

## Deployment

Vercel team: `obvious-art-projects`; project: `obvious-experiences`.
GitHub main branch is the production source; other branches generate previews once connected.

Required server environment variables (Preview and Production):
- `RESEND_API_KEY`: Resend sending key.
- `CONTACT_FROM_EMAIL`: verified sender identity.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain before launch to generate canonical/hreflang URLs. Without it, Vercel's project production URL is used.

The contact route fails with HTTP 503 when email configuration is missing. Mock-provider tests do not establish real email delivery.

## Migration

Copied from the existing Sites checkout on 2026-12-01; only the runtime/hosting configuration and canonical origin changed. Original Sites hosting and Portal website remain independent.

Before public launch: set email secrets, verify provider acknowledgement and inbox receipt with an authorized test, attach the chosen domain, verify DNS and HTTPS, then publish production.
