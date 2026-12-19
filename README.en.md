# Blue Team Hub

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Deploy](https://github.com/eduolihez/eduolihez.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/eduolihez/eduolihez.github.io/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)

### [Versión en Español](README.md) · **[English version](README.en.md)**

A portal of cybersecurity tools, interactive playbooks and utilities for SOC
analysts, threat hunters and Blue Team people. Everything is static and runs
client-side: nothing you paste into these tools leaves your browser.

The site lives at [eduolihez.github.io](https://eduolihez.github.io) and works
as the interactive companion to my main wiki and portfolio,
[eduolihez.com](https://eduolihez.com).

## Design and stack

The site works as a workbench: paste whatever you have (IPs, URLs, hashes, email
headers, Base64, a CVE or a YARA rule), it detects what it is and opens the
right tool with the text already loaded. There is a fixed sidebar, Ctrl+K
search and a light or dark theme that follows the system by default. The design
system is in [DESIGN.md](DESIGN.md).

* **Astro** to generate the static pages and reusable components.
* **Tailwind CSS 4** for the responsive layout and the colour tokens.
* **TypeScript** for local processing, with no backend. The detector has Vitest
  tests (`npm test`).

## Tools

### IOC Defanger & Extractor

[/tools/defanger](https://eduolihez.github.io/tools/defanger)

Defangs and sanitises IP addresses, URLs and email addresses, or pulls IOCs
(hashes, emails, IPs, URLs) out of messy text.

### Email Header Analyzer

[/tools/email-analyzer](https://eduolihez.github.io/tools/email-analyzer)

Parses raw mail headers or `.eml` files to check SPF, DKIM and DMARC, and draws
the timeline of hops between servers with their delays.

### YARA rule generator

[/tools/yara-generator](https://eduolihez.github.io/tools/yara-generator)

A step-by-step assistant for building YARA detection rules with string
modifiers and an explicit condition. It has a built-in linter that validates
the syntax as you type.

### Interactive incident playbooks

[/tools/playbooks](https://eduolihez.github.io/tools/playbooks)

Decision trees to guide an analyst through phishing, malware and brute force
alerts. They return structured mitigation steps and SIEM queries
(Splunk/Sentinel) generated on the fly.

### Payload Decoder & Deobfuscator

[/tools/decoder](https://eduolihez.github.io/tools/decoder)

Decodes Base64 (UTF-8 and UTF-16LE), URL and Hex, and deobfuscates PowerShell
scripts by cleaning up concatenations and backticks. All locally.

### OSINT Hub

[/tools/osint-hub](https://eduolihez.github.io/tools/osint-hub)

Extracts IPs, domains and hashes from a block of text and links them against
external engines (VirusTotal, AbuseIPDB). It includes a resource directory.

### KEV Watch

[/tools/kev-watch](https://eduolihez.github.io/tools/kev-watch)

A watch over the
[CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
catalog, the one for vulnerabilities with confirmed active exploitation. This
is the only tool with a server-side part, and the data is not computed here:
[kev-digest](https://github.com/eduolihez/kev-digest) generates it, checking
the catalog every 3 hours and publishing the processed result. The
`.github/workflows/kev-watch.yml` workflow just downloads that JSON, validates
it, commits `src/data/kev.json` if it changed, and triggers a redeploy. The computation deliberately lives in
one place: two implementations of the same diff, in two languages, would end up
disagreeing.

## Repository structure

```text
├── src/
│   ├── components/       # Sidebar, Ctrl+K palette, mobile header and footer
│   ├── layouts/          # Base layout: SEO, JSON-LD, light/dark theme and app shell
│   ├── lib/
│   │   ├── detect.ts     # Detects what you paste (tests in detect.test.ts)
│   │   └── handoff.ts    # Passes text between tools (sessionStorage)
│   ├── pages/
│   │   ├── index.astro   # Home: paste box, tools and KEV Watch
│   │   └── tools/        # defanger, email-analyzer, decoder, osint-hub,
│   │                     # yara-generator and playbooks
│   ├── data/
│   │   ├── tools.ts      # Single tool catalogue
│   │   └── kev.json      # Copy of the latest.json that kev-digest publishes
│   └── styles/
│       └── global.css    # Light/dark colour tokens and Tailwind CSS
├── public/               # Static assets (favicon, .nojekyll)
├── .github/              # Workflows: deploy.yml and kev-watch.yml
├── DESIGN.md             # Design system
├── astro.config.mjs      # Astro and the redirect /tools/kev-watch → /#kev-watch
└── package.json
```

## Local development

Install the dependencies:

```bash
npm install
```

Start the dev server and open
[http://localhost:4321](http://localhost:4321):

```bash
npm run dev
```

Build for production. This creates the `dist/` folder with the static HTML, CSS
and JS ready to serve:

```bash
npm run build
```

## Deployment

The pipeline lives in `.github/workflows/deploy.yml`. Every `git push` to `main`
installs dependencies, builds the site with `npm run build` and pushes the
generated files to the `gh-pages` branch. For any of that to be useful, the
repository has to be configured on GitHub to publish Pages from `gh-pages`.
