# Changelog

## 1.6.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.5.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card places its status pill again (a new drawing or a new width).

## 1.5.0 - 2026-12-23

### Features
- Technitium DNS: new `advanced_blocking` option (YAML and visual editor) for servers filtered by the **Advanced Blocking** app. The native blocking switch, its pause buttons and the blocked zones are left out, so the card no longer says *Paused* while the app filters; the queries, blocked queries and ratio stay (#45).
- With a switch of your own in `entities.protection`, the card shows the app's state and pauses or resumes it; the README has a ready-made one. A binary sensor there shows the state only, with nothing to press.

### Fixes
- Technitium DNS: with a blocking switch set in `entities.protection`, a pause no longer presses the integration's buttons, which act on native blocking only. The switch can be a helper too (`input_boolean`).

## 1.4.7 - 2026-12-10

### Fixes
- Translations: a card built before its language file had loaded, and not yet on the page (the masonry view adds its cards one by one, a cached view keeps them detached, the iOS app's cold start), stayed in English. Every card given a config is now redrawn once the file is in, attached or not. A file that fails to load is fetched again after 1, 2, 4, 8 then 16 s, and the language picked in Home Assistant is fetched at once along with the page's.
- Buttons follow the ha-* charter: the switch chips and the pause popup's buttons (durations, Cancel) are outlined on a see-through face instead of a grey fill, a switch that is on with an accent outline, accent text and accent icon, 18 px radius, 13 px medium text; hover with a light accent face and outline.

## 1.4.6 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.4.5 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.4.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.4.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.4.2 - 2026-11-20

### Fixes
- The status pill is placed from the card's first frame: it was measured before Home Assistant's `<ha-card>` had laid out its content (0 px wide), so for a frame it showed on the wrong line (under the title, or beside it when it belongs under it), sometimes changing the card's height, before jumping to its place. It is now fitted once the card is drawn.
- Mini card: the detail button has an accessible name (`aria-label`) and is a plain button (`type="button"`).
- README: the mini cards row of the screenshots table no longer repeats the Technitium full card.
- Technitium DNS: the server is also found when the integration names its device model otherwise than "DNS Server" — the device that carries the total queries sensor (its DHCP clients have none).
- Card picker: the descriptions of both cards name Technitium DNS beside AdGuard Home and Pi-hole.

### Performance
- Visual editors: a state change only hands the new `hass` to the form; its schema and data are rebuilt when the language or the registries change.

### Maintenance
- CHANGELOG: the status pill entry of 1.4.0, left above the first version, moved into its section.
- Tests: a browser test checks that the cards never move the dashboard: a state change of another entity writes nothing in the card, a change of its own entities patches it in place (no node replaced, pictures kept) and its height stays the same on every frame.

## 1.4.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.4.0 - 2026-11-17

### Features
- **Animated illustrated header** on both cards (90 px): the DNS requests run along a pipe through a shield, over a 10 px network strip edge to edge. Protection on: the good requests pass, the bad ones are stopped at the shield, with the blocked count; off or paused: every request goes through an open amber shield; unavailable: nothing flows and the strip turns red. The round icon keeps the status colour and the AdGuard Home / Pi-hole / Technitium badge; the status pill stays clickable.
- Night picture when `sun.sun` is below the horizon or in dark mode; `illustration_theme: day | night` forces it, `illustration: false` brings back the classic header. Both options are in the visual editors. Animations stop under « reduce motion ».
- README: **animated captures** (GIF, light and dark) of the banner: protection on, protection off and night.
- Night picture with the dark theme even while the sun is up
- **Status pill on the title line** of every header (illustrated or classic, full and mini cards): right after the title, in the shield icon's colour, only when the whole title and its whole label fit there, otherwise on its own line under the subtitle (then kept to one line), and only its dot when even that does not fit in the banner or the card is 200 px wide or less (measured on the rendered card, so that it fits in every language); still a blocking control. The mini card shows it in its header instead of its footer. The mini card's expand/collapse button is a 24 px frosted round button in the banner's top-right corner.

## 1.3.2 - 2026-11-14

### Fixes
- Mini card visual editor: **Show title** and **Show subtitle** are now offered, as well as the full card options shown in its detailed view (`show_stats`, `show_details`, `show_switches`, `show_versions`).
- README: `entities` is marked YAML only (the visual editor keeps it).

## 1.3.1 - 2026-11-13

### Fixes
- Closing on a tap elsewhere now works on iOS (Safari and the companion app): a tap on something that is not clickable sent no click to the page, so the Pi-hole pause popup and the detailed view of the mini card stayed open. The press and the release are caught instead; a press in the card released outside of it and a scroll do not close anything.
- Leaving the card (another dashboard view, a conditional card hidden) brings it back in its default state: popup closed, mini card compact.
- **Clicks lost under an update**: Home Assistant updates the card several times a second. The card is patched in place, but an element appearing in front of the one pressed (a chip, a row) shifted its siblings between the press and the release, so that the click could land on another element or nowhere (a switch, the pause button or a duration that did not react). The card is no longer updated while a press is in progress; the pending update is drawn right after the click, or after the release when no click follows.

## 1.3.0 - 2026-11-12

### Features
- `show_title` and `show_subtitle` options (also in the visual editor) hide the header's title and its subtitle, separately, for a card placed under a section heading of its own (asked in juju35/ha-vehicle-card#72).

## 1.2.0 - 2026-11-11

### Features
- **Technitium DNS** ([#11](https://github.com/juju35/ha-dns-filter-card/issues/11)): the [technitiumdns](https://github.com/Atlas-Commons/home-assistant-technitiumdns) integration of the Marketplace is found like AdGuard Home and Pi-hole: total and blocked queries, the blocked ratio worked out from both, blocked zones, clients, cached and recursive queries, the ad blocking switch, and the pause through its "Disable Ad Blocking for …" buttons (the durations it offers, or until resumed).
- **Sensors of your choice**: `entities` replaces the sensors found for a tile or a counter (`queries`, `blocked`, `ratio`, `domains`, `clients`…) and the blocking switch (`protection`).

## 1.1.1 - 2026-11-09

### Fixes
- Translations: the cards are defined once the page's language file has arrived (at most 1.5 s; Home Assistant builds a card when its element gets defined), so the first render is already translated instead of English then redrawn; until a language file is in, a missing text reads the English one wherever the card has no fallback of its own.

## 1.1.0 - 2026-11-09

### Performance
- **Translations load on demand**: the bundle keeps English only (114 KB → 70 KB) and each other language is its own `dns-filter-card.i18n.<lang>.js` file next to it, fetched the first time a card needs it. Home Assistant loads every dashboard resource on every dashboard, so each page used to download and parse all 22 languages to use one. Until a language file has arrived (a few milliseconds), texts fall back to English, and the cards redraw once it is there.

### Maintenance
- Build: `scripts/i18n-split.mjs` splits the built bundle and rebuilds every table from the split files to check them (the build fails on any difference); `src/` keeps every language as before.
- Release: every file of `dist/` is attached. Manual installation copies the translation files too.

## 1.0.3 - 2026-11-08

### Changes
- The status pill no longer opens a more-info dialog: a click turns the AdGuard Home protection on or off, or pauses / resumes Pi-hole blocking (the tooltip says what the click does).

## 1.0.2 - 2026-11-08

### Fixes
- No focus ring left around the status pill or a tile after a mouse click opened its more-info dialog (keyboard use keeps it).

## 1.0.1 - 2026-11-08

### Fixes
- Visual editor: the instance selector shows the instance name (« AdGuard Home · AdGuard Home ») instead of its device id.

## 1.0.0 - 2026-11-08

### Features
- First release: **DNS Filter Card** (`custom:dns-filter-card`) and **DNS Filter Mini Card** (`custom:dns-filter-mini-card`) for the AdGuard Home and Pi-hole integrations of Home Assistant.
- Entities discovered through the entity and device registries (`translation_key`), whatever the Home Assistant language; several instances supported, both integrations can be mixed.
- Statistics tiles (DNS queries, blocked, blocked ratio, processing time or domains on lists) with their last 24 hours drawn behind (recorder statistics), detail counters, status pill.
- AdGuard Home: setting switches as chips (protection, filtering, parental control, safe browsing, safe search, query log), filter lists refresh button, update chip.
- Pi-hole: pause button with a durations popup at the top of the card (5 min to 2 h, or until resumed), resume button, Core / FTL / Web versions and update chips.
- Mini card with its detail button, visual editor for both cards, light and dark mode, 22 languages.
