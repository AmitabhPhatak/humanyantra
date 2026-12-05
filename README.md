# HumanYantra site

Plain HTML, no build step. Pages: index, problems, build, toolkit, community, ideas (Heritage Lab, ideas from AI Pulse), consciousness (standalone write-up, no longer linked from Ideas), blogs, pulse (India AI Pulse), principles, thanks.
Old URLs (mentor, heritage, read) redirect via netlify.toml.

## Deploy on Netlify
1. Netlify > Add new site > Deploy manually, and drag this folder in (or connect the GitHub repo, publish directory `/`).
2. Point humanyantra.in at the site under Domain management (update DNS at GoDaddy).
3. Netlify > Forms > enable form detection, then redeploy once. Two Netlify forms remain:
   propose-a-tool and submit-an-article (both still reviewed by hand).
4. Forms > Form notifications > add an email alert so you see each submission.

Spam: each form has a hidden honeypot field. Netlify's free tier allows 100 submissions a month.

## Open boards (Supabase)
Problems and Community read and write directly to the Supabase project `humanyantra-site`
(ref lidvwgbqbuwydffgbgsp) through `sb.js`. No approval step: posts appear immediately.
Tables: `problems`, `problem_claims` (take-ons), `community_posts`, `community_replies`,
`community_helpful` (helpful votes), `community_reports`. `advice_requests` and `advice_responses`
are retired: kept for the record, no longer shown or writable.
The browser key in sb.js is the public publishable key. Row-level security lets visitors
read and insert only; they cannot edit or delete. To moderate (spam, private details),
delete rows in the Supabase dashboard, or set `hidden = true` on a community post or reply.
Anything reported by 3 people is hidden automatically. Each visitor can post 5 times and reply
20 times an hour (`community_rate`, a private table). To mark a help post solved, set `solved = true`. To mark a problem solved, set `status = 'Live'`
plus `tool` and an https `link` on its row in the dashboard.
Nothing asks for email on these boards because everything is public.

## Still to fill in
- Named experts and mentors in the Community (later).

## India AI Pulse
pulse.html is a running news feed, newest first, rendered from `pulse-news.json`. Each story has
id, date (YYYY-MM-DD), topic, title, summary, why, source, url, and optionally when (display date),
build (build idea), idea (link to its Ideas card) and key (true = shown in Key stories).
Upcoming events live in `pulse-events.json` and are replaced each week.
Weekly email versions for Substack live in pulse/email-YYYY-MM-DD.html.

## Network Agent (network.html)
Not linked from the nav yet. Anyone can create an account (Supabase Auth, email + password, confirmed by email),
add up to 10 people and get a weekly brief. Tables in `humanyantra-site`:
`network_people` (each user's people, max 10 by trigger), `network_members` (sign-off name, weekly email on/off),
`network_briefs` (weekly briefs, shown on the page). Row-level security: users see and change only their own rows;
visitors who are not signed in see nothing. Private preview: only amitabhphatak@gmail.com can create an account (database trigger `only_owner_signup`);
the create-account form shows only at network.html#setup. The weekly brief is written by a scheduled Claude task,
saved to `network_briefs`, and emailed from Amitabh's Gmail to his own address. Nobody on the list is ever contacted.
The page has `noindex` and no nav link.
Supabase dashboard > Authentication > URL Configuration must have Site URL `https://humanyantra.in`
and `https://humanyantra.in/network.html` under Redirect URLs, or confirmation links land on the wrong page.
