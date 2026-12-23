# GoG Internship & Placement Portal — Software Requirements Specification

Version 1.0 · Prepared for Geeks of Gurukul (GoG) · Stack: Next.js, MongoDB, Poppins

## 1. Purpose and Vision

The portal is a single controlled channel between hiring companies, college TPOs and students. GoG sits in the middle as the trusted broker. Companies are verified and masked, TPOs get full transparency over every opportunity and student status, and students see a clear roadmap of their journey from application to offer.

Problems it solves:

- **Rivalry and disintermediation:** TPOs contacting companies directly. Solved by masking company identity until the right moment.
- **TPO fear of losing control:** TPOs can remove a student from a company, with a mandatory reason that is logged.
- **Lack of transparency:** every TPO sees all companies and the status of their students against each.
- **Fake or weak companies:** a structured verification score yields Gold, Silver or No badge.

## 2. Scope

**In scope:** authentication and RBAC, company onboarding and verification, openings (internship and placement), college and TPO management, student profiles and applications, masking engine, screening tests, process roadmap, dashboards (admin, manager, TPO, student), notifications, audit log.

**Out of scope for v1:** payments, video interviews, mobile apps, real e-mail or SMS delivery (stubbed), live LinkedIn or GST API calls (manual entry with a verifier checklist).

## 3. Roles and RBAC

| Role | Who | Access summary |
| --- | --- | --- |
| Admin | Founders, Placement Head | Everything, including Company PoC details, masking controls, role management, audit log |
| Manager | AD, HoI, OM | Everything except Company PoC details |
| TPO | One or more per college | Masked company list, openings, own college students, applications, removals with reason |
| Student | Registered students | Own profile, eligible openings, applications, roadmap, tests |
| Company | Company HR user | Own company profile, own openings, applicants shortlisted for them, own screening tests |

### Permission matrix

| Capability | Admin | Manager | TPO | Student | Company |
| --- | --- | --- | --- | --- | --- |
| Manage users and roles | Yes | No | No | No | No |
| View Company PoC details | Yes | No | No | No | Own only |
| Create or edit company | Yes | Yes | No | No | Own |
| Verify company, assign badge | Yes | Yes | No | No | No |
| Create openings | Yes | Yes | No | No | Own |
| Reveal or hide company identity | Yes | Request only | No | No | No |
| View company name | Always | Always | Only when unmasked | Only after registration and unmask | Self |
| Create screening test | Yes | Yes, on behalf of company | No | No | Own |
| Apply students to openings | No | Yes (assist) | Yes, own college | Self | No |
| Remove student from company | Yes | Yes | Yes, with reason | No | No |
| College-wise dashboards | All | All | Own college | No | No |
| Audit log | Yes | Read | No | No | No |

Enforcement is server-side on every API route (middleware plus per-route policy), never UI-only.

## 4. Company Masking Rules

The masking engine is the core product rule.

1. **Default state:** TPOs and students see a masked alias (for example “Company #A-1042, Fintech, 200–500 employees, Bengaluru, Gold badge”). Name, logo, website, domain, PoC and exact address are hidden.
2. **Visible always (masked view):** industry, size band, city, badge, opening title, type, stipend or CTC range, skills, eligibility, dates, process stages.
3. **Unmask levels (set by Admin per company or per opening):** Level 0 masked; Level 1 name visible to TPO; Level 2 name visible to students who registered for that opening; Level 3 full details except PoC. PoC details are never exposed to TPO or students.
4. **Student rule:** neither TPO nor student sees the company name until the student has registered for the opening, and then only if Admin has allowed it.
5. **Leak controls:** masked pages strip names from job descriptions (Admin or Manager reviews text before publish), file names, and screening test content; each unmask is audit-logged with who, when, and why.
6. **TPO accountability:** every TPO profile requires name, designation, college and college logo. These are shown alongside the GoG logo on every TPO-facing and company-facing artifact.

## 5. Functional Requirements

### 5.1 Authentication and Account Management

- E-mail and password login with role-based redirect; secure sessions (httpOnly cookies, JWT or session store), password hashing, rate-limited login, forgot and reset password.
- Dummy credentials seeded initially: one per role plus two colleges with TPOs and ten students.
- Account status: active, suspended, pending approval.

### 5.2 Company Management (Admin, Manager)

- **Company details:** legal name, brand name, logo, industry, size, website, description, HQ and office locations, year established.
- **Company PoC details (Admin only):** name, designation, phone, e-mail, LinkedIn, alternate contact.
- **Company verification details:** CIN, GST number, employee count (LinkedIn or other source with link), HR e-mail on company domain, years since establishment, real office location (address plus map pin, optional site-visit note).
- Status flow: Draft → Submitted → Under review → Verified or Rejected.

### 5.3 Verification and Badges

Each parameter is scored by the reviewer with an evidence link or upload.

| Parameter | Check | Weight |
| --- | --- | --- |
| CIN | Valid and active on MCA record | 25 |
| GST | Valid, matches legal name | 20 |
| Employee count | Matches claimed band via LinkedIn or portal | 15 |
| HR e-mail | Company domain, not free mail, MX valid | 15 |
| Years of establishment | Age of company | 10 |
| Real office location | Address confirmed or visited | 15 |

- **Gold:** score 85 or above and CIN, GST, HR e-mail and location all passed.
- **Silver:** score 60 to 84, or any one of the four mandatory checks pending.
- **No badge:** below 60 or unverified. No-badge openings require Admin approval before TPO visibility.
- Thresholds are configurable by Admin. Badges can be revoked, with reason and audit entry.

### 5.4 Openings

- Fields: title, type (internship, placement, or internship-to-placement), department, skills, locations, work mode, stipend or CTC range, duration, positions, eligibility (branch, CGPA, backlogs, passing year), application deadline, selection stages, JD file.
- Status: Draft → In review → Published → Closed → Archived.
- Targeting: Admin or Manager chooses which colleges can see the opening.

### 5.5 College and TPO Management

- College profile: name, logo, city, state, university affiliation, branches, student strength, status.
- TPO profile: name (mandatory), designation, college (mandatory), college logo, contact. A TPO cannot be activated without these.
- College-wise student upload via CSV with validation and duplicate checks.

### 5.6 Student Management and Profile

- Student details: name, roll number, college, branch, semester, CGPA, backlogs, skills, resume upload, projects, links, passing year.
- Profile completeness meter; applying is blocked below a configurable threshold.

### 5.7 Application Workflow

- **Student self-apply** to eligible openings, or **TPO-applied** for students of their college, or Manager assisted.
- Student-facing status for every application: Registered → Under review → Screening test → Interview rounds → Offer → Joined, or Rejected or Withdrawn.
- **TPO removal:** TPO can remove a student from a company opening only by selecting a reason category and entering a free-text reason. The student is notified, and Admin and Manager see it in the audit trail.
- Duplicate application and eligibility checks on the server.

### 5.8 Student Roadmap

Every opening has a published process roadmap, and each student sees their own position on it.

- Stages example: Registration → Resume screening → Online test → Technical interview → HR interview → Offer → Joining.
- Visual stepper shows completed, current, upcoming and failed stages, with dates and next-action prompts. Internship and placement tracks are shown separately.

### 5.9 Screening Tests

- Company (own) or Manager on behalf of company creates tests: MCQ in v1, with sections, timer, marks, negative marking, randomised order, pass mark.
- Assign to an opening or a stage; students take the test in a controlled page (timer, autosave, tab-switch warnings logged).
- Results visible to Admin, Manager, the owning company and the student; TPO sees pass or fail counts for their college.
- Test content is checked for company name leakage before assignment.

### 5.10 Dashboards

**Admin:** total companies by badge and status, openings, applications funnel, placements and internships by college, TPO activity, pending reviews, pending unmask requests, exportable college-wise summary.

**Manager:** same without PoC data, plus work queues for verification and opening review.

**TPO (own college):**

- Companies listed in total, applied by my college, not yet applied.
- Students placed (placement) and students interned, with counts and percentages.
- Full opening list with masked company alias and, per opening, the status of each student of the college.
- Removals made, pending actions, upcoming deadlines.

**Student:** eligible openings, my applications with roadmap position, upcoming tests and interviews, profile completeness, offers.

**Company:** own openings, applicants by stage, tests, schedule.

### 5.11 Notifications and Audit

- In-app notifications (bell, unread count); e-mail stubbed behind an adapter.
- Immutable audit log for logins, unmasks, badge changes, removals, role changes, and exports.
- Search, filters, pagination and CSV export on all tables.

## 6. Data Model (MongoDB collections)

- **users:** email, passwordHash, role, status, collegeId, companyId, profileRef
- **colleges:** name, logo, city, state, affiliation, status
- **tpos:** userId, name, designation, collegeId, collegeLogo
- **students:** userId, collegeId, rollNo, branch, semester, cgpa, backlogs, skills, resumeUrl
- **companies:** legalName, brandName, alias, logo, industry, sizeBand, locations, yearEstablished, maskLevel, badge, status
- **companyPocs:** companyId, name, designation, phone, email (Admin only)
- **verifications:** companyId, cin, gst, employeeCount, employeeSource, hrEmail, yearsEstablished, officeLocation, evidence, scores, totalScore, badge, reviewedBy
- **openings:** companyId, title, type, eligibility, compensation, stages, status, visibleColleges
- **applications:** openingId, studentId, collegeId, appliedBy, status, currentStage, stageHistory, removal {by, reason, at}
- **tests, testAttempts:** questions, settings, answers, score
- **notifications, auditLogs, unmaskRequests**

## 7. API Outline (Next.js route handlers)

`/api/auth/*`, `/api/companies`, `/api/companies/:id/verification`, `/api/companies/:id/unmask`, `/api/openings`, `/api/colleges`, `/api/tpos`, `/api/students`, `/api/applications`, `/api/applications/:id/remove`, `/api/tests`, `/api/dashboard/{admin|tpo|student|company}`, `/api/audit`. Responses pass through a serializer that applies the masking policy for the caller’s role, so masked fields never leave the server.

## 8. Non-Functional Requirements

- **Security:** server-side RBAC, field-level masking, input validation (zod), CSRF protection, secure file upload with type and size limits, audit logging.
- **Performance:** dashboards under 2 seconds for 10,000 students; pagination everywhere.
- **Accessibility:** WCAG 2.1 AA, keyboard navigation, visible focus states, contrast of at least 4.5:1.
- **Responsiveness:** desktop first, fully usable on tablet and mobile.
- **Local state:** UI preferences, filters, drafts and unsent forms persisted in localStorage; all data of record goes through the API to MongoDB.

## 9. UI/UX Design System

- **Typeface:** Poppins only (400, 500, 600, 700). Type scale 12 / 14 / 16 / 20 / 24 / 32.
- **Colour:** GoG brand colours taken from geeksofgurukul.com, applied sparingly. Neutral slate and white surfaces carry the interface. Green is limited to success states and small accents. Semantic colours: success, warning, danger, info. Badge colours: gold, silver, neutral.
- **Layout:** left sidebar navigation with role-aware items, top bar with search, notifications and profile; 8 px spacing grid; content max width with consistent page headers and breadcrumbs.
- **Components (micro):** buttons (primary, secondary, ghost, danger), inputs, selects, date pickers, tags, status pills, badges, avatars, tooltips, toasts, skeleton loaders, empty states.
- **Components (macro):** data tables with filters and bulk actions, KPI cards, charts, stepper roadmap, modals and side drawers, form wizards, file upload, test player, timeline, college logo plus GoG co-brand header.
- **States:** every screen designed for loading, empty, error and permission-denied states.
- **Tone:** dense but readable, restrained shadows, no decorative gradients or stock illustration overload.

## 10. Seed Data and Dummy Credentials

Dummy accounts for each role (admin, manager, two TPOs, three students per college, two companies), created by a seed script. All passwords are placeholders to be replaced before any real deployment.

## 11. Delivery Phases

1. **Foundation:** Next.js app, theme and design tokens, auth, RBAC, MongoDB, seed script.
2. **Core data:** colleges, TPOs, students, companies, verification and badges.
3. **Marketplace:** openings, masking engine, applications, TPO removal flow, roadmap.
4. **Dashboards:** admin, manager, TPO, student, company, college-wise summaries.
5. **Screening tests:** builder, player, results.
6. **Hardening:** notifications, audit log, exports, accessibility pass, QA.

## 12. Open Questions

1. Should the company name become visible to the student at registration automatically, or only after Admin approval per opening? (This SRD assumes both are required.)
2. Exact GoG brand colour values and logo files for the theme.
3. Do companies log in and post openings themselves, or does GoG always create them on their behalf at launch?
4. Do TPOs apply on behalf of students only, or can students also apply directly?
5. Final badge scoring weights and Gold threshold.
6. Which internship stipend and placement CTC fields can be shown while the company is masked?
