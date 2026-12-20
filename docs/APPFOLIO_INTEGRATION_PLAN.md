# AppFolio integration plan

AIM already uses AppFolio. This website links to verified hosted pages. It does not scrape listings, invent portal URLs, or call undocumented AppFolio APIs.

## Verified live URLs

| Config key | URL | Status |
| --- | --- | --- |
| `appfolio.availableRentals.url` | https://aimmanagement.appfolio.com/listings | Verified |
| `appfolio.residentPortal.url` | https://aimmanagement.appfolio.com/connect/users/sign_in | Verified |
| `appfolio.rentalApplications.url` | https://aimmanagement.appfolio.com/listings | Verified. Each live listing includes its own Apply Now link. |

## Pending confirmation

| Config key | Current value | Until confirmed |
| --- | --- | --- |
| `appfolio.ownerPortal.url` | `null` | Show a notice and send owners to Contact / the office phone |
| `appfolio.submitMaintenance.url` | `null` | Direct tenants to Resident Access / the Resident Portal or `605.225.8520` |

Never invent an AppFolio owner or maintenance URL.

## Safe integration hierarchy

1. **Hosted links** — current implementation. Buttons open the verified AppFolio pages.
2. **Supported widgets** — only if AppFolio provides an official embed for this account and Melanie & Riley approve it.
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

After those values are set, the header utility buttons will open the confirmed URLs instead of the pending-confirmation notice.
