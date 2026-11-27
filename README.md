# AeroFind – Intelligent Airport Lost-Property Operations System

> **Find smarter. Recover faster. Return securely.**

AeroFind is a ServiceNow scoped application built for a competitive hackathon.
It provides a complete, AI-assisted lost-and-found management system for airports — connecting passenger claims with recovered items through intelligent matching, secure ownership verification, and supervisor-approved release workflows.

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Solution Overview](#solution-overview)
- [Technology Stack](#technology-stack)
- [Application Scope](#application-scope)
- [Modules](#modules)
- [Database Tables](#database-tables)
- [User Roles](#user-roles)
- [Matching Engine](#matching-engine)
- [AI Integration](#ai-integration)
- [Installation Guide](#installation-guide)
- [Demo Data](#demo-data)
- [Hackathon Demo Workflow](#hackathon-demo-workflow)
- [Security](#security)
- [File Structure](#file-structure)
- [Contributing](#contributing)

---

## Problem Statement

Airport lost-property operations rely on manual comparison of item descriptions across staff shifts. This results in:
- Missed matches between passenger claims and recovered items
- Inconsistent shift handovers
- Delayed responses and duplicate records
- No standardized verification process before returning items

## Solution Overview

AeroFind provides a centralized, intelligent system where:
1. Passengers submit standardized lost-item claims
2. Staff register recovered items
3. The **hybrid matching engine** (rule-based + AI) automatically identifies potential matches
4. Staff review matches, verify ownership, and submit release requests
5. Supervisors approve releases through a formal workflow
6. Notifications keep all parties informed at every step
7. Shift handovers ensure continuity across staff changes

---

## Technology Stack

| Component | Technology |
|-----------|-----------|
| Platform | ServiceNow (Scoped Application) |
| App Definitions | ServiceNow Fluent SDK 4.14.3 (TypeScript) |
| Server Logic | JavaScript / GlideRecord API |
| AI Integration | Gemini API or OpenAI API (via Outbound REST) |
| Dashboard | ServiceNow UI Page (Jelly) |
| Source Control | GitHub |
| SDK | `@servicenow/sdk: 4.14.3` / `@servicenow/glide: 27.0.5` |

---

## Application Scope

| Property | Value |
|----------|-------|
| Scope Name | `x_2317378_aerofind` |
| Scope ID | `d3ee0e39837013101ef4e160ceaad37b` |
| App Name | AeroFind |
| Version | 1.0.0 |

---

## Modules

| Module | Description |
|--------|-------------|
| Lost Item Reporting | Passenger claim submission with auto-matching |
| Found Item Management | Staff recovery registration with auto-matching |
| Intelligent Matching Engine | Rule-based Jaccard similarity scoring |
| AI Description Matching | Gemini/OpenAI semantic comparison |
| Match Review Queue | Staff review interface with accept/reject actions |
| Ownership Verification | Secure verification before release |
| Release Approval Workflow | Supervisor-gated item release |
| Shift Handover Management | Structured handover with acknowledgement |
| Notification System | Automated passenger and staff notifications |
| Operations Dashboard | Live KPI dashboard with quick action links |

---

## Database Tables

| Table | Prefix | Description |
|-------|--------|-------------|
| `x_2317378_aerofind_found_item` | FND | Recovered airport items |
| `x_2317378_aerofind_lost_claim` | CLM | Passenger lost-item claims |
| `x_2317378_aerofind_match_record` | MTH | Matching results |
| `x_2317378_aerofind_release_request` | REL | Release requests and approvals |
| `x_2317378_aerofind_shift_handover` | SHF | Shift handover records |
| `x_2317378_aerofind_ai_log` | — | AI API execution audit log |

---

## User Roles

| Role | API Name | Capabilities |
|------|----------|-------------|
| Passenger | `x_2317378_aerofind.passenger` | Submit and track own claims |
| Staff | `x_2317378_aerofind.staff` | Manage items, review matches |
| Supervisor | `x_2317378_aerofind.supervisor` | Approve releases, generate reports |
| Admin | `x_2317378_aerofind.admin` | Full system access |

---

## Matching Engine

Scoring weights (100 points total):

| Field | Points |
|-------|--------|
| Category | 25 |
| Brand | 20 |
| Color | 15 |
| Item name + description (Jaccard) | 25 |
| Location | 15 |

Thresholds:
- **80–100** → Strong Potential Match (green)
- **60–79** → Possible Match (orange)
- **< 60** → Low Match (gray)

---

## AI Integration

Outbound AI is disabled by default. Configure a ServiceNow outbound REST message named `AeroFind AI` with a POST method named `gemini` or `openai`. Configure the provider endpoint and authentication in the REST message using a ServiceNow-managed credential. Keep credentials out of the app source and disable request/response body logging.

Set `x_2317378_aerofind.ai.provider` to the method name. After approving the fields that will be sent to the provider, set `x_2317378_aerofind.ai.enabled` to `true` and test with synthetic records. The adapter sends item descriptors and excludes contact fields, private ownership features, attachments, and travel-document records. A failed or disabled request leaves the existing rule-based match intact. Image matching and live provider verification are pending.

----------|-------------|
| `x_2317378_aerofind.ai.provider` | `gemini` or `openai` |
| `x_2317378_aerofind.ai.api_key` | Your API key |
| `x_2317378_aerofind.ai.endpoint` | API endpoint URL |

The AI integration falls back to rule-based matching if unavailable.

---

## Installation Guide

### Prerequisites
- ServiceNow instance (developer, sandbox, or production)
- Node.js 22 LTS and npm
- The pinned ServiceNow SDK is installed by `npm install`

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/MartRup/AeroFind_Servicenow.git
   cd AeroFind_Servicenow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure ServiceNow connection**
   ```bash
   npx now-sdk auth --add https://YOUR_INSTANCE.service-now.com
   ```
   Follow the prompts to connect to your instance.

4. **Build and deploy**
   ```bash
   npm run build
   npm run deploy -- --auth YOUR_ALIAS
   ```

5. **Configure in ServiceNow Studio**
   Assign the appropriate AeroFind roles to dedicated test users on the development instance. Confirm the AeroFind catalog is available in the selected portal. Verify outbound email with synthetic test users before using it during the demo. The source already defines table relationships, numbering, the record producer, script includes, and the core email notifications.

6. **Configure AI (optional)**
   Follow the AI Integration section and run a synthetic provider test before enabling it for the demo.

7. **Load demo data**
   Set `x_2317378_aerofind.demo.passenger` to the sys_id of a dedicated fictional passenger account. Open **System Definition → Scripts - Background**, select the AeroFind scope, and run `src/server/demo-data-seeder.js`. Ensure the instance routes demo email to a test destination.

8. **Access the dashboard**
   Navigate to: `https://[your-instance].service-now.com/x_2317378_aerofind_dashboard.do`

---

## Demo Data

The seeder script creates the following fictional records:

**Found Items:**
- Samsung Galaxy S23 (Terminal 1, Locker A-01)
- Brown Leather Fossil Wallet (Terminal 2, Locker B-03)
- Black Nike Backpack (Baggage Claim, Locker A-05)
- Apple MacBook Pro 14" (Airport Lounge, Locker C-01)
- Toyota Car Keys (Restroom T1, Locker A-02)
- Blue Travel Document Pouch (Immigration Area)
- Red Samsonite Luggage (Baggage Claim T2)

**Lost Claims:**
- Juan Dela Cruz – Samsung Galaxy S23 (should match)
- Maria Santos – Brown Leather Wallet (should match)
- Carlo Reyes – MacBook Pro (should match)
- Ana Lim – Sony Headphones (no match – demonstrates low-score filtering)

---

## Hackathon Demo Workflow

1. Passenger submits Samsung Galaxy S23 lost claim
2. Staff registers matching Samsung Galaxy S23 found item
3. Matching engine auto-generates match with score ≥ 80
4. Staff opens Match Review Queue → views match details
5. Staff clicks **Accept Match**
6. Staff creates Release Request, records ownership verification
7. Staff clicks **Submit for Approval**
8. Supervisor opens pending approval → clicks **Approve Release**
9. Passenger receives "Item Ready for Collection" notification
10. Staff clicks **Confirm Physical Handover**
11. System marks item Released, claim Completed
12. Dashboard KPIs update automatically
13. Staff creates Shift Handover for unresolved Ana Lim headphones claim
14. Demonstrate rejected match for unrelated wallet claim
15. Demonstrate blocked unauthorized release attempt

---

## Security

- Role-based ACLs at table and field level
- Passengers isolated to their own records (server-side script ACL)
- `unique_features` field hidden from passenger role
- AI credentials stored only in `sys_properties`
- No PII sent to external AI APIs
- Release requires ownership verification + supervisor approval
- Server-side business rules enforce all critical validations

---

## File Structure

```
AeroFind_Servicenow/
├── src/
│   ├── fluent/
│   │   ├── example.now.ts          # Original basic property report
│   │   ├── tables.now.ts           # Phase 2: All 6 database tables
│   │   ├── roles.now.ts            # Phase 3: Roles and ACLs
│   │   ├── business-rules.now.ts   # Phase 2/3: Business rules
│   │   ├── ui-actions.now.ts       # Phase 7/8: UI action buttons
│   │   ├── notifications.now.ts    # Phase 10: Notification templates
│   │   ├── dashboard.now.ts        # Phase 11: Operations dashboard
│   │   └── generated/              # SDK-generated files (do not edit)
│   └── server/
│       ├── script.js               # Original script (preserved)
│       ├── AeroFindMatcher.js      # Phase 5: Matching engine
│       ├── AeroFindAI.js           # Phase 6: AI integration
│       └── demo-data-seeder.js     # Phase 15: Demo data
├── docs/
│   ├── architecture.md             # System architecture documentation
│   └── test-cases.md              # Test cases (44 test cases)
├── now.config.json                 # Scope configuration
├── package.json                    # SDK dependencies
├── .gitignore                      # Excludes credentials and node_modules
└── README.md                       # This file
```

---

## Contributing

1. Sync local `main`: `git checkout main && git pull origin main`
2. Create a feature branch: `git checkout -b feature/<scope>/<description>`
3. Implement changes following the branch naming convention
4. Commit with conventional commit messages: `feature(AeroFind): description`
5. Push and create a pull request to `main`
6. Never commit API keys, credentials, or passenger data

---

*AeroFind – Find smarter. Recover faster. Return securely.*
