# Cyber Frontline — PRD

> Short Title: Cyber Warfare Incident Tracker & State-Sponsored Attack Map
> Last Updated: 2026-04-14

---

## Overview

Cyber Frontline is a tracker and visualization platform for state-sponsored cyberattacks and cyber operations tied to geopolitical conflicts. The site catalogs confirmed and attributed cyber incidents — including DDoS campaigns, infrastructure attacks, espionage operations, ransomware deployed by state actors, and information warfare campaigns — cross-referenced with the physical conflicts they accompany or enable. The primary visual feature is a heatmap showing cyber activity intensity by country (both origin and target), giving users an immediate geographic sense of where the cyber frontlines are.

Each incident has a detail page with the full incident report: date, attributing source, attack vector, target sector (government, energy, telecom, military), severity rating, and geopolitical context (which physical conflict does this cyber operation relate to?). The site positions itself at the intersection of cybersecurity news and geopolitics — serving security researchers, journalists covering cyber warfare, policy analysts, and the technically-literate news-following public.

Content is updated weekly as new incident attributions are published by agencies like CISA, UK NCSC, CERT-UA, and Microsoft's MSTIC. The site is deployed on Vercel free tier with Adsterra and Google AdSense monetization.

---

## Target Users & Pain Points

| User Type | Pain Point | How This Solves It |
|---|---|---|
| Security Researchers | No central repository linking cyberattacks to geopolitical context | Incident database cross-referenced with conflicts |
| Journalists | Hard to visualize where cyberattacks originate and land | Heatmap makes geographic patterns visible |
| Policy Analysts | State-sponsored attribution is scattered across advisories | All attributed incidents in one place |
| Students | Need structured overview of cyber warfare landscape | Incident cards with attack vector, sector, attribution |
| General Public | Cyber warfare is abstract without geographic framing | Heatmap + "X attacks on [country] this month" |
| SEO Traffic | "cyber warfare tracker" and "state sponsored cyberattacks" are growing queries | Dedicated incident and topic pages |

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router, SSG) | Vercel native, static pages |
| Styling | Tailwind CSS | Mobile-first, dark-mode friendly |
| Charts | Recharts | Bar charts for attack frequency trends |
| Heatmap | Custom SVG world map or react-simple-maps | Country-level fill color by attack count |
| i18n | next-intl | 8-language support (en/ko/ja/zh/es/fr/de/pt) |
| Data | incidents.json in /public/data/ | Zero DB cost, weekly updates |
| Ads | Adsterra + Google AdSense ca-pub-7098271335538021 | CPM monetization |
| Analytics | Google Sheets via Apps Script | Free visitor tracking |
| Deployment | Vercel free tier | Zero cost |
| Repo | GitHub (public) | Free CI/CD |

---

## Pages & Routes

```
/[locale]/                      → Home: heatmap + recent incidents feed
/[locale]/heatmap/              → Full-page interactive cyber activity heatmap
/[locale]/incident/[slug]/      → Incident detail: full report, attack vector, context
/[locale]/about/                → About: data sources, attribution methodology
/[locale]/faq/                  → FAQ: what counts as a state-sponsored attack?
/[locale]/privacy/              → Privacy policy
/[locale]/terms/                → Terms of use
/api/visitor/                   → Visitor counter API route
/sitemap.xml
/robots.txt
```

### Key SEO Pages

- `/` — "cyber warfare tracker 2026"
- `/heatmap/` — "cyber attack map world"
- `/incident/volt-typhoon-us-infrastructure` — "volt typhoon attack details"
- `/faq/` — "what is state sponsored cyberattack"

---

## Data Model

### /public/data/incidents.json

```json
{
  "updated": "2026-04-14",
  "version": "1.0.0",
  "incidents": [
    {
      "id": "cyber-001",
      "slug": "volt-typhoon-us-critical-infrastructure-2024",
      "title": "Volt Typhoon pre-positions in US critical infrastructure",
      "date": "2024-02-07",
      "attribution": {
        "threat_actor": "Volt Typhoon",
        "attributed_to": "China",
        "attributed_to_flag": "🇨🇳",
        "confidence": "high",
        "attributed_by": "CISA / NSA / FBI",
        "attribution_url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a"
      },
      "target": {
        "country": "United States",
        "country_flag": "🇺🇸",
        "iso2": "US",
        "sectors": ["energy", "water", "telecom", "transport"],
        "target_type": "critical-infrastructure"
      },
      "attack": {
        "vector": "living-off-the-land",
        "type": "pre-positioning",
        "tools": ["LOLBins", "compromised routers"],
        "duration_months": 5
      },
      "severity": "critical",
      "geopolitical_context": "US-China strategic competition, Taiwan contingency preparation",
      "related_conflict": null,
      "summary": "Chinese state hackers pre-positioned within US water, energy, and telecom networks, assessed as preparation for potential disruption in a Taiwan conflict scenario.",
      "impact": "No confirmed disruption; persistent access maintained for months.",
      "sources": [
        { "name": "CISA Advisory", "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a" },
        { "name": "Microsoft MSTIC", "url": "https://msrc.microsoft.com/" }
      ],
      "tags": ["china", "critical-infrastructure", "volt-typhoon", "pre-positioning"]
    }
  ]
}
```

**Severity values**: `critical` | `high` | `medium` | `low`
**Target type values**: `critical-infrastructure` | `government` | `military` | `media` | `financial` | `defense-industrial`
**Attack type values**: `pre-positioning` | `ddos` | `data-exfiltration` | `wiper` | `ransomware` | `supply-chain` | `information-ops`
**Confidence values**: `high` | `medium` | `low`

### Heatmap Data Derivation

The heatmap is generated from `incidents.json` at build time:
- **Attacker heatmap**: count incidents grouped by `attribution.attributed_to` ISO2
- **Target heatmap**: count incidents grouped by `target.iso2`
- Color intensity: 0 incidents → `#f3f4f6`, 1–3 → `#fbbf24`, 4–9 → `#f97316`, 10+ → `#dc2626`

---

## UI Components

### CyberHeatmap Component

SVG world map (react-simple-maps or inline SVG) with country fill colors driven by attack count. Two toggle modes: "Attacker" (fill = origin country) and "Target" (fill = victim country). Tooltip on hover shows country name + incident count.

### IncidentFeed Component

Homepage right column or full-width section below heatmap. Chronological list of recent incidents with:
- Threat actor name + attribution flag
- Target country flag + target sector icons
- Severity badge
- Date
- Title (linked to detail page)

### IncidentCard Component

Used in the feed. Compact card format:
```
[🇨🇳 Volt Typhoon → 🇺🇸 United States] [CRITICAL]
Pre-positions in US critical infrastructure         2024-02-07
Sectors: Energy · Water · Telecom
Source: CISA / NSA / FBI                            → View Details
```

### AttackVectorBadge Component

Pill badge color-coded by attack type:
- `pre-positioning` → `bg-purple-100 text-purple-700`
- `ddos` → `bg-blue-100 text-blue-700`
- `wiper` → `bg-red-100 text-red-700`
- `data-exfiltration` → `bg-yellow-100 text-yellow-700`
- `ransomware` → `bg-orange-100 text-orange-700`

### MonthlyIncidentsBarChart Component

Recharts BarChart on the home page showing incident count by month. Color by severity (critical = red, high = orange, medium = yellow, low = green) as stacked bars.

---

## Milestones & Git Push Points

### Milestone 0 — Repo Setup
```bash
gh repo create cyber-frontline --public --description "Cyber Warfare Incident Tracker"
git init && npx create-next-app@latest . --typescript --tailwind --app
npm install recharts next-intl react-simple-maps
git add -A && git commit -m "chore: project scaffold"
git push -u origin main
```

### Milestone 1 — Data + Layout
- Populate `incidents.json` with 50+ attributed incidents
- Build `app/layout.tsx` — dark/neutral aesthetic, Adsterra zones, header, footer
- Build `Header.tsx`, `Footer.tsx`

```bash
git add -A && git commit -m "feat: incidents.json + layout shell"
git push
```

### Milestone 2 — Heatmap + Home Page
- `CyberHeatmap` component (attacker/target toggle)
- `IncidentFeed` component
- `MonthlyIncidentsBarChart` (Recharts BarChart)
- Home `page.tsx` with stats bar (total incidents, critical count)

```bash
git add -A && git commit -m "feat: cyber heatmap + incident feed + monthly chart"
git push
```

### Milestone 3 — Incident Detail Pages
- `app/[locale]/incident/[slug]/page.tsx`
- Full incident report layout: attribution, attack details, impact, sources
- `AttackVectorBadge` and `SeverityBadge` components
- `generateStaticParams` for all incident slugs

```bash
git add -A && git commit -m "feat: incident detail pages"
git push
```

### Milestone 4 — i18n + SEO
- next-intl 8 locales
- `app/sitemap.ts` with all incident slugs + static pages
- JSON-LD Event schema on incident pages
- Canonical + hreflang

```bash
git add -A && git commit -m "feat: i18n + sitemap + JSON-LD"
git push
```

### Milestone 5 — Visitor Counter + Webhook
- `app/api/visitor/route.ts`
- Google Sheets Apps Script webhook
- `middleware.ts`

```bash
git add -A && git commit -m "feat: visitor counter + Google Sheets webhook"
git push
```

### Milestone 6 — QA + Deploy
- Lighthouse audit (home + heatmap)
- Mobile SVG map rendering at 375px
- `vercel --prod`

```bash
git add -A && git commit -m "chore: QA pass + production deploy"
git push
```

---

## Agent Team

### Agent 1 — Frontend
**Responsibilities**: CyberHeatmap (SVG/react-simple-maps), IncidentFeed, IncidentCard, AttackVectorBadge, MonthlyIncidentsBarChart (Recharts), layout, Tailwind styling, dark aesthetic, Adsterra placement.

**Start prompt**:
> "You are the Frontend agent for Cyber Frontline. Build a world heatmap using react-simple-maps with attacker/target toggle. Color fill: 0 = gray, 1-3 = amber, 4-9 = orange, 10+ = red. IncidentFeed is a chronological card list. MonthlyIncidentsBarChart uses Recharts stacked bars by severity. Use a dark/neutral aesthetic (bg-gray-900 header, bg-gray-50 content)."

### Agent 2 — Backend/Data
**Responsibilities**: incidents.json schema and population (50+ incidents), build-time heatmap data aggregation, API routes, Google Sheets webhook.

**Start prompt**:
> "You are the Backend/Data agent for Cyber Frontline. Populate incidents.json with 50+ confirmed, attributed state-sponsored cyber incidents from 2020–2026. Cover Volt Typhoon, Sandworm, APT29, Lazarus Group, IRGC, etc. Each incident needs slug, attribution (with confidence level), target sectors, attack type, severity, and source URLs."

### Agent 3 — SEO/Content
**Responsibilities**: Incident-specific meta titles, JSON-LD Event schema, sitemap, FAQ content ("what is state-sponsored cyberattack?"), i18n messages.

**Start prompt**:
> "You are the SEO/Content agent for Cyber Frontline. Write meta titles like 'Volt Typhoon: China Pre-Positions in US Critical Infrastructure — Cyber Frontline'. FAQ page answers: what is state-sponsored cyberattack, how are attacks attributed, what is living-off-the-land. All text in next-intl message files."

### Agent 4 — QA
**Responsibilities**: Heatmap SVG scales on mobile without overflow, all incident slugs return 200, attacker/target toggle switches map correctly, Lighthouse audit.

**Start prompt**:
> "You are the QA agent for Cyber Frontline. Verify CyberHeatmap SVG is responsive at 375px (no horizontal scroll). Confirm attacker/target toggle correctly re-fills country colors. Check all incident/[slug] routes return 200. Run Lighthouse on home page."

---

## SEO Strategy

### Target Keywords

| Keyword | Volume (est.) | Target Page |
|---|---|---|
| cyber warfare tracker | 8,500/mo | / |
| state sponsored cyberattacks | 6,200/mo | / |
| cyber conflict map | 4,100/mo | /heatmap/ |
| cyberattack map 2026 | 7,800/mo | /heatmap/ |
| volt typhoon | 25,000/mo | /incident/volt-typhoon-* |
| sandworm attacks | 12,000/mo | /incident/sandworm-* |
| russia cyberattacks ukraine | 18,000/mo | /incident/[ukraine-related] |
| china hacking us | 32,000/mo | / |

### generateMetadata per Incident Page

```tsx
export async function generateMetadata({ params }) {
  const incident = getIncident(params.slug);
  return {
    title: `${incident.attribution.threat_actor}: ${incident.title} — Cyber Frontline`,
    description: `${incident.attribution.confidence.toUpperCase()} attribution: ${incident.attribution.attributed_to} ${incident.attribution.threat_actor} targeted ${incident.target.country} ${incident.target.sectors.join(', ')} sector. ${incident.summary.slice(0, 120)}`,
    alternates: { canonical: `https://cyber-frontline.vercel.app/incident/${params.slug}` }
  };
}
```

### JSON-LD Schema Types

- Home: `Dataset`
- Heatmap page: `WebPage` with `about` describing cyber warfare
- Incident detail: `Event` (date, location, description, organizer as threat actor)

---

## Ads Integration

### Placement Strategy

```
Layout Header:          728x90 (desktop), 320x50 (mobile)
In-Content Home:        728x90 — between heatmap and incident feed
Heatmap Page:           300x250 sidebar
Incident Detail:        728x90 — between attribution section and impact section
Mobile Bottom:          320x50 fixed bar
AdSense:                ca-pub-7098271335538021 auto-ads enabled
```

---

## Launch Checklist

- [ ] GitHub repo created: `cyber-frontline`
- [ ] incidents.json: 50+ attributed incidents, all fields complete
- [ ] CyberHeatmap renders with attacker/target toggle
- [ ] Country fill colors correct for 0, 1-3, 4-9, 10+ incident counts
- [ ] IncidentFeed shows incidents sorted by date descending
- [ ] MonthlyIncidentsBarChart renders stacked bars by severity
- [ ] /heatmap/ full-page map renders correctly
- [ ] Incident detail pages: all slugs return 200
- [ ] AttackVectorBadge colors correct for all attack types
- [ ] Adsterra + AdSense keys in Vercel env vars
- [ ] Google Sheets webhook logging visits
- [ ] Visitor counter in footer
- [ ] i18n: 8 locales with no missing keys
- [ ] sitemap.xml includes all incident slugs
- [ ] JSON-LD Event schema on incident detail pages
- [ ] SVG heatmap responsive at 375px (no overflow)
- [ ] Lighthouse ≥ 90 (Performance, SEO)
- [ ] `vercel --prod` deployed and accessible
