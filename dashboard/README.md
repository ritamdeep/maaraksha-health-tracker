# MaaRaksha PHC Dashboard

**VITB–JHU Health Hack 2027 · Team Aethera · VIT Bhopal University**

> *"MaaRaksha doesn't replace the ASHA. It helps her reach the right mother first."*  
> **MaaRaksha screens, it does not diagnose. The ASHA or ANM makes the final call.**

MaaRaksha is an early-warning safety net for pregnant women in rural India. A low-cost wearable band (resting pulse, SpO2, skin temperature, motion) syncs over BLE to a mother's app, learns her personal baseline, runs a calm "soft check" when readings drift, and raises a "hard alert" with a one-tap call to her ASHA if the drift persists.

This repository contains the **PHC (Primary Health Centre) Dashboard** built with React, Vite, TypeScript, Tailwind CSS, Recharts, and Leaflet.

---

## Run, Build & Deploy

### Local Development
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (by default `http://localhost:5173`).

### Production Build
```bash
npm run build
```
Outputs the static production bundle to `dist/`. Preview locally with:
```bash
npm run preview
```

### Deploy to Netlify
This repository includes [`netlify.toml`](./netlify.toml) configured with `npm run build`, publish directory `dist`, and a SPA fallback redirect (`/* -> /index.html`, status `200`).
- Connect the repository to Netlify (or drag-and-drop `dist/`), and Netlify will automatically build and serve all client-side routes.

---

## Folder Structure

```text
src/
  components/   Shared UI components (Layout, LogoMark, RiskBadge, CountUpNumber, PrintVisitListModal, VillageLeafletMap)
  context/      App-level state for language toggle (EN / हिन्दी), Demo mode simulation, and referral updates
  data/         Deterministic seeded mock dataset (1 Demo PHC, 7 villages, 8 ASHAs, 28 mothers, 30 alerts, 8 referrals)
  lib/          api.ts data layer, risk status helpers, CSV exports, and i18n dictionary
  pages/        Route pages (Overview, Village Risk Map, Mothers, Mother Detail, Referrals, Alert Analytics, ASHA Team, System & About)
  styles/       Tailwind CSS entry point and print/marker styles
  types/        TypeScript domain interfaces
```

---

## Pages Overview

1. **Overview (`/`)**: Top KPIs (mothers enrolled, active ASHAs, today's Red/Yellow/Green split, open referrals, average time to ASHA action), "Needs attention now" priority list, mini village risk map, 7-day alert trend chart, ASHA phone sync indicator, and "Why this matters" context statistics (SRS 2021–23 & NFHS-5).
2. **Village Risk Map (`/map`)**: Interactive Leaflet + OpenStreetMap map of Demo PHC (Sehore district, Madhya Pradesh) with 7 villages. Filter by risk level, ASHA, or time range; toggle between **Risk now** and **Alerts last 7 days** heat view; click any village to view mothers and ASHA visit status.
3. **Mothers (`/mothers`) & Mother Detail (`/mothers/:id`)**: Searchable, sortable table of anonymised mothers (`MR-0001`–`MR-0028`). Detail view shows plain-language status reason, 14-day resting pulse / SpO2 / skin temperature charts with shaded personal baseline bands, two-stage soft-check → hard-alert timeline with safeguards, mood check-ins, ASHA visit log, referral card, and a placeholder for future clinically validated BP / Haemoglobin.
4. **Referrals (`/referrals`)**: 5-stage pipeline (`Flagged by ASHA` → `Referred to PHC` → `Seen at PHC` → `Referred to higher facility` → `Closed`) with overdue highlighting, drag-and-drop or quick-move buttons, editable notes, and CSV export.
5. **Alert Analytics (`/analytics`)**: Four pilot success metric panels (false alerts/mother/week vs `0.5` target, ASHA confirmation rate trend & split by ASHA, time-to-action histogram, mother & ASHA feedback scores + quotes), plus soft-check funnel, alerts by village/time of day, and ASHA workload table.
6. **ASHA Team (`/asha-team`)**: Supportive village, caseload, Green/Yellow/Red split, visits this week, response time, and phone sync state for each of the 8 ASHAs.
7. **System & About (`/system`)**: Band fleet sync/battery/signal health, 5-step "How MaaRaksha works" explainer, 4-part system diagram, and pilot-to-scale roadmap.

### Key Header Features
- **Demo mode**: Triggers a live simulated hard alert (`MR-0003`), displays a toast notification, pulses the village marker on the map, updates KPIs, and surfaces the mother at the top of "Needs attention now".
- **EN / हिन्दी toggle**: Switches navigation and key UI labels between English and Hindi.
- **Export CSV & Print visit-first list**: Exports anonymised mothers/referrals CSVs and opens a printable one-page PHC daily visit-first sheet.

---

## How to Connect to a FastAPI Backend Later

All data reads and mutations go through [`src/lib/api.ts`](./src/lib/api.ts). To connect a live FastAPI backend:

1. Add `VITE_API_BASE_URL=https://your-fastapi-host.example.com` in `.env`.
2. Replace the in-memory mock implementations in `src/lib/api.ts` (`fetchDashboardSnapshot`, `fetchMotherById`, `fetchAlertsForMother`, `updateReferralStage`, `triggerDemoLiveAlert`) with `fetch(\`${import.meta.env.VITE_API_BASE_URL}/...\`)` calls returning the same TypeScript shapes defined in [`src/types/index.ts`](./src/types/index.ts).
3. Keep the `Demo mode` simulation function available as a fallback when running in offline/demo environments.

---

*Demo data. All statistics are placeholders for reference only. Data collected with consent; minimal by design.*
