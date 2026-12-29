GramLedger | Cloudflare Workers and D1
Use a personal PC with current Node.js LTS. Run from this extracted folder:
npx wrangler@4 login
npx wrangler@4 deploy
npx wrangler@4 secret put EDIT_KEY

Set a long random private key in the terminal prompt. Visitors can read/export all rows. Only use fictional demo records. Writes are disabled until the key is set. Database starts empty. No data is copied from the private site. Use cwireds as your account subdomain if available. Check the deployment URL printed by Wrangler. Use a fresh Worker name if gramledger already exists in your account.
To rebuild after editing app.jsx: npm ci then npx esbuild app.jsx --bundle --minify --outfile=public/app.js
