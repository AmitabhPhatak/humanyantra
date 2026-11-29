# HumanYantra site

Plain HTML, no build step. Pages: index, problems, build, advice (Ask Advice), ideas (Heritage Lab), blogs, principles, thanks.
Old URLs (mentor, heritage, read) redirect via netlify.toml.

## Deploy on Netlify
1. Netlify > Add new site > Deploy manually, and drag this folder in (or connect the GitHub repo, publish directory `/`).
2. Point humanyantra.in at the site under Domain management (update DNS at GoDaddy).
3. Netlify > Forms > enable form detection, then redeploy once. Two Netlify forms remain:
   propose-a-tool and submit-an-article (both still reviewed by hand).
4. Forms > Form notifications > add an email alert so you see each submission.

Spam: each form has a hidden honeypot field. Netlify's free tier allows 100 submissions a month.

## Open boards (Supabase)
Problems and Ask Advice read and write directly to the Supabase project `humanyantra-site`
(ref lidvwgbqbuwydffgbgsp) through `sb.js`. No approval step: posts appear immediately.
Tables: `problems`, `problem_claims` (take-ons), `advice_requests`, `advice_responses`.
The browser key in sb.js is the public publishable key. Row-level security lets visitors
read and insert only; they cannot edit or delete. To moderate (spam, private details),
delete rows in the Supabase dashboard. To mark a problem solved, set `status = 'Live'`
plus `tool` and an https `link` on its row in the dashboard.
Nothing asks for email on these boards because everything is public.

## Still to fill in
- "AI, explained plainly" (blogs.html): placeholder box.
- Named experts and mentors on Ask Advice (later).
