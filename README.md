# maaraksha-health-tracker

## MaaRaksha

> AI-powered ASHA app, mother's companion app and PHC dashboard with a low-cost health band that protects mothers between visits and shows health workers who needs help first.

- **Track:** Maternal, Child & Mental Health
- **Team:** Aethera

## Architecture Flow

```text
band -> mother app via BLE -> Supabase/backend -> ASHA app + dashboard
```

1. **Band -> Mother App (BLE):** The low-cost wearable band streams vitals (`pulse`, `spo2`, `temp`, `motion`) over Bluetooth Low Energy to the mother's companion app.
2. **Mother App -> Supabase / Backend:** Readings and checkup answers sync to Supabase and are evaluated by the FastAPI risk engine (`POST /score`) into `"green" | "yellow" | "red"` with a plain-language reason.
3. **Supabase / Backend -> ASHA App + PHC Dashboard:** Prioritized risk statuses, alerts, and referrals surface in the offline-first ASHA app and the PHC web dashboard so health workers see who needs help first.

## Repository Structure & Ownership

| Folder | Description | Owner / Tooling |
| :--- | :--- | :--- |
| `asha_app/` | Flutter offline-first ASHA worker mobile app | Antigravity |
| `mother_app/` | Flutter mother's companion mobile app (BLE sync & checkups) | Claude Code |
| `dashboard/` | React + Vite Primary Health Centre (PHC) web dashboard | Antigravity |
| `backend/` | FastAPI risk engine deployed on Vercel | Antigravity |
| `supabase/` | PostgreSQL schema (`schema.sql`) and demo seed data (`seed.sql`) | Shared (Team Aethera) |
| `hardware/` | BLE specification (`ble_spec.md`) and wearable `firmware/` | Hardware Team |
| `docs/` | Architecture notes, diagrams, and hackathon documentation | Shared (Team Aethera) |

## Shared Contract

All apps and services follow the shared data and API contract in [CONTEXT.md](./CONTEXT.md).

## How to Run

### `asha_app/`
- TODO

### `mother_app/`
- TODO

### `dashboard/`
- TODO

### `backend/`
- TODO

### `supabase/`
- TODO

### `hardware/firmware/`
- TODO

