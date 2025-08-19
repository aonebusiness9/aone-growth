
# A-One Business Growth Solutions — Next.js Site

## Quick Start (Local)
1) Install Node.js (https://nodejs.org)
2) In this folder, run:
   - `npm install`
   - `npm run dev`
3) Visit http://localhost:3000

## Deploy (Vercel)
- Import to Vercel as a Next.js project.
- To add live chat (Crisp), open `components/CrispChat.js` and replace `REPLACE_WITH_YOUR_CRISP_WEBSITE_ID` with your actual Website ID from Crisp.
- To add a Google Form, paste your `<iframe>` embed inside the Contact section in `pages/index.js`.

## Custom Domain (Summary)
- Add your domain in Vercel > Project Settings > Domains.
- At your domain registrar, set:
  - A record for the root (`@`) to `76.76.21.21` (Vercel)
  - CNAME for `www` to `cname.vercel-dns.com`
- Wait 5–30 minutes for DNS to update.
