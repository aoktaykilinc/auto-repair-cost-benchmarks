# Embeddable repair-quote sanity widget

A zero-dependency, client-side educational checker for conventional U.S. and Canadian passenger vehicles and light trucks. [Try the live demo](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/widgets/embed-demo.html).

## Embed in a website

Paste this HTML into an HTML-capable article, forum or site-builder block:

```html
<div data-quoteshield-widget>
  <a href="https://quoteshield.seeitasone.com/try" target="_blank" rel="nofollow noopener">Powered by QuoteShield</a>
</div>
<script src="https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/widgets/quote-sanity-widget.js" defer></script>
```

Include the script once per page; add as many containers as needed before page initialization. Each has independent controls and styles scoped to a shadow root. The static link is a progressive fallback when scripts or Shadow DOM are unavailable. Use the script directly or self-host a reviewed copy (including its bundled snapshot); no build, API key, account, package installation or server is required.

## Data, currencies and interpretation

- The checker reads [benchmarks-2026.json](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026.json) relative to the script URL. If the file fails to load, is blocked by CSP/CORS, or fails schema checks, it uses an embedded snapshot of the 20 scenarios from edition 2026.12.18. The displayed dataset edition and source identify which was used. When changing the snapshot, regenerate its selected fields from the JSON; the release workflow checks parity.
- USD bounds are hypothetical same-scope parts/required consumables plus combined labor inputs. Taxes, separate fees, core deposits, discounts/credits and unrelated work are excluded. The typical-hours field is a synthetic scenario label, not a measured distribution or book time. The [methodology](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026/) distinguishes these scenarios from published U.S. price references and individual provider examples.
- CAD mode provides **no CAD dollar reference bounds or FX conversion**. It displays the selected scenario's hypothetical hours, CAD guidance and local arithmetic using the user's own figures. Changing currency clears all amount/rule entries to avoid silently relabeling currency.
- Blank inputs are unknown, not zero. Enter 0 explicitly when an item has no charge. The widget compares USD parts plus labor only when both are supplied; separately lists the entered fee and calculates its share of labor and subtotal if denominators are positive. Optional disclosed fee percentage, basis and maximum check that specific rule only (before tax; no assumed standard fee or legal cap). A difference is a clarification question, not a verdict.
- Scenario-specific overlap notes are questions about combined and incremental tasks, not automatic labor discounts or vehicle-specific guidance. No determination of safety, urgency, charge legality or repair necessity is made.

## Security, privacy and CSP

The script does not upload entered amounts, use storage, set cookies, or include telemetry. It makes one optional credential-free GET for the public JSON on initialization; the host and network infrastructure can still see ordinary asset requests. As with all third-party scripts, direct embedding gives that script the host page's privileges; the host's own scripts may also access widget inputs. Review or self-host the script if this matters.

For the hosted script, allow `https://aoktaykilinc.github.io` in your existing CSP `script-src` and (for the live dataset) `connect-src`. If `connect-src` or CORS blocks the fetch, the bundled snapshot works. The widget injects a static shadow-root style element; restrictive `style-src` can block styling (controls remain usable). Do not weaken a site's CSP merely for the embed. A Trusted Types policy requiring trusted HTML can block the static template; the attribution fallback remains. Prefer the isolated iframe below if host policy prohibits third-party scripts or inline styles. No inline script, eval or plugin is needed.

```html
<iframe
  src="https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/widgets/embed-demo.html"
  title="QuoteShield repair-quote sanity checker"
  width="100%" height="1100"
  loading="lazy"
  sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox">
</iframe>
```

Permit the project origin in `frame-src`. This embeds the demo including its snippet and methodology; resize as needed or let it scroll. Omit `allow-same-origin` for an opaque origin; the snapshot works if the JSON fetch is blocked, and clipboard permission may be denied (then use manual copying). Popups permit the attribution and methodology links to open. For stricter isolation omit popup permissions, but provide an accessible attribution link outside the frame. Hosts may reject scripts or frames entirely; in that case link to the demo.

## Attribution and license

Original widget code and synthetic dataset fields: **QuoteShield / Auto Repair Cost Benchmarks, 2026**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The widget adapts the 2026.12.18 synthetic dataset into an interactive checker. Keep the visible “Powered by QuoteShield” link to [the browser preview](https://quoteshield.seeitasone.com/try) and the [dataset/methodology link](https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/data/benchmarks-2026/), identify modifications when adapting, and preserve the license link. This license does not imply endorsement or grant trademark rights.
