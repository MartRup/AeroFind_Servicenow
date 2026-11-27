# AeroFind – System Architecture

## Application Overview
- **Name:** AeroFind – Intelligent Airport Lost-Property Operations System
- **Scope:** `x_2317378_aerofind`
- **Scope ID:** `d3ee0e39837013101ef4e160ceaad37b`
- **SDK:** `@servicenow/sdk 4.14.3`
- **Platform:** ServiceNow (Scoped Application)

---

## Architecture Diagram

```mermaid
flowchart TD
    P[Passenger] -->|Submit Claim| LC[Lost Claim Table]
    S[Staff] -->|Register Item| FI[Found Item Table]

    LC -->|async BR| ME[AeroFindMatcher\nScript Include]
    FI -->|async BR| ME

    ME -->|Rule-Based Score| MR[Match Record Table]
    ME -->|optionally calls| AI[AeroFindAI\nScript Include]
    AI -->|Gemini / OpenAI REST| EXT[External AI API]
    AI --> MR

    MR -->|Review Queue| S
    S -->|Accept| RR[Release Request Table]
    S -->|Reject| MR

    RR -->|Submit for Approval| SUP[Supervisor]
    SUP -->|Approve| RR
    SUP -->|Reject| RR

    RR -->|Confirm Handover| FI
    RR -->|Complete| LC

    S -->|Create| SH[Shift Handover Table]
    SH -->|Notify| S2[Incoming Staff]

    MR --> LOG[AI Matching Log]
    LC --> NOTIF[ServiceNow Notifications]
    RR --> NOTIF
    SH --> NOTIF

    DB[Dashboard UI Page] -->|GlideAggregate| LC
    DB --> FI
    DB --> MR
    DB --> RR
    DB --> SH
```

---

## Database Tables

| Table | Prefix | Extends | Purpose |
|-------|--------|---------|---------|
| `x_2317378_aerofind_found_item` | FND | Base | Records of recovered airport items |
| `x_2317378_aerofind_lost_claim` | CLM | Task* | Passenger lost-item claims |
| `x_2317378_aerofind_match_record` | MTH | Base | AI and rule-based match results |
| `x_2317378_aerofind_release_request` | REL | Task* | Ownership verification and release |
| `x_2317378_aerofind_shift_handover` | SHF | Base | Staff shift handover records |
| `x_2317378_aerofind_ai_log` | — | Base | AI API execution audit log |

> Lost Claim and Release Request extend Task using the pinned Fluent SDK.

---

## User Roles

| Role Name | API Name | Description |
|-----------|----------|-------------|
| Passenger | `x_2317378_aerofind.passenger` | Submit and track own claims |
| Staff | `x_2317378_aerofind.staff` | Manage items, review matches, verify ownership |
| Supervisor | `x_2317378_aerofind.supervisor` | Approve releases, monitor operations |
| Admin | `x_2317378_aerofind.admin` | Full system configuration access |

---

## Matching Engine Scoring

| Field | Points |
|-------|--------|
| Category similarity | 25 |
| Brand similarity | 20 |
| Color similarity | 15 |
| Item name + description (Jaccard) | 25 |
| Location similarity | 15 |
| **Total** | **100** |

**Thresholds:**
- 80–100 → Strong Potential Match (green)
- 60–79 → Possible Match (orange)
- < 60 → Low Match (gray)

---

## Source Files

| File | Phase | Description |
|------|-------|-------------|
| `src/fluent/tables.now.ts` | 2 | All 6 database table definitions |
| `src/fluent/roles.now.ts` | 3 | Role definitions and ACLs |
| `src/fluent/business-rules.now.ts` | 2/3 | Business rules (matching, validation, cascade) |
| `src/fluent/ui-actions.now.ts` | 7/8 | UI action buttons (accept, reject, approve, release) |
| `src/fluent/notifications.now.ts` | 10 | Notification templates and configuration guide |
| `src/fluent/dashboard.now.ts` | 11 | Operations dashboard UI page |
| `src/server/AeroFindMatcher.js` | 5 | Rule-based matching engine Script Include |
| `src/server/AeroFindAI.js` | 6 | AI description matching Script Include |
| `src/server/demo-data-seeder.js` | 15 | Fictional demonstration data script |
| `src/fluent/example.now.ts` | 1 | Original basic property report (preserved) |

---

## Security Design

- **ACLs**: Table-level and field-level, all defined in `roles.now.ts`
- **Passenger isolation**: Read ACL uses script to verify `current.passenger == gs.getUserID()`
- **Unique features field**: Field-level ACL restricts `unique_features` to staff+ only
- **Release approval**: Only supervisor role can transition `release_status` to approved/rejected
- **AI credentials**: Stored in `sys_properties` — never in source code or client scripts
- **AI prompts**: No PII sent to external APIs — only item descriptive fields
- **Server-side enforcement**: Business rules validate all critical state transitions server-side

---

## Instance configuration

- Assign the application roles to synthetic test users and verify passenger row ownership and attachment access by impersonation.
- Verify outbound email in the development instance before the demo. The source declares claim, approval, and handover notifications.
- Configure the optional named AI REST message and run a provider test with synthetic data before enabling it.
- The current release process uses native form actions and server Business Rules. A Workflow Studio approval flow and live impersonation tests remain pending.
