# AppFolio integration plan

AIM already uses AppFolio. This website links to verified hosted pages and embeds AppFolio’s official listings widget. It does not scrape listings, invent portal URLs, or call undocumented AppFolio APIs.

## Verified live URLs

| Config key | URL | Status |
| --- | --- | --- |
| `appfolio.availableRentals.url` | https://aimmanagement.appfolio.com/listings | Verified |
| `appfolio.residentPortal.url` | https://aimmanagement.appfolio.com/connect/users/sign_in | Verified |
| `appfolio.rentalApplications.url` | https://aimmanagement.appfolio.com/listings | Verified. Each live listing includes its own Apply Now link. |

## Live listings embed

The official AIM-blue themed AppFolio embed is live on `/available-rentals`. Before any AppFolio portal, listing, or embed route opens, visitors review and agree to AIM’s Privacy Policy. Consent is cached in `localStorage` under `aim_privacy_consent_v1`. After agreement, the page loads AppFolio’s hosted listings iframe (`https://aimmanagement.appfolio.com/listings`) with:

- `theme_color=#0083C2`
- `theme_font=Inter, system-ui, sans-serif`
- `filters[order_by]=date_posted`
- AppFolio’s official `postMessage` auto-height protocol (`new_height` and `scrollToTop`)

The site does not scrape AppFolio HTML and does not invent listings. Visitors always have an **Open Full Availability on AppFolio** button if the iframe is blocked on mobile or by an ad blocker.

Widget settings live in `src/config/appfolio.ts` as `appfolioWidgetConfig`. `/available-rentals` shows all live listings while `availableRentalsPropertyGroup` is `null`.

The Home page stays free of the full listings iframe while `featuredPropertyGroup` is `null`.

## Optional Home page featured property

Melanie and Riley can show one live featured property on the Home page:

1. In AppFolio, create a Property Group named exactly `Featured`.
2. Add **one** currently marketed property to that group.
3. In `src/config/appfolio.ts`, set:

```ts
featuredPropertyGroup: 'Featured',
```

4. Save and deploy. The Home page then renders the compact AppFolio embed for that Property Group, with a CTA to full availability on AppFolio.

To hide the Home featured slot again, set `featuredPropertyGroup` back to `null`. The Property Group name in AppFolio must match the config string exactly.

`availableRentalsPropertyGroup` can also be set to a Property Group name if `/available-rentals` should show a subset of listings. Leave it `null` to show every live listing.

## Pending confirmation

| Config key | Current value | Until confirmed |
| --- | --- | --- |
| `appfolio.ownerPortal.url` | `null` | Show a notice and send owners to Contact / the office phone |
| `appfolio.submitMaintenance.url` | `null` | Direct tenants to Resident Access / the Resident Portal or `605.225.8520` |

Never invent an AppFolio owner or maintenance URL.

## Safe integration hierarchy

1. **Hosted links** — buttons open the verified AppFolio pages.
2. **Supported widgets** — the official AppFolio listings embed is live on `/available-rentals`. Home stays clean until a Featured Property Group is configured.
3. **Authorized options** — only with written account access and a documented AppFolio integration. Do not add unofficial listing scrapers.

## Exact keys to update later

In `src/config/appfolio.ts`:

```ts
ownerPortal: {
  url: 'PASTE_CONFIRMED_OWNER_PORTAL_URL',
  verified: true,
  status: 'verified',
}

submitMaintenance: {
  url: 'PASTE_CONFIRMED_MAINTENANCE_URL',
  verified: true,
  status: 'verified',
}
```

After those values are set, the header utility buttons will open the confirmed URLs instead of the pending-confirmation notice. Those live AppFolio redirects still go through the Privacy Policy consent gate.
