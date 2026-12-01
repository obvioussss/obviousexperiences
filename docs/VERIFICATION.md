# Verification — 12 November 2026

- TypeScript: passed.
- Compiled Vinext/Cloudflare Worker build: passed.
- Eight automated form/API tests: passed. Covers product selection, conditional Portal fields, invalid inputs/spam, bilingual summaries, missing configuration, origin/content type/JSON/size rejection, provider acknowledgement, fixed recipient, retry idempotency, provider errors/timeouts.
- Compiled Worker browser checks in Chromium: homepage and experience pages, FR/EN, at 390, 768 and 1440 px. All 18 combinations returned HTTP 200 with one H1, no horizontal overflow, no broken loaded images and no JavaScript exceptions.
- Reduced-motion preference: automatic film playback disabled.
- Full browser form: Portal + mural selection, language change preserves choices, complete questionnaire, editable summary, actual missing-configuration response preserves answers, simulated acknowledged success. One request for the successful submission; no real email sent.
- Screenshots are in ignored `output/playwright/`.

Email secrets are configured on the private Site, but real provider delivery and recipient inbox receipt have not been tested. Mirror footage remains unavailable and is explicitly represented by a concept illustration. Safari/device-native testing has not been performed.

## Sculptural redesign

Inspired by the visible Fragment Studio composition (12 November 2026); Made to Disrupt returned a Cloudflare 521 error. Existing FR/EN content, form logic and API remain unchanged. New CSS perspective artwork, one-time scroll reveals, asymmetrical experience chapters and redesigned product/contact layouts. Motion respects reduced-motion preferences, and decorative looping transforms pause offscreen.

Validated in the in-app browser at 390, 768 and 1280 px across FR/EN home, all three FR products and EN contact: no horizontal overflow, one H1 per page, no broken loaded images, no console errors/warnings. Portal selection still activates its conditional questions and advances to the name field.

## Möbius-inspired proposal

New white/black direction based on visual inspection of mobius.framer.website. Oversized sans-serif wordmark, three selectable image previews with animated stacking, large editorial headings, neutral forms and product pages. Copy, bilingual routes and email API preserved. The initial cinematic draft was superseded before publication. New Portal poster extracted from existing Portal footage. No third-party imagery or fabricated references added.


## EXPERIENCE screen hero — 2026-11-12
- Replaced overlapping cards with a 16:9 screen, explicit product selectors and by Obvious signature.
- Added staggered title entrance, media fade and selector/link hover motion; reduced-motion CSS disables new effects. Existing video reduced-motion gate retained.
- Browser checks FR/EN at 390, 768, 1280 px: one H1, no overflow, no broken images, 16:9 media.
- Keyboard product selection, selected states, destination URLs, muted video and pause verified. Switching away removes the video; cleanup explicitly pauses it.
- Reduced motion checked in source; OS preference was not changed for this run. No emails sent.


## Agency opening — 2026-11-12
- Replaced the tall stacked opening with a compact Experience / by obvious masthead and asymmetric media stage. Header identity updated to match.
- FR/EN checked at 390, 768, 1440 pixels without horizontal overflow. At 1440x780 the complete media sits between y293 and y691; at 390px it sits between y286 and y542.
- Product selectors activate via keyboard; caption/link and illustration disclosure update. No browser console warnings/errors.
- Letter entrance, curtain media reveal, active-row fill, rotating graphic on hover and arrow feedback respect reduced-motion rules.
- Typecheck and production build passed; original enquiry/API unchanged.


## White ink-shader opening — 2026-11-13
- Replaced the home video/preview index with Experiences by Obvious, SVG line drawing and interactive WebGL ink with RGB edge separation. User chose fluid ink over the initial contour sketch.
- Two-pass feedback shader, bounded render resolution, 30fps scheduling, offscreen/background suspension and idle stop. No WebGL dependency added.
- Pointer gestures and Enter/Escape keyboard controls exercised in browser; WebGL compile and rendering succeeded without console errors.
- FR/EN at 390, 768, 1440 px: no horizontal overflow, zero home video elements. Existing three-column product gallery and form preserved.
- Reduced-motion and WebGL failure branches inspected in code; preference override and GPU context-loss injection not exercised. Static title/navigation/line geometry remain available without the shader.
- Typecheck and Vinext build passed. No email sent.
