# AGENTS.md

## Project Overview
- **Project:** Typhm Portfolio — an automation-first personal portfolio for internal systems, workflow automation, data processing, and AI-assisted operations tools.
- **Target user:** Small businesses, ecommerce owners, and clients who need websites, design assets, or workflow automation.
- **My skill level:** Intermediate.
- **Stack:** Next.js App Router, TypeScript, Tailwind CSS, static content data.

## Commands
- **Install:** `npm install`
- **Dev:** `npm run dev`
- **Build:** `npm run build`
- **Test:** No dedicated test runner yet. Use `npm run lint` and `npm run build`.
- **Lint:** `npm run lint`

## Design Rules
- Read `DESIGN.md` before writing or changing UI.
- Follow the dark-canvas design system: near-black background, white display type, charcoal cards, white pill CTAs, and blue only for links or focus states.
- Use gradient spotlight cards sparingly. One or two per long page is enough.
- Keep CSS `letter-spacing: 0` for implementation safety.
- Use assets from `/Users/typhm/Downloads/Portfolio website stock` only as source material.
- Copy only selected, optimized assets into `public/assets`.
- Do not import PSD files, `.wpress` backups, or the entire stock folder.

## Do
- Read existing code before modifying anything.
- Match existing patterns, naming, and style.
- Handle errors gracefully. No silent failures.
- Keep changes small and scoped to what was asked.
- Run lint/build after changes to verify nothing broke.
- Ask clarifying questions before guessing when a decision cannot be found in the repo.

## Don't
- Install new dependencies beyond the standard Next.js/Tailwind stack without asking.
- Delete or overwrite files without confirming.
- Hardcode secrets, API keys, or credentials.
- Rewrite working code unless explicitly asked.
- Push, deploy, or force-push without permission.
- Make changes outside the scope of the request.

## When Stuck
- If a task is large, break it into steps and confirm the plan first.
- If you can't fix an error in 2 attempts, stop and explain the issue.

## Testing
- Run existing checks after any change.
- Add focused tests when a test runner exists and the change introduces behavior.
- Never skip or delete tests to make things pass.

## Git
- Small, focused commits with descriptive messages.
- Never force push.

## Response Style
- Always respond with clear and concise messages.
- Use plain English when explaining to the user.
- Avoid long sentences, complex words, or long paragraphs.
