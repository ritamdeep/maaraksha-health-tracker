# MaaRaksha — Shared Contract (`CONTEXT.md`)

This document is the single source of truth for data models, risk enums, and API contracts shared across `asha_app/`, `mother_app/`, `dashboard/`, `backend/`, and `supabase/`.

> **Schema Change Rule:** Any schema or contract change **must** be edited here in `CONTEXT.md` and in `supabase/schema.sql` first, and announced to the team before modifying any app or backend code.

---

## 1. Risk Classification Contract

- **Allowed `risk` values:** `"green"` | `"yellow"` | `"red"` (exact lowercase strings)
- **Explanation field:** `reason` — a plain-language string explaining why that risk level was assigned.

---

## 2. Database Tables (`supabase/schema.sql`)

### `mothers`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `name` | `text` | Mother's full name |
| `village` | `text` | Village name |
| `age` | `integer` | Age in years |
| `weeks_pregnant` | `integer` | Gestational age in weeks |
| `asha_id` | `text` | Assigned ASHA worker identifier |
| `phone` | `text` | Mother's phone number |
| `asha_phone` | `text` | Assigned ASHA worker's phone number |
| `created_at` | `timestamptz` | Default `now()` |

### `checkups`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `mother_id` | `uuid` | Foreign key -> `mothers(id)` |
| `answers` | `jsonb` | Structured checkup / symptom answers |
| `risk` | `text` | `"green"` \| `"yellow"` \| `"red"` |
| `reason` | `text` | Plain-language risk explanation |
| `created_at` | `timestamptz` | Default `now()` |

### `readings`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `mother_id` | `uuid` | Foreign key -> `mothers(id)` |
| `pulse` | `integer` | Heart rate (BPM) |
| `spo2` | `numeric` | Blood oxygen saturation (%) |
| `temp` | `numeric` | Body temperature (°C) |
| `motion` | `real` | Motion / activity metric from band |
| `created_at` | `timestamptz` | Default `now()` |

### `alerts`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `mother_id` | `uuid` | Foreign key -> `mothers(id)` |
| `type` | `text` | `'soft'` \| `'hard'` |
| `status` | `text` | `'new'` \| `'asha_responded'` \| `'escalated'` \| `'resolved'` |
| `created_at` | `timestamptz` | Default `now()` |
| `responded_at` | `timestamptz` | Nullable timestamp when ASHA/PHC responded |

### `referrals`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `mother_id` | `uuid` | Foreign key -> `mothers(id)` |
| `status` | `text` | `'referred'` \| `'reached'` \| `'treated'` |
| `created_at` | `timestamptz` | Default `now()` |

---

## 3. Backend Risk Engine API (`backend/`)

### `GET /health`
Returns service health status.

### `POST /score`
Evaluates a mother's checkup answers, latest band readings, and baseline vitals to compute a risk score.

**Request Body:**
```json
{
  "mother_id": "uuid",
  "answers": {},
  "latest_readings": {},
  "baseline": {}
}
```

**Response Body:**
```json
{
  "risk": "green | yellow | red",
  "reason": "Plain-language explanation of the risk classification"
}
```
