# RitualicTech landing page

Responsive static landing page for RitualicTech, an AI and business automation consultancy serving organizations across industries. The hero line is “Ritualize the way work gets done.”

## Brand direction

The page uses the supplied RitualicTech logo's deep midnight navy (`#051E36`) and metallic teal-to-cyan palette (`#15CAC0` → `#0C4254`, with bright cyan glints up to `#B6FFFC`). All logo artwork is pure vector SVG built from clean silhouettes with hand-authored gradients, and served from this project:

- `logo-mark.svg` — metallic gear-and-bolt emblem used in the header and footer, beside the brand name.
- `favicon.svg` — the emblem on a rounded light tile used for the browser tab icon.
- `logo.svg` — full stacked lockup (emblem above RITUALIC in midnight navy and TECH in a teal gradient with flanking lines) for any larger or off-site use (social, proposals, etc.).

## Enquiry storage on Vercel

The browser posts to `api/submit-enquiry.js`, a Vercel serverless function. The function validates JSON submissions and writes to the `enquiries` table in Supabase using a server-only secret key. Never put this key in browser code or source control.

To activate submissions:

1. Create a Supabase project and open its SQL Editor.
2. Run `schema.sql` once to create the table and enable row-level security. It includes a status, source, internal notes, and contact/consultation dates for simple lead tracking. It can also add these columns if you created the earlier basic table. Do not add public read or insert policies.
3. In Supabase Settings → API Keys, copy the Project URL and create a **secret key** for the server. A legacy `service_role` key also works if your project only provides that key.
4. In Vercel, open this project's Settings → Environment Variables. Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` for Production (and Preview only if you want test submissions there). Keep the key secret. The code also accepts the legacy `SUPABASE_SERVICE_ROLE_KEY` variable.
5. Add `ALLOWED_ORIGINS` with the exact production site origin, such as `https://ritualictech.in` (no path). Include the `www` origin too only if it serves the site.
6. Redeploy the project so the function receives the new variables.
7. Submit a test enquiry from the production site, then open Supabase → Table Editor → `enquiries` to confirm it arrived. New website leads start with status `new`; update status and internal notes in the table as you follow up.

This folder is the Git repository root, so Vercel's Root Directory should normally remain `./` (the repository root). That lets Vercel detect `api/submit-enquiry.js` and install the dependency from `package.json`.

The form reports an error if saving fails; it never claims success before the database insert completes. A honeypot and server-side validation reduce basic spam and malformed input. Add a dedicated rate-limit or CAPTCHA service if abuse becomes an issue. Add a privacy notice that describes what is collected, why, where it is stored, and how long you retain it before launching collection publicly.

## Local preview

Open `index.html` to preview the visual design. The enquiry endpoint requires Vercel deployment and Supabase environment variables to submit successfully.


## Hero workflow animation

The hero contains an illustrative SVG map: inbound leads route to Sales and a Founder Brief; calendar requests route through the AI Ops Manager to HR/Admin. Five-second packet motion and status badges explain the idea; they do not indicate a live workflow. The diagram remains visible without movement when reduced motion is preferred. Sora headings and DM Sans body copy reinforce the navy/teal identity with a restrained grain and layered surfaces.
