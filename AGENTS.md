# Agent Instructions (Antigravity)

1. **Read `CONTEXT.md` first** before writing or modifying any code.
2. **Work only inside your own folder.** Do not edit another team/agent's app folder without explicit coordination.
3. **Never commit secrets** (`.env`, `.env.local`, API keys, service keys, or tokens). Use `.env.example` for variable names only.
4. **Never change the schema without updating `CONTEXT.md` and `supabase/schema.sql` first**, and announcing the change to the team.

## Folder Ownership

- `asha_app/` — **Antigravity** (Flutter offline-first ASHA app)
- `dashboard/` — **Antigravity** (React + Vite PHC dashboard)
- `backend/` — **Antigravity** (FastAPI risk engine on Vercel)
- `mother_app/` — **Claude Code** (Flutter mother's companion app)
- `hardware/` — **Hardware Team** (BLE spec & firmware)
- `supabase/` & `docs/` — **Shared** (must stay aligned with `CONTEXT.md`)
