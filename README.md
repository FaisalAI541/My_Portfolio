# Faisal Ahmad · Engineering portfolio

Next.js App Router with strict TypeScript, local Geist fonts, Tailwind and CSS variables. Pages render on the server. The menu, theme, clipboard actions, project filters and native payment dialog use client components. QR generation loads on demand. There is no database, analytics, external payment processor or client token.

## Local setup

Use Node 24 and npm. From this directory run `npm ci`, then `npm run dev` and open http://localhost:3000. No credentials are required. Use `npm run build` and `npm start` for production. Run the following checks from the project root.

```sh
npm run check
npm run lint
npm test
npm run build
npx playwright install chromium
npm run e2e
```

Playwright starts the built app on port 3100. Set CHROMIUM_PATH to an installed Chromium executable to skip the browser installation. For screenshots, run the app on port 3000 and use `npm run review`, or pass another port with `npm run review -- 3100`. See screenshots/ for both themes and secondary pages. Run `npm run format` to format source.

## Content and privacy

- Edit app/data.ts for contact, UPI and flagship content, app/work/page.tsx for additional projects and app/sections.tsx for the professional profile. Public contact details, payment address and PDF become visible on deployment. Review them before enabling public access.
- app/server.ts fetches only curated public GitHub repository metadata, revalidating after one day. A failed request omits the language and date while preserving local content and source links. No API-supplied URLs or HTML are rendered.
- Add a reviewed, locally authored journal/slug.mdx file and an entry with slug, title, description and ISO date in app/journal/posts.ts. Use plain text level-two headings and fenced blocks with a language. Rebuild to enable navigation, article metadata, reading time, contents, highlighting and sitemap entries. MDX executes code. Never accept remote or untrusted MDX.
- Original PDF SHA-256 is 1a4fa13b18a4a0674343e120a2e719c9a38fe532b816714de1090b0d4a1c0d97. The website uses 2021 as directed. The unmodified PDF lists 2020. The About image is Faisal’s GitHub avatar, a square crop matching the supplied inline portrait. Replace public/images/profile.jpg with the original file when available.
- UPI links and QR codes encode the selected amount and payee. Verify the payee in a compatible app. There is no payment tracking or confirmation. No transfer was performed.

## Evidence and scope

Source snapshots reviewed on the main branch of github.com/FaisalAI541, including build files, service and controller code, tests, authentication and available schema and container configuration.

- Urban_Fix at b9b3a7f uses Spring Boot 3.4.3, Flyway spatial migrations, geography distance queries, scoped administration, optional Redis caching and local rate limits. The WebP is an actual local Vite landing page capture without the API. Dashboard numbers in the image are initial UI values. The diagram traces a report request.
- BookIT at 79002ff uses Spring Boot 4.2.0. The résumé mentions test scaffolding. The snapshot also contains JWT and MockMvc security tests. Inventory consists of two event columns. Redis is provisioned, with no implemented hold or cache workflow identified. No individual seat sales, Kafka or client UI are claimed. The ticket is an illustration. The example JSON is derived from DTOs.
- GetYourFood at a48b918 contains menu and Redux cart components. weatherApp at 7eff5fe fetches OpenWeather data by city. No unverified live demos are linked. The four selected repositories had no detected open-source license. Public visibility alone does not establish licensing.
- Review was source-based. Neither Java backend nor its test suite was run. No claims about production usage, speed or service availability are implied. Browser checks use Chromium. Test native UPI handoff, mobile PDF behavior, assistive technology and Lighthouse on target devices after deployment.

## GitHub and Vercel

1. Create an empty private GitHub repository. From this folder run `git init -b main`, `git add .` and inspect `git status`. After reviewing the public assets, run `git commit -m "Build engineering portfolio"`, `git remote add origin https://github.com/OWNER/REPO.git` with your repository address, then `git push -u origin main`.
2. Import the repository in Vercel using the Next.js preset and Node 24. Keep the root at this directory. Use npm ci and npm run build. Keep preview access protected until approved.
3. Set SITE_URL to the production HTTPS origin without a trailing slash. If omitted, the app uses VERCEL_PROJECT_PRODUCTION_URL or local HTTP. Set the domain under Project Settings → Domains, apply the DNS records Vercel provides and redeploy after verification. This updates canonical URLs, sitemap, robots and social metadata. The custom preview is at /share.
4. On the approved deployment verify /work, /about, /contact, /resume, /sitemap.xml, /robots.txt and /share. Download /resume/Faisal_Java_New_Updated.pdf and compare its SHA-256 above. Confirm contact and UPI recipients before sharing.
