# Sta. Cruz, Laguna: Government App (design prototype)

Design-only, clickable prototype of three things. No backend; data is sample unless marked REAL. Blank spots are dashed **Placeholder** blocks that say what content belongs there.

## Open it
- Resident app: double-click `index.html` (left sidebar lists every screen on wide screens). Internet is only needed for the Plus Jakarta Sans font.
- Staff web portal: `web/admin.html` (11 screens).
- Public website: `web/site.html` (7 pages).
In VS Code: install **Live Server**, right-click `index.html`, Open with Live Server.

## Files
- `index.html`, `css/styles.css`, `js/app.js`, `js/enhance.js`: resident app
- `web/`: staff portal and public website
- `LINKS.md`: every national agency link, with whether it was confirmed
- `ROADMAP.md`: what was merged and why, and the plan for what comes next
- `REFERENCES.md`: eGovPH, QC e-Services, LifeSG: what we took from each

## Resident app: 56 screens
- Get started: welcome, signin, otp, mpin, verify, onboarding
- Main: home, services, service-detail, search
- Requests and payments: request, pay, pay-success, requests, request-detail, rate
- Community: report, report-done, alerts, emergency, help, news-detail
- Government services: visit, track, business, tax, social, assistance, health, hazards, garbage, livelihood, consult, guides, eligibility, national
- Account: profile, language, privacy, wallet, family
- Explore Santa Cruz: explore, about, officials, barangays, barangay-detail, library, tourism, events
- States: maintenance, not-found, lock, gate, pay-failed, requests-empty, offline

Tabbed screens (one screen, several tabs): Visit the Hall, Public documents, Help and contact, Report and feedback, My requests, Events and calendar, Jobs and livelihood, Privacy and notifications.

## New in v8
Real links to national agencies (app and website), a 2-step document request with ID upload, guest mode with a "sign in to continue" gate, PIN lock screen with wrong-PIN feedback, failed-payment state, and national agencies in search.

## Motion and polish (v9)
All animation lives in separate files so it is easy to review or remove: `css/motion.css` + `js/motion.js` (app), `web/site-motion.*` (website), `web/admin-motion.*` (staff portal). Delete the matching `<link>` and `<script>` line to see the design without it.
- App: slide forward/back between screens, staggered list entrance, press feedback, sliding tab pill, animated progress bars and meter, pulsing SOS and "current step" dots, "Processing payment..." state, success burst with confetti, loading skeletons on first visit to lists, ticket reveal, lake-wave header pattern, drifting shapes on the welcome screen, depth (soft shadows, tile highlights).
- Website: header shadow on scroll, nav underline, page fade, cards reveal on scroll, hero drift.
- Staff portal: view fade, KPI counters, bars grow, row stagger, queue number flip.
- Respects the phone's "reduce motion" setting and the in-app Reduce motion toggle (Language and accessibility).

## What works
Routing and every redirect, tabs and deep links, live search, filters, form validation, PIN keypad, queue ticket, tax calculator, eligibility checker, guides, report routing by category, dark mode, high contrast, reduce motion, text size, draft Filipino (needs an official translator).

## Real data used (sources: sbstacruz.com, municipal info, national agency names)
Emergency hotlines, the 26 barangays, the office list, Sangguniang Bayan contact details, About page facts, and national agency names. **Confirm hotline numbers before launch.**

## Placeholders to replace
Seal and logo, official names and photos, the Citizen's Charter and real fees (the amounts shown are samples), news, events, tourism, jobs, transparency documents, forms, municipal hall address, helpline number, privacy officer name, official links to national services.

## Improvement checklist
1. Send real content for the placeholders.
2. Confirm fees, requirements and times with each office.
3. Have the Filipino wording reviewed by an official translator.
4. Decide launch scope with ROADMAP.md (Phase 1 first).
5. Ask DICT how Santa Cruz services can be listed in eGovPH.
6. Rebuild in a real framework once the design is approved.

## Design: Bituin + seal colors
Palette (v18): royal blue #1F43A3, deep blue #13286E, seal yellow #F4C928, flag red #C8202B, cool white #F7F8FC. Taken from the municipal seal and the national flag. All tokens live at the top of `css/theme.css` (light and dark), so changing the look is a one-place edit. The notes below describe the earlier Bituin and Kesong exploration, which still shapes the sparkle motif, headings and local content.

The chosen look blends two ideas from Santa Cruz: Bituin (the "Land of Star" nickname, the Holy Cross and the 1602 Baroque church) gives the indigo, gold, serif headings and a subtle sparkle motif; Kesong (Kesong Puti, the town's cheese) gives the cream background, warm brown text, rounded type and softer shapes. The theme is `css/theme.css`, switched on by `<html data-theme="blend">`. The other explored themes (Lawa, Bituin, Kesong) are kept in `extras/themes-archive.css`. Colors are inspired by the town, not taken from the official seal, which is not supplied yet.

## Home identity (Home screen)
- **Coming up** card: the next local event (Kesong Puti Festival Apr 4 to 11, Feast of Our Lady of Maulawin Jun 4, town founding anniversary Sep 6, Feast of the Immaculate Conception Dec 8). On event days the card turns gold and the header shimmers. Dates come from public sources and must be confirmed with the Municipal Tourism Office.
- **Time-of-day greeting** ("Magandang umaga/tanghali/hapon/gabi") with a matching soft tint on the header.
- **Know Santa Cruz** card with seven short facts, one per day, and a Next fact button.
- To preview other dates and times, add `?today=2026-12-08&hour=7` to the address.

## Intro tour
Onboarding (Welcome > How it works) is now a swipeable three-card tour with illustrations: request documents, pay, report. Swipe, tap the dots, press Next, or drag with the mouse on desktop.


## Job board and heritage trail
- **Jobs and livelihood > Jobs**: filter chips (Municipal Hall, Local employers, Job fairs, Students), expandable qualifications, a Save button, a PESO contact card and a job-alerts switch.
- **Tourism and places > Heritage trail**: eight landmarks in the town center with a visited tracker and progress bar. Also reachable from Explore Santa Cruz.

## Content tracker
`Santa-Cruz-Placeholder-Tracker.docx` lists every placeholder (photos, maps, text, bracketed fields), the facts that need verifying, and the decisions needed, with tick boxes to track what has been received and placed.


## Real assets now in the prototype
- `assets/seal.png`: Municipality of Santa Cruz seal (welcome screen, My IDs card, sample receipt, website and staff portal headers).
- `assets/townhall.jpg`: Santa Cruz Town Hall photo (About Santa Cruz, website hero). Photo credit is still a placeholder.
- `assets/ph-seal.png`, `assets/psa.png`, `assets/philsys.png`: national logos (website footer, National services, My IDs).
Confirm with the LGU and each agency that these logos may be used before publishing.
- `assets/ag-*.png`: agency logos for PNP, LTO, SSS, GSIS, PhilHealth, Pag-IBIG, DOLE, OWWA, BIR, DOH, PAO, DSWD and BFP (National services in the app and website; BFP also in Emergency). Still using icons: eGovPH, NBI, PRC, TESDA, DMW, eTravel, DFA, ARTA.

## v19 additions (57 screens)
- **What do you need today?** (`#start`): shown after identity verification, with three task tiles.
- **ID card and receipt:** seal watermark, yellow top band, "Republic of the Philippines / Province of Laguna" footer, scalloped receipt edge.
- **Town Hall photo:** Welcome, About and Explore screens (credit still a placeholder).
- **Request detail:** office and time per step, a "Next step" card and a "Bring when you pick it up" list.
- **Emergency:** Share my location is first, plus a "What to tell the dispatcher" card.
- **Offline:** lists what is saved on the phone (ID and last request status).
- **Empty states:** the search and alerts empty states now have illustrations.
- **Simple mode** (Language and accessibility): larger text, only the main tasks on Home, no filter chips.
- **Filipino:** about 100 more draft strings (Services, Requests, Alerts, Profile, Explore, Start, Emergency, Offline). Sample data and combined lines stay in English. Needs an official translator.

## v20 changes
- **Photo background:** the Town Hall photo, blurred and darkened, sits behind Welcome, Sign in, Verify code, Create PIN and PIN lock (`.photo-screen`, `.photo-bg` in `css/theme.css`). Change the darkness in the `.photo-bg` gradient.
- **Home:** the advisory stays first, the guest prompt is now a slim row under your active request, and the festival card comes before Know Santa Cruz and the news.
- **Forms:** "Step X of N" notes with time left, and a Save draft button on the request and assistance forms.
- **Status pills:** one style for Submitted, Processing, Ready for pickup, Completed and Unpaid, applied automatically by `js/enhance.js`.
- **Services:** search bar and a Most used row at the top.
- **Captions:** 12px minimum and slightly darker gray text.

## v21 (web + staff)
- Website: hero service finder (live match, popular chips, keyboard navigation, links into the resident app).
- Staff portal: saved views (Needs my action, Overdue, plus "Save this view" via localStorage) and a keyboard shortcut list (press ?). j/k move through rows, Enter opens.
- Both: two-tone focus ring (navy plus yellow) and yellow text selection.
- Design review informed by the open-source "impeccable" guidance (read as reference only; not installed).

## v22 (accessibility pass)
Reviewed against the open-source better-accessibility (jakubkrehel/skills) and animation standards (emilkowalski/skills), read from GitHub as reference only.
- Page title and focus move to the new screen heading on every route change (WCAG 2.4.2, 2.4.3).
- Dialogs (unsaved changes, staff shortcuts) keep Tab inside and return focus to what opened them.
- Mobile number field gets autocomplete.
- Checked and already fine: no ease-in, no scale(0), no transition:all, UI motion under 300ms, press feedback present.

## v23: Lawa style applied
Teal lake palette (#0B5D6B, deep #07404B, tint #DCEFF1, sunrise amber #F2A33A, bg #F1F8F8, text #10272B), Bricolage Grotesque headings and Figtree body (bundled in assets/fonts, with the Google link as backup), and a wave line closing every app header and the website hero. The earlier Seal Blue version is not kept in the package; ask if you want it back as a switchable theme.
