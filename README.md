# ha-dns-filter-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-dns-filter-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-dns-filter-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-dns-filter-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-dns-filter-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-dns-filter-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-dns-filter-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-dns-filter-card)](https://github.com/juju35/ha-dns-filter-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-dns-filter-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/icon.svg" alt="DNS Filter Card (AdGuard Home, Pi-hole)" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-dns-filter-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/adguard.svg" alt="AdGuard Home" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/pihole.svg" alt="Pi-hole" width="64">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/technitium.svg" alt="Technitium DNS" width="64">
</p>

Lovelace cards for Home Assistant to monitor and control your DNS filter — [AdGuard Home](https://adguard.com/adguard-home/overview.html), [Pi-hole](https://pi-hole.net) or [Technitium DNS](https://technitium.com/dns/): DNS queries, blocked queries, blocked ratio, protection status, settings switches and pause at a glance.

The cards are built on top of the [AdGuard Home](https://www.home-assistant.io/integrations/adguard/) and [Pi-hole](https://www.home-assistant.io/integrations/pi_hole/) integrations included in Home Assistant, and of the [Technitium DNS](https://github.com/Atlas-Commons/home-assistant-technitiumdns) integration of the Marketplace: entities are **discovered automatically**, you don't have to pick them one by one, and it works whatever your Home Assistant language.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-dns-filter-card&category=plugin)

| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/adguard.svg" alt="" width="20"> AdGuard Home | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/pihole.svg" alt="" width="20"> Pi-hole | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/technitium.svg" alt="" width="20"> Technitium DNS |
|---|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-adguard-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-adguard.png" alt="adguard card" width="400"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-pihole-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-pihole.png" alt="pi-hole card" width="400"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-technitium-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-technitium.png" alt="technitium card" width="400"></picture> |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-adguard-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-adguard.png" alt="adguard mini card" width="400"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-pihole-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-pihole.png" alt="pi-hole mini card" width="400"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-technitium-dark.png"><img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-technitium.png" alt="technitium mini card" width="400"></picture> |

## Features

- Two cards: a full **DNS Filter Card** and a compact **DNS Filter Mini Card**, of type `custom:dns-filter-card` and `custom:dns-filter-mini-card`
- Three integrations: **AdGuard Home**, **Pi-hole** and **Technitium DNS** — automatic discovery, several instances supported, all can be mixed
- Sensors of your choice for any tile or counter (`entities`), for another DNS filter or a sensor of your own
- Four statistics tiles, one tint each: DNS queries, blocked queries, blocked ratio, and the average processing time (AdGuard Home) or the domains on the block lists (Pi-hole); each tile draws its last 24 hours behind it (recorder statistics, where the sensor keeps them)
- Detail counters: parental control, safe browsing and safe search blocks and the rules count (AdGuard Home); clients, unique domains, cached and forwarded queries, seen clients (Pi-hole)
- Status pill: protection on, protection off (AdGuard Home) or paused (Pi-hole), grey when unavailable; a click turns the AdGuard Home protection on or off, or pauses / resumes Pi-hole blocking
- AdGuard Home: the six setting switches as glass chips (protection, filtering, parental control, safe browsing, safe search, query log), a click toggles them; a refresh button updates the filter lists
- Pi-hole: a **pause** button opens a durations popup at the top of the card (5 min, 15 min, 30 min, 1 h, 2 h, or until resumed), a **resume** button while blocking is paused
- Versions in the footer (Core, FTL and web interface for Pi-hole) and an « Update available » chip for each pending update (click for its more-info dialog, where it can be installed)
- Detail button on the mini card (top right): it switches the mini card to the full card's content and back; a click anywhere outside the card brings the compact view back
- Click any value to open its Home Assistant history (more-info dialog)
- Animated illustrated header (90 px, full and mini card): DNS requests run along a pipe through a shield over a network strip — protection on, the good requests pass and the bad ones are stopped at the shield, with the blocked count; off or paused, every request goes through an open amber shield; unavailable, nothing flows and the strip turns red. Night picture with a dark theme, day picture with a light theme, `illustration_theme` forces day or night, `illustration: false` brings back the classic header; animations stop under « reduce motion »
- Round shield icon next to the name, in the status color, with the AdGuard or Pi-hole mark as a badge: a click opens the web interface of the instance (or the project's website when Home Assistant knows no address)
- Visual editor in the dashboard UI for both cards (no YAML needed)
- Light and dark mode, English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek
- Single file, no external dependency

## Supported integrations

| Integration | What the cards show |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/adguard.svg" alt="" width="16"> [AdGuard Home](https://www.home-assistant.io/integrations/adguard/) (built in) | DNS queries, blocked, blocked ratio, average processing time, parental control / safe browsing / safe search counters, rules count (sensor disabled by default), protection status, the six setting switches, filter lists refresh, AdGuard Home version and update |
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/pihole.svg" alt="" width="16"> [Pi-hole](https://www.home-assistant.io/integrations/pi_hole/) (built in, v5 and v6) | DNS queries, blocked, blocked ratio, domains on lists, clients, unique domains, cached and forwarded queries, seen clients, blocking status, pause / resume, Core / FTL / Web versions and updates |
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/technitium.svg" alt="" width="16"> [Technitium DNS](https://github.com/Atlas-Commons/home-assistant-technitiumdns) (Marketplace, `technitiumdns`) | Total and blocked queries, blocked ratio (worked out from both), blocked zones, clients, cached and recursive queries, ad blocking switch, pause with its "Disable Ad Blocking for …" buttons (5 min to 1 day) / resume; the [Advanced Blocking](#technitium-dns-advanced-blocking) app with `advanced_blocking` |

Several instances are supported, and the integrations can be mixed: pick the instance in the visual editor.

## Prerequisites

Home Assistant 2024.8 or later, and at least one of:

- the [AdGuard Home integration](https://www.home-assistant.io/integrations/adguard/) (included in Home Assistant)
- the [Pi-hole integration](https://www.home-assistant.io/integrations/pi_hole/) (included in Home Assistant)
- the [Technitium DNS integration](https://github.com/Atlas-Commons/home-assistant-technitiumdns) (Marketplace)

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-dns-filter-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to. The resource is `/local/community/ha-dns-filter-card/dns-filter-card.js`.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-dns-filter-card` — Type: **Dashboard**
3. Open **DNS Filter Card** and click **Install**
4. Clear your browser cache and refresh

### Manual

1. Download `dns-filter-card.js` and the `dns-filter-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-dns-filter-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/dns-filter-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Edit a dashboard, click **Add card** and search for **DNS Filter Card** or **DNS Filter Mini Card**. The first instance found is preselected; pick another one in the list if you have several (AdGuard Home and Pi-hole instances are listed together), set an optional title, the web interface address, the sections to display and the language. The preview updates live, and options left at their default are kept out of the generated YAML.

### Minimal

```yaml
type: custom:dns-filter-card
```

```yaml
type: custom:dns-filter-mini-card
```

### Full options

```yaml
type: custom:dns-filter-card
device: 3f2a9c1e7b6d4a8f9e0c1b2a3d4e5f67
title: AdGuard Home
url: http://192.168.1.2:3000
illustration: true
illustration_theme: auto
show_stats: true
show_details: true
show_switches: true
show_history: true
show_versions: true
language: fr
```

```yaml
type: custom:dns-filter-mini-card
device: 3f2a9c1e7b6d4a8f9e0c1b2a3d4e5f67
title: Pi-hole
show_history: true
zoom: true
language: fr
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `device` | both | First instance found | Instance to display (only needed with several): the id of its device in Home Assistant — pick it in the visual editor |
| `title` | both | Instance name | Card title |
| `illustration` | both | `true` | Animated illustrated header (shield filtering the DNS requests); `false` for the classic header |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | Picture of the header: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `show_title` | both | `true` | Show the title in the header (e.g. `false` under a section heading of your own) |
| `show_subtitle` | both | `true` | Show the subtitle under the title |
| `url` | both | Device configuration URL | Web interface, opened by a click on the header icon. By default the configuration URL of the device in Home Assistant (the « Visit » link of the device page), set by both integrations; without one, the project's website |
| `show_stats` | both | `true` | The four statistics tiles |
| `show_details` | both | `true` | The detail counters under the tiles |
| `show_switches` | both | `true` | AdGuard Home setting switches, Pi-hole pause / resume button |
| `show_history` | both | `true` | 24 h curves behind the tiles, from the recorder's 5-minute statistics, fetched in one query (needs sensors with a `state_class`: AdGuard Home's counters have one, Pi-hole's don't, so Pi-hole tiles get no curve). Points sit at their time over the last 24 hours, and the curve breaks where data is missing |
| `show_versions` | both | `true` | Versions in the footer (Pi-hole: Core, FTL, Web; the single AdGuard Home version sits in the subtitle) |
| `zoom` | mini | `true` | Detail button at the top right: switches to the full card and back (`false` removes it). The full card's options (`show_stats`, `show_details`, `show_switches`, `show_versions`…) set the detailed view, and can be set on the mini card too, in YAML or in its visual editor |
| `entities` | both | — | Sensors (and the blocking switch) of your choice, replacing the ones found: `queries`, `blocked`, `ratio`, `speed`, `domains`, `clients`, `unique_domains`, `cached`, `forwarded`, `protection`, `status`. For example `entities: { ratio: sensor.my_blocked_ratio }`. YAML only (the visual editor keeps it) |
| `advanced_blocking` | both | `false` | Technitium DNS: the filtering is done by its **Advanced Blocking** app, not by the native blocking. See [Technitium DNS: Advanced Blocking](#technitium-dns-advanced-blocking) |
| `language` | both | Auto | Force language: `en`, `fr`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

### Technitium DNS: Advanced Blocking

Technitium's **Advanced Blocking** app filters on its own, whatever the server's native blocking. With `advanced_blocking: true` the card leaves out what is about native blocking (the integration's ad blocking switch, its "Disable Ad Blocking for …" buttons, the blocked zones). The queries, the blocked queries and the ratio stay: the server counts what the app blocks.

```yaml
type: custom:dns-filter-card
advanced_blocking: true
```

The Technitium DNS integration gives no entity for the app, so its state is unknown and the status pill only says *Advanced Blocking*. To see the state and pause or resume from the card, give it a switch of your own:

```yaml
type: custom:dns-filter-card
advanced_blocking: true
entities:
  protection: switch.advanced_blocking
```

To see the state only, without anything that writes to the server, set a binary sensor instead (the `rest` part of the package below is enough): `protection: binary_sensor.advanced_blocking_state`.

<details>
<summary>A switch for the Advanced Blocking app, as a Home Assistant package</summary>

It reads and writes `enableBlocking` in the app's configuration through the server's API. The token needs the **Apps: View** and **Apps: Modify** permissions; put `technitium_authorization: "Bearer YOUR_TOKEN"` in `secrets.yaml` and set the server's address. Turning the switch writes the app's whole configuration again, as the API offers nothing smaller, and only when the state changes: keep a copy of it first (comments in it are not supported).

```yaml
rest:
  - resource: "http://192.168.1.4:5380/api/apps/config/get?name=Advanced%20Blocking"
    headers:
      Authorization: !secret technitium_authorization
    scan_interval: 30
    binary_sensor:
      - name: Advanced Blocking state
        unique_id: technitium_advanced_blocking_state
        value_template: "{{ (value_json.response.config | from_json).enableBlocking | default(true) }}"

rest_command:
  technitium_app_get:
    url: "http://192.168.1.4:5380/api/apps/config/get?name=Advanced%20Blocking"
    headers:
      Authorization: !secret technitium_authorization
  technitium_app_set:
    url: "http://192.168.1.4:5380/api/apps/config/set?name=Advanced%20Blocking"
    method: post
    headers:
      Authorization: !secret technitium_authorization
    content_type: "application/x-www-form-urlencoded"
    payload: "config={{ config | to_json(pretty_print=true) | urlencode }}"

script:
  technitium_advanced_blocking:
    fields:
      enabled:
        selector:
          boolean:
    sequence:
      - action: rest_command.technitium_app_get
        response_variable: app
      - condition: template
        value_template: "{{ app.status == 200 and app.content.status == 'ok' and (app.content.response.config | from_json).enableBlocking | default(true) != enabled }}"
      - action: rest_command.technitium_app_set
        data:
          config: "{{ dict(app.content.response.config | from_json, enableBlocking=enabled) }}"
      - action: homeassistant.update_entity
        target:
          entity_id: binary_sensor.advanced_blocking_state

template:
  - switch:
      - name: Advanced Blocking
        unique_id: technitium_advanced_blocking
        state: "{{ is_state('binary_sensor.advanced_blocking_state', 'on') }}"
        availability: "{{ has_value('binary_sensor.advanced_blocking_state') }}"
        turn_on:
          action: script.technitium_advanced_blocking
          data:
            enabled: true
        turn_off:
          action: script.technitium_advanced_blocking
          data:
            enabled: false
```

</details>

## Screenshots

### Animated captures

The banner of the full card in its states, in a loop of 4 seconds (with `prefers-reduced-motion`, everything stays still).

Protection on: the good requests (green) pass, the bad ones (red) are stopped at the shield and the red cross blinks:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/anim-protection-on.gif" alt="protection on animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/anim-protection-on-dark.gif" alt="protection on animation, dark theme" width="400"> |

Protection off or paused: every request goes through the open amber shield:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/anim-protection-off.gif" alt="protection off animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/anim-protection-off-dark.gif" alt="protection off animation, dark theme" width="400"> |

Night picture:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/anim-night.gif" alt="night animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/anim-night-dark.gif" alt="night animation, dark theme" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/adguard.svg" alt="" width="24"> AdGuard Home

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-adguard.png" alt="adguard card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-adguard-dark.png" alt="adguard card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-adguard.png" alt="adguard mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-adguard-dark.png" alt="adguard mini card dark" width="400"> |

Mini card zoomed in with its detail button (top right, click it again or anywhere outside the card to go back):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-zoom.png" alt="mini card zoomed in" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card zoomed in dark" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/pihole.svg" alt="" width="24"> Pi-hole

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-pihole.png" alt="pi-hole card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-pihole-dark.png" alt="pi-hole card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-pihole.png" alt="pi-hole mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-pihole-dark.png" alt="pi-hole mini card dark" width="400"> |

### <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/images/technitium.svg" alt="" width="24"> Technitium DNS

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-technitium.png" alt="technitium card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-technitium-dark.png" alt="technitium card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-technitium.png" alt="technitium mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/mini-card-technitium-dark.png" alt="technitium mini card dark" width="400"> |

With the Advanced Blocking app and a switch of your own:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-technitium-advanced.png" alt="technitium advanced blocking card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/card-technitium-advanced-dark.png" alt="technitium advanced blocking card dark" width="400"> |

The pause popup (Pi-hole), at the top of the card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/pause.png" alt="pause popup" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-dns-filter-card/main/screenshots/pause-dark.png" alt="pause popup dark" width="400"> |

## How it works

The cards read the Home Assistant entity and device registries instead of entity ids: every entity of the `adguard` and `pi_hole` integrations is matched by its `translation_key` (`dns_queries`, `dns_queries_blocked_ratio`, `average_processing_speed`, `ads_blocked`, `domains_being_blocked`, `core_update_available`…) and grouped by the device it belongs to. Entity ids can therefore be in any language or renamed without breaking the cards.

- **AdGuard Home**: the status pill follows the **Protection** switch. The six switches of the integration become chips: a click calls `switch.toggle`. The refresh button at the bottom right calls the `adguard.refresh` action (filter lists, without `force`). The **Rules count** sensor is disabled by default by the integration: enable it in **Settings → Devices & services → Entities** to see it among the detail counters. The update entity of the integration shows an « Update available » chip while it is on.
- **Technitium DNS**: the integration gives no `translation_key`; its entities have fixed English names, hence entity ids ending the same whatever the language (`_total_queries`, `_blocked_queries`, `_blocked_zones`…). Only the server (device model "DNS Server", or the device that has the `_total_queries` sensor) is an instance, not its DHCP clients. The ad blocking switch is the one switch of the server; the pause durations are its "Disable Ad Blocking for …" buttons, and « until resumed » turns the switch off. The blocked ratio is worked out from the blocked and total queries.
- **Pi-hole**: the status pill follows the **Status** binary sensor (on = blocking). The blocking switch carries no `translation_key`: it is the one switch of the device. The pause button calls the `pi_hole.disable` action with the chosen duration (`00:30:00`…), or turns the switch off for « until resumed »; the resume button turns it on again. Pi-hole v6 renamed its counters (`dns_queries`, `ads_blocked`, `percent_ads_blocked`): the former v5 keys (`dns_queries_today`, `ads_blocked_today`, `ads_percentage_today`) are read too. The three update entities carry the installed versions of Core, FTL and the web interface, shown in the footer.

### Narrow cards

The full card fits down to 9 columns of a sections view (about 234 px on a phone), the mini card down to 6 columns (about 156 px on a phone). Below about 240 px the statistics tiles stack in one column. Below about 200 px, the status pill shrinks to its colored dot (its text stays in its tooltip). In a container sized by its content (a grid `auto` column, an inline-block wrapper), the cards take a width of 400 px instead of collapsing.

## Development

```bash
npm install
npm run build          # bundles src/dns-filter-card.js into dist/dns-filter-card.js
npm run check          # builds and checks the card (run in CI)
npm test               # unit tests (node --test)
npm run screenshots    # renders the cards with mock data (scripts/mock-states.mjs) into screenshots/, and the animated GIFs (needs ffmpeg)
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built file to the release, which is where the Marketplace installs it from.

### Releasing

1. Bump `version` in `package.json`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-dns-filter-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `dns-filter-card.js`

## Translations

The cards auto-detect the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## Credits

Inspired by the [AdGuard Card](https://github.com/homeassistant-extras/adguard-card) and [Pi-hole Card](https://github.com/homeassistant-extras/pi-hole-card) of homeassistant-extras. AdGuard is a trademark of AdGuard Software Ltd; Pi-hole is a registered trademark of Pi-hole LLC. The marks drawn here are simple icons, not the official logos. This project is not affiliated with AdGuard or Pi-hole.

## License

[MIT](https://github.com/juju35/ha-dns-filter-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
