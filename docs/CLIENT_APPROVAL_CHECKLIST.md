# Client approval checklist

For Melanie R. Bobby and Riley, before GitHub Pages deployment.

## AppFolio links

- [x] Owner Portal URL verified: https://aimmanagement.appfolio.com/oportal/users/log_in shows the Aberdeen Investment Management Owner Portal sign-in page.
- [ ] Confirm a dedicated Request Maintenance URL, or confirm that tenants should keep using the Resident Portal and `605.225.8520`.
- [ ] Confirm that Available Rentals should continue to point to https://aimmanagement.appfolio.com/listings.
- [ ] Confirm that Resident Portal should continue to point to https://aimmanagement.appfolio.com/connect/users/sign_in.

## Team

- [ ] Confirm Melanie R. Bobby’s bio stats currently shown: Broker, Owner; female-owned property management business; full-time Real Estate Broker; 13 years’ experience managing properties in Aberdeen, SD and surrounding rural towns; serving 30 property owners and over 200 tenants.
- [ ] Decide whether to show Melanie’s direct cell `605.725.3130`. It is stored in `src/config/team.ts` and currently hidden (`showDirectPhone: false`).
- [ ] Provide Riley’s title, biography, and photo. The About page currently shows a pending-confirmation card and `riley@aim.management` only.

## Contact and forms

- [ ] Confirm the public email should remain `info@aim.management`.
- [ ] Choose the contact-form path: keep `mailto:` (current), or approve Formspree / Web3Forms and provide the form ID or access key.
- [ ] Confirm the public reach-us note: “Call or email anytime. Online resident and owner portals are open 24/7.”

## Local guides

- [ ] Review the four Aberdeen guide pages: Renting in Aberdeen, Choosing a Property Manager, Living in Aberdeen, and Rent & Utility Assistance.
- [ ] Confirm the official local resource links and phone numbers in `src/config/localResources.ts` are still current.

## Launch

- [ ] Review the preview site on desktop and mobile.
- [ ] Approve GitHub Pages deployment.
- [ ] Choose a Cloudflare DNS cutover window for `aim.management`.
- [ ] After cutover, confirm HTTPS on `https://aim.management/` and that AppFolio links still open correctly.

## Intentionally omitted

- Insurance pages and insurance marketing from the previous site
- 5th Street Storage / CCStorage
