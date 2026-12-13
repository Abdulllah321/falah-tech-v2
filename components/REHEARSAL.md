# Rehearsal: Falah Tech services scenes

Gold: `static-card` (framed product-card reference); kept the existing service-card grid and copy, adapting the window crop and Falah palette for three short product stories.

Beats: Workflow review resolves to Ready, then dashboard sync becomes Updated; the active system modules change from Retail to Membership; Architecture, Development, and Deployment progress to Ready. Each scene plays once when visible and holds its result.

Captured: Desktop service layout and 390px mobile layout; light and dark scenes; reduced-motion posters; pause/resume and opening-to-settled states. Browser inspection confirmed each scene's opening, intermediate, and settled content.

Gate: Not passed. `film.mjs --gate` was attempted at 1280px and 390px. It reports `kit override` findings for Stageshow's own `Row` and `Check` styles in Next's bundled stylesheet. A dev capture also reported a hydration mismatch after the verifier injected `data-ss-verification-stage` before React hydrated. Motion captures were inconclusive because of sampling gaps.

Film: `kit override` → removed service-level geometry overrides and moved the copied kit to the documented root `kit/` directory; warnings persist for the kit's own classes. Hydration mismatch → verifier-only attribute injection; not suppressed in application code. Sampling gaps → browser playback was inspected directly instead.

Review: Compared against the existing services layout; the three cards, copy, order, and links remain unchanged. No external geometry overrides remain for the kit's `Row` or `Check`.

Assumptions: The scenes are decorative and hidden from assistive technology; the original service copy and links remain the accessible content.

Unresolved: Stageshow's film gate is not green under Next's bundled CSS and verifier instrumentation.

Not checked: Physical-device touch behavior and browser/device combinations beyond the local desktop browser.

## Delivery loading preview

Gold: `loading` (skeleton geometry and top-to-bottom resolution). Adapted to the Falah Tech palette and delivery-plan copy; no gold/scene side-by-side capture was made.

Beats: Three skeleton rows hold for 850ms, then resolve in reading order with short overlaps. After a 2.2s hold, the cursor presses the Refresh icon, resets the rows to skeletons, and returns home. The loop ends at its opening state.

Captured: Re-filmed 1280px and 390px loops and a 1280px states sheet after adjusting the panel height and distributing the rows evenly. Browser checks at 320px found no horizontal overflow; reduced motion showed all three rows ready with no shimmer. Earlier settled layout checks at 1440, 1024, 980, 800, 600, 390, and 320px found no page or panel overflow.

Gate: Not passed. Re-runs at 1280px and 390px remain inconclusive due to sampling gaps and report six `kit override` warnings for Row styles in the host's bundled CSS. The 1280px states gate still reports a 17.3px `settle snap` on the loading slot and skeleton during resolution; its cause is not isolated. The verifier's injected stage attributes also trigger a Next.js dev hydration mismatch.

Film: `steps in its box` on Refresh → added a transform layer to its label; warning cleared. `covers` on Refresh → moved the scripted target to the icon; warning cleared. Custom Row geometry → removed and replaced the separators with the kit `Divider`; the bundled Row warnings persist. All three captures have sampling gaps and a Next.js dev hydration mismatch from the film verifier's injected stage attributes, so the gate verdict is not a pass.

Review: The updated 1280px and 390px sheets show the full three-row list without the previous unused lower pane; the Refresh action and compact title remain clear. A 320px viewport showed no horizontal overflow. The recorded settle-snap finding remains unresolved.

Assumptions: The preview is decorative and `aria-hidden`; the Refresh control is a scripted illustration, while the site-level motion control pauses it.

Unresolved: The `settle snap`, bundled Row warnings, sampling gaps, and verifier-induced hydration mismatch.

Not checked: Production-mode film capture, side-by-side comparison with the gold, physical-device touch behavior.
