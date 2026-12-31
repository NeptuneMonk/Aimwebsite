# Aberdeen Investment Management Inc. website

Static marketing site for **Aberdeen Investment Management Inc. (AIM)** in Aberdeen, South Dakota.

This repository holds the 11-page AIM marketing site for GitHub Pages preview and later custom-domain launch. It is a React + Vite + TypeScript + Tailwind CSS site with no backend.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run typecheck
npm run build
npm run preview
```

## Configuration

Edit these files instead of hunting through page components:

| File | Purpose |
| --- | --- |
| `src/config/site.ts` | Business name, NAP, reach-us note, email, map, Google review link, contact-form provider |
| `src/config/appfolio.ts` | Verified AppFolio URLs, official listings-embed settings, and the pending Maintenance placeholder |
| `src/config/navigation.ts` | Header utility links, main nav, footer columns |
| `src/config/team.ts` | Melanie R. Bobby profile and Riley placeholder |
| `src/config/seo.ts` | Per-page titles, descriptions, and keywords |
| `src/data/privacyPolicy.ts` | Verbatim Aberdeen Investment Management Privacy Policy and Messaging Privacy Policy |
| `src/config/faqs.ts` | Tenant, owner, and local-guide FAQs used on-page and in JSON-LD |
| `src/config/localResources.ts` | Verified Aberdeen, Brown County, and South Dakota resource links |

### Contact form

The Contact page form in `src/config/site.ts` uses `provider: 'web3forms'` and submits directly to the office inbox at `info@aim.management`. The public access key is stored in `web3formsAccessKey`.

To fall back to a prefilled email, set `provider: 'mailto'`. Formspree remains available if a form ID is supplied:

```ts
contactForm: {
  provider: 'web3forms', // or 'mailto' / 'formspree'
  formspreeFormId: '',
  web3formsAccessKey: 'your-access-key',
}
```

## Pages

- `/` Home
- `/property-management`
- `/available-rentals`
- `/tenant-resources`
- `/owner-resources`
- `/about`
- `/contact`
- `/renting-in-aberdeen`
- `/choosing-a-property-manager`
- `/living-in-aberdeen`
- `/rent-assistance-aberdeen`
- `/privacy-policy` (verbatim main Privacy Policy and Messaging Privacy Policy; `/privacy` redirects here)
- `/owners` and `/owner` redirect to `/owner-resources`

Insurance content and 5th Street Storage are intentionally omitted.

## GitHub Pages preview and custom domain

Vite `base` comes from `VITE_BASE_PATH` and defaults to `/`.

Preview build for this project site (`https://neptunemonk.github.io/Aimwebsite/`):

```bash
VITE_BASE_PATH=/Aimwebsite/ npm run build
```

Custom domain build (`https://aim.management/`):

```bash
VITE_BASE_PATH=/ npm run build
```

The GitHub Actions workflow `.github/workflows/deploy-pages.yml` builds `dist/` and deploys to GitHub Pages on push to `main` or `workflow_dispatch`. If a custom domain is enabled (`public/CNAME` or the `CUSTOM_DOMAIN` repository variable), the workflow uses base `/` and copies `CNAME` into the Pages artifact. Otherwise it uses `/${{ github.event.repository.name }}/` (`/Aimwebsite/` for this repository), even when Pages has not finished provisioning.

Direct loads of routes such as `/property-management` are supported by copying `index.html` into each route folder at build time, including aliases such as `/owners` and `/owner`. Unknown paths stay on `404.html`, which GitHub Pages serves with HTTP 404 and `noindex`.

### Custom domain on Cloudflare

1. In the GitHub repository, enable Pages and set the custom domain to `aim.management`. GitHub Actions deployments use this Pages setting for the domain; keep `public/CNAME` in the repo so the workflow builds for root `/`.
2. `public/CNAME` contains `aim.management`. The repository variable `CUSTOM_DOMAIN` can also be set to `aim.management`.
3. In DNS for `aim.management`, point the apex/`www` records at GitHub Pages as documented by GitHub, and keep HTTPS enabled.
4. Wait for DNS and certificate issuance, then confirm `https://aim.management/` serves this site.

Nick approved publishing this source to the repository. Keep the client checklist in `docs/CLIENT_APPROVAL_CHECKLIST.md` for remaining launch confirmations.

## Related docs

- `docs/APPFOLIO_INTEGRATION_PLAN.md`
- `docs/CLIENT_APPROVAL_CHECKLIST.md`
- `docs/GOOGLE_ADS_ANCHORS.md`
