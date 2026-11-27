# AeroFind – Test Cases

## Application: AeroFind – Intelligent Airport Lost-Property Operations System
## Version: 1.0.0
## Scope: x_2317378_aerofind

---

> [!IMPORTANT]
> These test cases are designed to be executed on the actual ServiceNow instance after deployment. Do not mark any test as Passed without executing it. Record Actual Result and evidence (screenshot or GlideRecord sys_id) for each executed test.

---

## Module 1 – Lost Item Claim Submission

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-01 | Successful lost-item claim submission | Logged in as passenger role user | 1. Navigate to lost claim form. 2. Fill all mandatory fields. 3. Submit. | Claim created with status=Submitted, claim number assigned (CLM prefix), confirmation message shown | | |
| TC-02 | Missing mandatory fields – item name | Logged in as passenger | 1. Open claim form. 2. Leave item_name empty. 3. Submit. | Form validation error prevents submission | | |
| TC-03 | Missing mandatory fields – category | Logged in as passenger | 1. Open claim form. 2. Leave category empty. 3. Submit. | Form validation error prevents submission | | |
| TC-04 | Passenger reference set from logged-in user | Logged in as passenger | 1. Submit a claim. | Passenger field equals sys_user sys_id of logged-in user, not user-supplied | | |
| TC-05 | Passenger cannot read another passenger's claim | Two passenger accounts exist | 1. Log in as Passenger A. 2. Navigate to Passenger B's claim URL. | Access denied – record not visible or 403 error | | |

## Module 2 – Found Item Registration

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-06 | Successful found item registration | Logged in as staff role | 1. Navigate to found item form. 2. Fill all mandatory fields. 3. Save. | Found item created with status=Available, FND prefix number assigned | | |
| TC-07 | Missing mandatory fields – date_time_found | Logged in as staff | 1. Open found item form. 2. Leave date blank. 3. Save. | Validation error prevents save | | |
| TC-08 | Staff can upload attachment to found item | Staff role, item exists | 1. Open a found item. 2. Use attachment paperclip to upload image. | Attachment saved and visible on record | | |
| TC-09 | Passenger cannot access found item record | Passenger role user | 1. Navigate to found item list URL directly. | No records visible or access denied | | |

## Module 3 – Rule-Based Matching Engine

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-10 | Auto match when claim submitted (found item exists) | Found item exists in DB | 1. Submit a lost claim with matching category, color, location. | Match record created automatically within 30s (async BR), similarity_score > 0 | | |
| TC-11 | Auto match when found item registered (claim exists) | Open lost claim exists | 1. Register a found item matching the claim's category and location. | Match record created automatically | | |
| TC-12 | High-score match for identical descriptions | Claim and found item with same category, brand, color, description, location | 1. Register claim. 2. Register matching found item. | Match record with score ≥ 80 | | |
| TC-13 | Low-score or no match for unrelated items | Claim for headphones, found item is a wallet | 1. Submit claim for headphones. 2. Register found wallet. | No match record created (score < 20 threshold) or match with very low score | | |
| TC-14 | Duplicate match prevention | Match record already exists for claim+item | 1. Run matcher again for same pair. | Existing pending match updated, no duplicate inserted | | |
| TC-15 | Match invalidated when item released | Pending match exists, found item released | 1. Mark found item as Released. | Pending match record status = Invalidated | | |
| TC-16 | Date consistency check | Found item date_time_found is 2 days BEFORE claim date_time_lost | 1. Register claim. 2. Register found item with earlier date. | Match not created (item found before it was lost) | | |

## Module 4 – AI Matching

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-17 | AI analysis via Run AI Analysis button | AI credentials configured in sys_properties, match record exists | 1. Open match record. 2. Click "Run AI Analysis". | similarity_score updated, match_method = ai_description, AI log entry created with status=success | | |
| TC-18 | AI API timeout handling | AI endpoint set to unreachable URL | 1. Click Run AI Analysis. | Error message shown, rule-based score preserved, AI log entry with status=timeout | | |
| TC-19 | AI invalid JSON response handling | AI endpoint returns malformed JSON | 1. Click Run AI Analysis. | Error message shown, no score overwrite, AI log entry with status=failed | | |
| TC-20 | Rule-based fallback when AI unavailable | AI credentials not set | 1. Submit new claim. | Match record created using rule-based method, match_method = rule_based | | |
| TC-21 | API key not in client scripts | Any page | 1. Inspect page source. 2. Search browser DevTools network tab. | No API key visible in client-side code or responses | | |

## Module 5 – Match Review Queue

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-22 | Accept a potential match | Pending match record exists, logged in as staff | 1. Open match record. 2. Click Accept Match. | review_status = accepted, lost claim = under_verification, found item = under_review | | |
| TC-23 | Reject a potential match | Pending match record exists | 1. Open match record. 2. Click Reject Match. | review_status = rejected, found item reverts to available if no other accepted matches | | |
| TC-24 | Accepting match does not auto-approve release | Match accepted | 1. Accept a match. 2. Check for auto-created release request. | No release request auto-created; claim stays at under_verification | | |

## Module 6 – Ownership Verification

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-25 | Successful ownership verification | Match accepted, release request in draft | 1. Open release request. 2. Set ownership_verified = true, fill verification_method and notes. 3. Save. | Record saved with verification fields | | |
| TC-26 | Cannot submit for approval without ownership verified | Release request in draft, ownership_verified = false | 1. Click Submit for Approval. | Error message: "Ownership must be verified" | | |
| TC-27 | Unique features field hidden from passengers | Passenger role user | 1. Navigate to found item record (if accessible). 2. Check unique_features field visibility. | unique_features not visible to passenger role | | |

## Module 7 – Release Approval Workflow

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-28 | Supervisor approves release request | Release request at awaiting_approval, supervisor role | 1. Open release request. 2. Click Approve Release. | release_status = approved, claim = approved, found item = reserved | | |
| TC-29 | Supervisor rejects release request | Release request at awaiting_approval | 1. Open release request. 2. Click Reject Release. | release_status = rejected, claim = rejected, found item = available | | |
| TC-30 | Unauthorized release attempt by passenger | Passenger role user | 1. Attempt to update release_status directly via URL. | ACL denies write, record unchanged | | |
| TC-31 | Duplicate release request blocked | Active release request exists for found item | 1. Try to create second release request for same found item. | Business rule blocks insert with error message | | |
| TC-32 | Confirm physical handover | Release request = approved, staff role | 1. Click Confirm Physical Handover. | release_status = released, found item = released, claim = completed | | |
| TC-33 | Remaining pending matches invalidated after release | Multiple pending matches for same found item | 1. Complete handover. | All other pending matches for that item = invalidated | | |
| TC-34 | Cannot release already-released item | Found item already released | 1. Attempt new release request for same item. | Error: "Item has already been released" | | |

## Module 8 – Shift Handover

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-35 | Staff creates shift handover | Logged in as staff | 1. Navigate to shift handover form. 2. Fill outgoing/incoming staff, notes, priority. 3. Save. | Handover record created with status=pending, SHF number assigned | | |
| TC-36 | Incoming staff acknowledges handover | Incoming staff logs in, handover assigned | 1. Click Acknowledge Handover. | acknowledged = true, acknowledged_date set, handover_status = acknowledged | | |
| TC-37 | Staff can only see their own handovers | Two staff users | 1. Log in as Staff A. 2. View handover list. | Only handovers where outgoing_staff or incoming_staff = Staff A are visible | | |

## Module 9 – Dashboard

| TC-ID | Description | Preconditions | Steps | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|---------------|-------|-----------------|---------------|-----------|
| TC-38 | Dashboard KPIs reflect actual DB counts | Known test records in DB | 1. Navigate to dashboard. 2. Count records manually. | Dashboard numbers match actual GlideRecord counts | | |
| TC-39 | Recovery rate calculation | 10 total claims, 3 completed | 1. Verify calculation. | Recovery rate = 30% (3/10) | | |
| TC-40 | Passenger cannot access dashboard | Passenger role user | 1. Navigate to dashboard URL. | Access denied / redirect | | |

## Security Tests

| TC-ID | Description | Expected Result | Actual Result | Pass/Fail |
|-------|-------------|-----------------|---------------|-----------|
| TC-41 | Staff cannot approve their own release | Staff submits and tries to approve | Approve button not shown; ACL blocks | | |
| TC-42 | No hardcoded API keys anywhere | Grep source code and inspect network | Zero API key strings in JS/TS source | | |
| TC-43 | Passenger email not in AI request payload | Inspect AeroFindAI._buildPayload | Only descriptive item data sent, no PII | | |
| TC-44 | Unauthorized attachment access | Passenger tries to view found item attachments | Access denied | | |

## Executed local checks

On November 27, 2026, `node --test tests/server.test.cjs` passed eight checks using platform API fixtures. The checks exercised scoring, missing fields, both provider response formats, contact redaction, ownership evidence, assigned-supervisor approval, and physical handoff. The pinned ServiceNow SDK 4.14.3 also built the source successfully. The automated checks and SDK build do not exercise live ServiceNow roles, email delivery, database concurrency, or a real AI provider. The platform cases above are pending unless actual evidence is recorded.
