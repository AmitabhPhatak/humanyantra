# HumanYantra site

Plain HTML, no build step. Pages: index, problems, build, toolkit, community, ideas (Heritage Lab, ideas from AI Pulse), consciousness (standalone write-up, no longer linked from Ideas), blogs (with one page per post in blogs/), pulse (India AI Pulse, including the Indian datasets, models and resources section), health (live AQI widget, Medapp card, evidence-labelled articles), principles (linked from the footer), thanks.
Old URLs (mentor, heritage, read) redirect via netlify.toml.

## Deploy on Netlify
1. Netlify > Add new site > Deploy manually, and drag this folder in (or connect the GitHub repo, publish directory `/`).
2. Point humanyantra.in at the site under Domain management (update DNS at GoDaddy).
3. Netlify > Forms > enable form detection, then redeploy once. Three Netlify forms:
   propose-a-tool, submit-an-article and ai-consultation-feedback (all read by hand).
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

## Blogs
Every post lives on the site as its own page: `blogs/<slug>.html` (for example
`blogs/indias-ai-opportunity.html`). Each page is self-contained HTML that shares
`blogs/post.css` for the article text. The posts first published on Substack were copied here
in December 2026; each one links back to its Substack original under the title.

To edit a post, open its file in blogs/ and change the text between `<article class="post">`
and `</article>`. Commit, and Netlify publishes it.

To add a post:
1. Copy `blogs/_template.html` to `blogs/your-post-slug.html` (lowercase, words joined by hyphens).
2. Follow the notes at the top of the template: title, summary, category, date, then the post
   itself in plain HTML (paragraphs, headings, lists, quotes, code, tables, images in blogs/images/).
3. On blogs.html, copy one card in the "Blogs and research" list, point it at the new page and
   update its category, date, title and summary. Newest first. To feature a post, change the big
   green card at the top instead.

India AI Pulse editions stay on pulse.html and are not listed under Blogs.

## Still to fill in
- Named experts and mentors in the Community (later).

## India AI Pulse
pulse.html is a running news feed, newest first, rendered from `pulse-news.json`. Each story has
id, date (YYYY-MM-DD), topic, title, summary, why, source, url, and optionally when (display date),
build (build idea), idea (link to its Ideas card), blog (link to a related post), blogLabel (link text for it; defaults to "Read a guide and a draft response") and key (true = shown in Key stories).
Upcoming events live in `pulse-events.json` and are replaced each week.
Global stories use the topic "World": 2–3 a week, only when the "why" can say plainly what changes for people in India.
"Global stage" is for global companies or forums acting in India; "World" is for things that happen elsewhere but reach India.
In the weekly email they go in a "From the world, for India" section after the India stories.
Weekly email versions for Substack live in pulse/email-YYYY-MM-DD.html.



## Navigation
Top nav order: Ideas, India AI Pulse, Health, Build & Community, Blogs, Toolkit; Principles lives in the footer of every page (ideation first, publication and distribution second). Build & Community is one tab: Problems, Build and Community stay as three pages with a shared sub-nav (`#involve-subnav`) under the header. Indian datasets, models and resources live on pulse.html (`#india-resources`). When changing the nav, update every page including blogs/*.html (links there start with `/`).
