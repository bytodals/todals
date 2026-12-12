# Todals

Personal portfolio, creative archive and private creator workspace for Johanna Todal. Next.js 13 App Router, React 18, TypeScript and plain CSS. No Tailwind dependency.

## Start locally

Use Node.js 20+ (a supported Node version for your target Next.js release). From the repository root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Before publishing, run `npm test`, `npm run typecheck` and `npm run build`.

**Security:** the original locked Next.js 13.5.6 dependency is out of support. This source update deliberately preserves the original dependency lockfile because installing packages and verifying a framework migration were unavailable in the review environment. Do not deploy this version as-is. Upgrade to a currently supported patched Next.js release, follow its migration guide (especially async `cookies()` and route `params` in newer versions), update the lockfile, run tests and add production login rate limiting before exposing the private workspace. See https://nextjs.org/support-policy and https://nextjs.org/docs/app/getting-started/upgrading.

## Configuration

Copy `.env.example` to `.env.local` (never commit it). Generate two independent strong random strings, e.g. run `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` twice.

- `PERSONAL_ACCESS_CODE`: at least 16 characters, ideally random. Use a new code, not any old hardcoded demo code.
- `SESSION_SECRET`: at least 32 characters. Keep it server-only.
- `NEXT_PUBLIC_ENABLE_ANALYTICS`: defaults to false. Enable Vercel Analytics and Speed Insights only after reviewing privacy/consent requirements.

The personal workspace uses a signed, expiring HttpOnly cookie. The dashboard layout and each page check it server-side; logout clears it. Add a managed auth provider and rate limiting before storing sensitive personal data or enabling production writes. This is a minimal single-owner prototype, not a fully audited auth system.

## Where to edit

| File | Purpose |
| --- | --- |
| `src/lib/constants.ts` | Site URL, contact email, menu and verified social/professional links |
| `src/content/projects.ts` | Portfolio entries, status, case-study sections, screenshots and links |
| `src/content/social.ts` | Curated post permalinks and embed URL validation |
| `src/app/globals.css` | Shared tokens and base CSS |
| `src/styles/public.css` | Public site design |
| `src/styles/workspace.css` | Dashboard and login |
| `src/components/public/ProjectArchive.tsx` | Home selection and full archive filters |
| `src/components/public/CaseStudyCard.tsx` | Shared archive-style project card |
| `src/components/public/SocialHub.tsx` | Social cards, homepage and full page |
| `src/components/public/SocialEmbed.tsx` | Opt-in isolated provider previews |

## Portfolio content

The existing concept entries keep their slugs but are labelled as concepts. Unsupported results and demo testimonials were removed. The Todals entry describes the actual source architecture and is marked in development. Add your CactusCult case study only after confirming permission to publish, then add real project screenshots, verified results and repository/Figma links. The homepage selects entries with `featured: true`. Add a public CV PDF and set `cvHref` plus LinkedIn/GitHub in `professionalLinks` when ready. Confirm the contact email: the old footer used `todals@hotmail.com`, while the old contact page used `hello@todals.com`; the footer address is now used consistently.

## Social integrations

All existing profile links, including Pinterest, Ko-fi and Throne, are centralized. `/socials` displays profile cards; `/links` is a compact profile link landing page. The homepage never loads third-party social embeds.

To enable Instagram and Threads previews, paste a public Instagram post or reel URL and a public Threads post URL into `featuredPosts` in `src/content/social.ts`. TikTok creator preview is preconfigured for @todals. Users must explicitly click Load before an iframe with official provider markup and script is created. The sandbox intentionally does not allow same-origin privileges; if a platform rejects sandboxed rendering or a browser blocks it, the external link remains available. Preview sizing and live provider behavior need browser verification. Providers can process visitor data after loading; review your privacy notice. Reference: https://github.com/meta/meta-embeds-for-wordpress and https://developers.tiktok.com/docs/en/embed-creator-profiles/.

These are curated embeds, not authenticated API feeds. Automatic post sync, analytics, publishing and token refresh require separate platform developer apps and authorized server-side access. Never expose API secrets in public environment variables or the browser. The workspace's Ideas, Notes and Archive are retained as honest empty-state prototypes; no persistence or automatic sync is implemented yet.

## Deployment checklist

1. Copy the cleaned sources onto a new branch and remove the files listed in `CHANGELOG.md` in your existing repository. Keep your local `.git` and `.env.local`.
2. Upgrade Next.js and dependencies as described above; configure environment variables in the host.
3. Run a clean install, typecheck, build and test at phone/tablet/desktop sizes.
4. Verify all public routes, filters, project detail pages, opt-in embeds, login failure, successful login, direct unauthenticated dashboard access, expiry and logout.
5. Confirm email, professional links, availability, CV and portfolio evidence; add a branded Open Graph image before sharing. Add a privacy notice and rate limiting before enabling analytics/private data.

See `CHANGELOG.md` for cleanup and known limitations.
