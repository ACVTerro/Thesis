# Roadmap and consolidation plan

## 1. What we merged, and why (v7)
The first versions grew screen by screen. An audit found 15 screens that duplicated another screen's job. They are now tabs inside one screen.

| New screen | Replaces | Reason |
|---|---|---|
| **Visit the Hall** (Book a time / Get a number / My visits) | Offices, Queue | Both answer "when do I go to the Hall?". Added a visits and renewals list like eGovPH's Appointment Hub. |
| **Public documents** (Ordinances / Forms / Charter / Transparency) | 4 separate screens | Same kind of content, one place to search and download. |
| **Help and contact** (Chat / FAQ / Contact) | Help desk, FAQ, Contact us (and its inquiry form) | One door for "I need help". The inquiry form duplicated the chat. |
| **Report and feedback** (Report a problem / Feedback) | Report an issue, Feedback and complaints | Same pattern: describe, route to an office. Categories now route like eGovPH eReport (PNP, BFP, MSWD, ARTA). |
| **My requests** (Active / Completed / Payments) | My requests, Payment history | Receipts belong next to the request they paid for. |
| **Events and calendar** (Events / Deadlines / Volunteer) | Events, Calendar, Volunteer | One time-based view. |
| **Jobs and livelihood** (Jobs / Farmers and fisherfolk) | Job openings, Farmers and fisherfolk | Both are work-related. Added DOLE programs from eGovPH. |
| **Privacy and notifications** | Notification settings, Privacy and data | Removed a duplicate SMS toggle. |
| **My IDs** | Digital ID | Now also lists local IDs (Senior, PWD) and links to national IDs in eGovPH. |
| (removed) | Saved items | Low value; recent searches and the profile cover it. |

Staff portal: "Citizen reports" and "Feedback" are one inbox; "Queue" also shows booked appointments.

## 2. Still overlapping (decide later)
- **Track a request** (guest) vs **My requests**: same data, different sign-in state. Keep for now; merge when real accounts exist.
- **Request document** vs **Apply for assistance**: two forms with the same bones. Plan: one form engine driven by a service definition (fields, fee, steps).
- **Social welfare** vs **Am I eligible?** vs **Guides**: eligibility could be a step inside each guide.
- **Services list** vs **Explore hub** vs **Search**: three ways to find things. Plan: Services = things you do, Explore = things you read, Search covers both.

## 3. What we took from eGovPH (the national app)
eGovPH is the national gateway. From the sources we read (see REFERENCES.md) it has: a digital ID wallet (PhilSys ePhilID, driver's license, PRC, PhilHealth, TIN, Senior Citizen ID, each with a QR code), mobile-number registration with OTP, a 6-digit MPIN and email, then identity verification against PhilSys with a face check. Unverified users only see the Tourism section. It also has eReport, eGovPay (GCash, Maya, OFBank), consultation with ARTA, DFA, DOLE, DMW, PNP and PAO, an appointment hub, job and livelihood programs, an AI chat assistant, and links to about 30 national agencies. Local government services were announced as planned.
Adopted here: PIN step after OTP, verification levels, My IDs wallet with offline note, eReport-style routing, national services grouped by agency, appointment and renewal tracking, assistant with human handoff.

## 3b. National agency links (v8)
The National services screen and website page now open real agency sites (eGovPH, PSA/PhilSys, NBI, PRC, SSS, GSIS, PhilHealth, Pag-IBIG, PhilJobNet, TESDA, DMW, DFA, DOH, ARTA, eTravel). Domains confirmed from sources are listed in LINKS.md; the rest are tagged "Check" in the app until a staff member opens them. These are plain links. Real integration (single sign-on, status lookups) needs agreements with each agency, starting with DICT for eGovPH.

## 4. Phased plan
**Phase 1: launch core (about 3 months of build once content is ready)**
Sign-in with OTP and PIN, resident verification, document requests (barangay clearance, cedula, civil registry), online payment, request tracking, report a problem, alerts, emergency hotlines, Help and contact. Public website and staff inbox.

**Phase 2: grow**
Business permit and real property tax online, queue and appointments, My IDs (resident ID with QR), social welfare applications, hazards and evacuation info, public documents, SMS alerts, Filipino translation reviewed.

**Phase 3: connect**
List Santa Cruz services inside eGovPH, link national IDs, consultation polls and hearings, analytics for the Mayor, open data, kiosk mode in barangay halls, offline drafts for weak signal.

## 5. Could be added (not built)
Barangay-level admin accounts; e-signatures on certificates; pet and tricycle franchise registration; scholarship and housing applications (as in QC e-Services); benefit calculators and a "what I received" summary (as in LifeSG); a short helpline number on every screen; accessibility audit with real screen readers; lost-and-found; public market stall payments.

## 6. Decisions we need from the municipality
1. Which services go live first (Phase 1 list).
2. Payment partners and who reconciles payments.
3. Who approves each request type, and target processing times (Citizen's Charter).
4. Data Protection Officer and retention rules for ID photos.
5. Whether to integrate with eGovPH and PhilSys for verification, or verify at the barangay.
6. Languages: English, Filipino, others?

## 7. Phase 1 status in the prototype
| Essential | Designed | Still needed |
|---|---|---|
| Sign in with OTP and PIN | Yes (OTP, create PIN, PIN lock, wrong-PIN error) | Forgot-PIN flow, account recovery, lockout rules |
| Guest vs verified | Yes (guest banner, gate screen) | Real verification workflow and SLA |
| Document request | Yes (details, ID upload, consent, pay, track) | One form engine for all services; per-service fields |
| Payment | Yes (methods, success, failed state) | Partial payments, refunds, receipt PDF, reconciliation |
| Request tracking | Yes (timeline, rating, guest tracking) | Push notifications on every status change |
| Reports | Yes (routing by category) | Photo upload rules, duplicate detection, SLA timers |
| Staff inbox | Yes (review, approve, reject, queue) | Role permissions per office, audit export |
| Accessibility | Dark, large text, high contrast, reduced motion | Screen-reader test, Filipino review |
| Offline and errors | Offline, maintenance, not found, failed payment | Draft saving, retry queue |
