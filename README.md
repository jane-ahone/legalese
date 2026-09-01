This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## What a reviewer actually does

They land on the repo from a link on your CV. They spend maybe thirty seconds deciding whether to keep reading. In that time they want to know: what is this, does it run, and is it any good.

Most READMEs answer none of those above the fold. They open with an installation section.

## The order that works

**1. One line, then a picture.**

The repo description field at the top of the GitHub page — the one most people leave empty — is the first thing rendered. Fill it. Then in the README, immediately: a screenshot or a short GIF.

This is the single highest-value change you can make. A reviewer who can see the thing in two seconds keeps reading. One who has to imagine it leaves. For Legalese, a GIF of the nested sidebar navigating Book → Part → Chapter with the search bar in action does more than three paragraphs.

**2. Live link, made obvious.**

`legalese-swart.vercel.app` should be a large, unmissable link directly under the screenshot, not buried at the bottom. If it takes scrolling to find, it doesn't exist.

**3. What it is and why it exists — three sentences maximum.**

The problem, not the features. For Legalese: the Penal Code exists as a PDF that's effectively unsearchable for anyone who isn't a lawyer. That's the sentence.

**4. Stack — one line, no badges.**

`Next.js · Express · PostgreSQL · pgvector` and nothing more. Badge walls read as filler.

**5. Decisions — this is the section that matters.**

Everything from the last message goes here. Three or four decisions, each with the constraint, the choice, and the alternative you rejected. This is the part that separates your repo from the thousand other portfolio projects, and almost nobody includes it.

For Legalese that's the self-referencing hierarchy, keeping Express decoupled from Next.js, static generation for chapter pages, and section-level chunking for retrieval.

**6. Known limitations — include this.**

"Section-level chunking loses context when a provision spans sections; overlapping windows would likely help" is a stronger signal than any feature list. It says you evaluated your own work. Reviewers notice it precisely because so few people write it.

**7. Running it locally — last, and short.**

Clone, install, env vars, run. Four lines. Nobody is running it, but its absence looks careless.

## What to delete

Feature bullet lists. Contributing guidelines on a solo project. Long installation walkthroughs. Roadmaps of things you'll never build. Anything that pads.

A tight README that fits on two screens beats a comprehensive one nobody scrolls.

## Three things outside the README

**Pin your repos.** GitHub lets you pin six on your profile. If they're unpinned, a reviewer sees whatever you touched most recently — which might be a half-finished experiment.

**Add topics to each repo.** They're searchable and they take ten seconds.

**Your commit history is part of the artifact.** A repo with one commit called "initial commit" containing an entire application tells a reviewer nothing, or worse. Meaningful commits with real messages are evidence of process. This matters more from Week 1 onwards, since every micro-build gets its own repo — those are being read as a body of work, not individually.

## Where the AI postmortem lives

In the Mbeka Radio README, as its own section after Decisions. Something like: which parts were AI-generated, what you rewrote and why, and two or three suggestions you rejected with the reasoning. Hiring managers have said repeatedly they don't care that you used an assistant — they care whether you can defend the result. That section is the proof, and it's rare enough to be memorable.

---

If you want, paste the current Legalese README and I'll rewrite it as a worked example you can pattern the others on.


CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pg_textsearch;
