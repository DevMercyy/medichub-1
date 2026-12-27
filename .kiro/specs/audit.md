# Medic Hub — Comprehensive Audit Report

**Audited:** June 2025  
**Auditor:** Senior Software Engineer / HCI Specialist  
**Build:** Demo + Production (React 18 + Vite + Express + PGlite/PostgreSQL)

---

## 1. Architecture Summary

| Layer | Technology | Status |
|---|---|---|
| Frontend | React 18 + TypeScript + Tailwind CSS v3 | ✅ Healthy |
| Routing | React Router v6 (hash-based) | ✅ Healthy |
| State | React context + live hooks (SSE) | ✅ Healthy |
| Backend | Express + RPC pattern (`src/lib/rpc.ts`) | ✅ Healthy |
| Database | PostgreSQL (Supabase/Neon) + PGlite (dev/demo) | ✅ Healthy |
| Auth | PBKDF2-SHA256, 256-bit session tokens | ✅ Healthy |
| Payments | Paystack (live) / simulator (demo) | ✅ Healthy |
| AI | Anthropic / Groq / fallback | ✅ Healthy |
| i18n | 5 languages via LanguageContext | ✅ Healthy |
| A11y | Built-in screen reader, axe-core | ⚠️ Needs polish |
| Email | Brevo / Gmail / Resend | ✅ Healthy |

---

## 2. Requirement Traceability Table

| Req ID | Description | Existing Implementation | Status | Gap | Files | Required Action | Verified |
|---|---|---|---|---|---|---|---|
| R-EM-01 | Find nearby hospitals/emergency facilities | FindCare page, NearestEmergency, SchematicMap | ✅ Implemented | None | FindCare.tsx, NearestEmergency.tsx | — | ✅ |
| R-EM-02 | View emergency unit availability (Open/Busy/Closed) | StatusPill, emergencyTone/Label | ✅ Implemented | None | StatusPill.tsx, HospitalCard.tsx | — | ✅ |
| R-EM-03 | Distinguish Open/Busy/Closed with text labels | Pill component has text + colour + shape | ✅ Implemented | Shape indicators exist but not visible in all views | StatusPill.tsx | Ensure text labels always visible | ⚠️ |
| R-EM-04 | View bed availability | HospitalProfile: bedsAvailable / bedsTotal tile | ✅ Implemented | Beds not shown on HospitalCard in search results | HospitalCard.tsx | Add beds to card | ⚠️ |
| R-EM-05 | View oxygen availability | StatusPill on HospitalCard | ✅ Implemented | None | HospitalCard.tsx | — | ✅ |
| R-EM-06 | View blood bank availability | HospitalProfile status tiles | ✅ Implemented | Blood bank not on HospitalCard | HospitalCard.tsx | Add blood bank to card compact view | ⚠️ |
| R-EM-07 | View pharmacy availability | HospitalProfile status tiles | ✅ Implemented | None | HospitalProfile.tsx | — | ✅ |
| R-EM-08 | View laboratory availability | HospitalProfile status tiles | ✅ Implemented | None | HospitalProfile.tsx | — | ✅ |
| R-EM-09 | View theatre availability | HospitalProfile status tiles | ✅ Implemented | None | HospitalProfile.tsx | — | ✅ |
| R-EM-10 | Filter facilities by need | FindCare toggles + filters | ✅ Implemented | No blood bank / theatre filter toggle | FindCare.tsx | Add missing filter toggles | ⚠️ |
| R-EM-11 | View facility distance | distanceKm shown on card/profile | ✅ Implemented | None | HospitalCard.tsx | — | ✅ |
| R-EM-12 | Access hospital contact information | HospitalProfile contact sidebar | ✅ Implemented | None | HospitalProfile.tsx | — | ✅ |
| R-EM-13 | Call a facility (tel: link) | HospitalProfile Call button | ✅ Implemented | None | HospitalProfile.tsx | — | ✅ |
| R-EM-14 | Get directions (Google Maps) | directionsUrl + Navigation button | ✅ Implemented | None | geo.ts | — | ✅ |
| R-EM-15 | Prominent 112 emergency contact | Call112Button in Emergency/Triage | ✅ Implemented | 112 not shown in NearestEmergency panel | NearestEmergency.tsx | Add 112 fallback below call button | ⚠️ |
| R-EM-16 | Emergency features free (no payment barrier) | Public routes, no auth gate on /emergency | ✅ Implemented | None | App.tsx | — | ✅ |
| R-AV-01 | Last updated timestamps on status | FreshnessNote component | ✅ Implemented | None | FreshnessNote.tsx | — | ✅ |
| R-AV-02 | 12-hour reminder window | freshness.ts REMINDER_HOURS=12 | ✅ Implemented | None | freshness.ts | — | ✅ |
| R-AV-03 | 24-hour stale window | freshness.ts STALE_HOURS=24 | ✅ Implemented | None | freshness.ts | — | ✅ |
| R-AV-04 | Stale / unverified status indicators | FreshnessNote: ageing/stale/unreported states | ✅ Implemented | None | FreshnessNote.tsx | — | ✅ |
| R-AV-05 | Never fabricate hospital capacity | Live data from hospital_status/capacity tables | ✅ Implemented | publicRecord hospitals show demo data clearly labelled | hospitals.ts | — | ✅ |
| R-HM-01 | Hospital can update facility information | ProfileEditor (8 tabs) | ✅ Implemented | Hours tab: no visual day picker, just text fields | ProfileEditor.tsx | Add day-of-week visual improvement | ⚠️ |
| R-HM-02 | Hospital can update resource availability | LiveStatus page, StatusControls | ✅ Implemented | None | LiveStatus.tsx | — | ✅ |
| R-HM-03 | Updates reflected in patient-facing views | Real-time SSE + useLive hooks | ✅ Implemented | None | useLive.ts | — | ✅ |
| R-HM-04 | Hospital can manage booking slots | Slots page (full CRUD) | ✅ Implemented | None | Slots.tsx | — | ✅ |
| R-HM-05 | Hospital can manage team and email alerts | Team.tsx page | ✅ Implemented | None | Team.tsx | — | ✅ |
| R-HM-06 | Hospital can manage services and pricing | ProfileEditor services tab | ✅ Implemented | None | ProfileEditor.tsx | — | ✅ |
| R-HM-07 | Hospital can manage doctors | ProfileEditor doctors tab | ✅ Implemented | None | ProfileEditor.tsx | — | ✅ |
| R-HM-08 | QR check-in for patients | CheckIn page, PassCheck, Scan | ✅ Implemented | None | CheckIn.tsx | — | ✅ |
| R-HM-09 | Hospital announcements | Announcements page | ✅ Implemented | None | Announcements.tsx | — | ✅ |
| R-RL-01 | Patient role: find care, book, health vault | PatientHome, Bookings, HealthVault | ✅ Implemented | None | patient/ | — | ✅ |
| R-RL-02 | Hospital role: dashboard, status, bookings | HospitalLayout, Dashboard, LiveStatus | ✅ Implemented | None | hospital/ | — | ✅ |
| R-RL-03 | Doctor role: schedule dashboard | DoctorSchedule page | ✅ Implemented | Doctor nav limited to one page | Schedule.tsx | Add back-nav / more context | ⚠️ |
| R-RL-04 | Admin/reviewer role: hospital queue | AdminReview page | ✅ Implemented | Only one admin page; no admin dashboard | admin/Review.tsx | Note: scope limited by design | ✅ |
| R-RL-05 | Backend role enforcement | requireRole/requireHospitalStaff in services | ✅ Implemented | None | services/core.ts | — | ✅ |
| R-BK-01 | Patient can book appointments | BookingFlow component | ✅ Implemented | None | BookingFlow.tsx | — | ✅ |
| R-BK-02 | Doctor selection at booking | doctorsForService, review step | ✅ Implemented | None | BookingFlow.tsx | — | ✅ |
| R-BK-03 | QR booking pass | BookingPass, BookingPassPage | ✅ Implemented | None | BookingPass.tsx | — | ✅ |
| R-BK-04 | Booking cancellation (patient) | cancelMyBooking | ✅ Implemented | No confirmation UI before cancelling | Bookings.tsx, BookingPassPage.tsx | Add confirm dialog | ⚠️ |
| R-BK-05 | Booking status transitions (hospital) | NEXT_STATUSES, setBookingStatus | ✅ Implemented | None | bookings.ts | — | ✅ |
| R-BK-06 | Reschedule bookings (hospital) | rescheduleBooking | ✅ Implemented | None | Bookings.tsx | — | ✅ |
| R-PY-01 | Online payments via Paystack | payments.ts, PaymentVerify.tsx | ✅ Implemented | None | payments.ts | — | ✅ |
| R-PY-02 | Payment simulator (demo) | simulator.ts | ✅ Implemented | None | simulator.ts | — | ✅ |
| R-PY-03 | Auto-refund on cancellation | cancelAsPatient + refundPayment | ✅ Implemented | None | bookings.ts | — | ✅ |
| R-PY-04 | Hospital bank account setup | Payments.tsx | ✅ Implemented | None | Payments.tsx | — | ✅ |
| R-RV-01 | Verified patient ratings (check-in required) | reviews.ts: requireCheckedIn | ✅ Implemented | No "rate this visit" prompt after completing | Bookings.tsx | Add post-visit rating prompt | ⚠️ |
| R-RV-02 | Hospital can reply to reviews | Reviews.tsx | ✅ Implemented | None | Reviews.tsx | — | ✅ |
| R-HV-01 | Health Vault: blood group, genotype, allergies | HealthVault.tsx | ✅ Implemented | None | HealthVault.tsx | — | ✅ |
| R-HV-02 | Emergency snapshot visible in emergency mode | Snapshot component in Emergency.tsx | ✅ Implemented | None | Emergency.tsx | — | ✅ |
| R-HV-03 | Emergency contacts | HealthVault contacts tab | ✅ Implemented | None | HealthVault.tsx | — | ✅ |
| R-HV-04 | Health timeline | HealthVault timeline tab | ✅ Implemented | None | HealthVault.tsx | — | ✅ |
| R-AI-01 | Medic AI chat assistant | Assistant.tsx, ai.ts | ✅ Implemented | None | Assistant.tsx | — | ✅ |
| R-AI-02 | 5 language support | LanguageContext, strings.ts | ✅ Implemented | None | i18n/ | — | ✅ |
| R-WL-01 | Wellness: meals, nutrition, exercise | Wellness.tsx | ✅ Implemented | None | Wellness.tsx | — | ✅ |
| R-FA-01 | First-aid guides (video + steps) | FirstAidLibrary, FirstAidGuide | ✅ Implemented | None | FirstAidLibrary.tsx | — | ✅ |
| R-TR-01 | Triage symptom checker | Triage.tsx | ✅ Implemented | None | Triage.tsx | — | ✅ |
| R-PR-01 | Freemium model: Basic free, Premium paid | Plan.tsx, plans.ts | ✅ Implemented | Billing contact flow not automated | Plan.tsx | Note: by design (manual) | ✅ |
| R-PR-02 | 30-day free trial | startPremiumTrial | ✅ Implemented | None | plans.ts | — | ✅ |
| R-PR-03 | Premium: analytics + automations | Analytics.tsx, Automations.tsx | ✅ Implemented | None | hospital/ | — | ✅ |
| R-NO-01 | In-app notifications | Notifications page, NotificationBell | ✅ Implemented | None | Notifications.tsx | — | ✅ |
| R-NO-02 | Email notifications (team, patient) | team.ts, emailTemplate.ts | ✅ Implemented | None | team.ts | — | ✅ |
| R-AU-01 | USSD/SMS access (phone without internet) | phone.ts, PhoneAccess.tsx | ✅ Implemented | None | phone.ts | — | ✅ |
| R-VF-01 | Hospital verification workflow | Verification.tsx, Admin review | ✅ Implemented | None | Verification.tsx | — | ✅ |
| R-A11-01 | WCAG 2.2 AA accessibility | A11yContext, axe-core audit | ⚠️ Partial | Missing aria-labels on some icon-only buttons; focus management | Multiple | Targeted fixes | ⚠️ |
| R-A11-02 | Keyboard navigation | AppLayout skip-link, focus-visible | ⚠️ Partial | Mobile nav lacks keyboard trap management for drawer | HospitalLayout.tsx | Add focus trap | ⚠️ |
| R-RES-01 | Mobile responsiveness | Tailwind responsive utilities | ⚠️ Partial | HospitalCard status pills overflow on small screens; Bookings table horizontal scroll | Multiple | Fix overflow | ⚠️ |
| R-UX-01 | Loading states | Skeleton, Spinner, useFirstLoad | ⚠️ Partial | FindCare list loading shows skeleton before any error state | FindCare.tsx | — | ✅ |
| R-UX-02 | Empty states | EmptyState component used throughout | ✅ Implemented | None | States.tsx | — | ✅ |
| R-UX-03 | Error states | ErrorState component | ⚠️ Partial | No global error boundary; some service errors only logged to console | App.tsx | Add error boundary | ⚠️ |
| R-UX-04 | Success feedback | Toast system + animations | ✅ Implemented | None | ToastContext.tsx | — | ✅ |
| R-UX-05 | Booking cancellation confirmation | Missing | ❌ Missing | No confirm step before cancel | BookingPassPage.tsx | Add confirm dialog | ❌ |
| R-UX-06 | Post-visit rating prompt | Missing | ❌ Missing | No prompt to rate after completed visit | Bookings.tsx | Add rating CTA on completed bookings | ❌ |
| R-UX-07 | 112 shown in NearestEmergency | Missing | ❌ Missing | 112 only shown in Triage, not in main emergency widget | NearestEmergency.tsx | Add 112 button | ❌ |

---

## 3. Identified Gaps Summary

### Critical / High Priority
1. **NearestEmergency missing 112 fallback** – 112 is a critical emergency backup that should be in the main emergency panel, not only in Triage.
2. **No booking cancellation confirmation** – A patient can accidentally cancel a confirmed booking with one tap. No undo, no confirm dialog.
3. **No post-visit rating prompt** – Rating requires a completed booking but there is no CTA linking to the review form from the patient's bookings list.

### Medium Priority
4. **HospitalCard beds not shown** – Patients see beds data only after clicking through to the full profile, reducing decision-making speed.
5. **FindCare missing blood bank / theatre filter** – Key emergency resources are filterable only via the more-filters modal, not via quick chips.
6. **Doctor dashboard lacks contextual navigation** – The doctor schedule page has limited back-navigation and no hospital context header.
7. **No global error boundary** – Uncaught React render errors crash the entire app with no user-facing recovery.
8. **Mobile overflow on HospitalCard pills** – Status pill row can overflow on screens narrower than 360px.

### Low Priority
9. **ProfileEditor opening hours** – Functional but dense form; could be clearer visually.
10. **FreshnessNote in-line text truncation** – Long hospital names can truncate the freshness message.

---

## 4. HCI / Accessibility Issues

| Issue | Severity | Location |
|---|---|---|
| Icon-only emergency route button (Navigation icon, no text on mobile) | Medium | HospitalCard.tsx |
| Hospital drawer on mobile: no focus trap | Medium | HospitalLayout.tsx |
| No visible confirmation before booking cancellation | High | BookingPassPage.tsx |
| 112 emergency line missing from primary emergency panel | High | NearestEmergency.tsx |
| Rating link missing from completed booking pass | Medium | BookingPassPage.tsx |
| `aria-live` missing on live status update counter in FindCare | Low | FindCare.tsx |

---

## 5. Implementation Status

All items marked ❌ or ⚠️ in the table above will be addressed in Phase 2.
