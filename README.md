# HumanYantra site

Plain HTML, no build step. Pages: index, problems, build, mentor, heritage, read, principles, thanks.

## Deploy on Netlify
1. Netlify > Add new site > Deploy manually, and drag this folder in (or connect the GitHub repo, publish directory `/`).
2. Point humanyantra.in at the site under Domain management (update DNS at GoDaddy).
3. Netlify > Forms > enable form detection, then redeploy once. Four forms appear:
   post-a-problem, propose-a-tool, become-a-mentor, ask-for-advice.
4. Forms > Form notifications > add an email alert so you see each submission.

Spam: each form has a hidden honeypot field. Netlify's free tier allows 100 submissions a month.

## Still to fill in
- Forum (problems.html): currently a "coming soon" note. Next step is a Supabase forum or a Discord link.
- "AI, explained plainly" (read.html): placeholder box.

## Publishing a problem
Approved submissions live in `problems.json`. Add an entry with a new `id`, a short `title`,
a one-line `detail`, an `area`, and a `status` of `Open`, `Being built` or `Live`
(add `tool` and an https `link` when a tool exists; add `builder` with the person or team's display name once someone takes it on). Push to main and Netlify publishes it.
Never copy submitters' emails or private details into this file: it is public.
