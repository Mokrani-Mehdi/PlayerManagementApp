# Handball Club Management Platform
## Product Requirements & Technical Kick-off Brief

**Document status:** Initial product brief for senior developer review  
**Version:** 0.1  
**Date:** 2026-10-31  
**Product:** Handball club management platform  
**Primary users:** Club administrators, coaches, assistant coaches, medical staff (optional), players/parents (future or optional)

---

## 1. Product vision

Build a professional platform for managing a handball club's players, training sessions, matches, attendance, performance, player development, and injuries.

The platform should do more than store data. It should transform data entered during normal club activities into useful information for coaches and club management:

**Player data → Training and match records → Statistics → Performance trends → Development plans → Reports and alerts**

The product must be practical for coaches: routine data entry should be fast, repeated information should be calculated automatically, and advanced evaluation should not require completing a huge form after every session.

## 2. Product goals

1. Maintain a reliable, season-aware record for every player.
2. Manage teams/categories, training sessions, attendance, match fixtures, and match results.
3. Record individual and team statistics.
4. Track player development over time.
5. Provide transparent performance indicators rather than an unexplained single score.
6. Maintain injury/availability information with strict access controls.
7. Provide useful dashboards, reports, and configurable alerts.
8. Support multiple roles and protect personal data, especially for minors.

### Non-goals for the initial release

- Automated video analysis or computer vision.
- Medical diagnosis or automatic clearance to return to play.
- AI-generated coaching decisions.
- Wearable-device integration.
- Public player rankings or social networking.

These can be considered later after the core data model and workflows are stable.

---

## 3. User roles and permissions

Implement role-based access control (RBAC). Permissions should be configurable at the action and data-scope level (club, team/category, individual player).

| Role | Intended access |
|---|---|
| Club administrator | Manage club settings, seasons, categories, teams, users, and records |
| Head coach | Manage assigned teams, sessions, attendance, match records, and player evaluations |
| Assistant coach | Access assigned teams and contribute to sessions/matches according to permissions |
| Medical staff (optional) | Access relevant injury and return-to-sport information; no unrestricted access to unrelated data |
| Player (future) | View own profile, schedule, selected statistics, and development goals |
| Parent/guardian (future) | View permitted information for linked minor player(s) |
| Read-only manager (optional) | View dashboards and reports without editing records |

**Security requirements**
- Apply least-privilege access.
- Restrict injury/medical data to authorized roles.
- Record important changes to sensitive records in an audit log.
- Use explicit consent and appropriate retention rules for minors' personal information, photographs, and health-related data.
- Do not expose phone numbers, addresses, medical information, or other private details in public-facing reports.
- Enforce authorization on the server/API, not only in the UI.

---

## 4. Main navigation / product modules

1. Dashboard
2. Players
3. Training
4. Matches
5. Performance & Statistics
6. Player Development
7. Injuries & Availability
8. Reports
9. Administration & Settings

The first release should prioritize Players, Training, Matches, basic Performance, and Administration. Advanced development plans and medical workflows can follow once the underlying data is dependable.

---

## 5. Player management

Each player has a persistent profile and a season-aware history. Do not overwrite historical facts when a player changes category, jersey number, team, or status.

### 5.1 Personal information
- Player ID (system-generated, immutable)
- First name
- Last name
- Date of birth; calculate age from this rather than storing age as the source of truth
- Optional profile photo
- Nationality (optional)
- Contact phone and email (optional; access-restricted)
- Address (optional; access-restricted)
- Emergency contact name, relationship, and phone
- Parent/legal guardian details for minors
- Consent/document status where applicable

### 5.2 Club registration and sporting identity
- Club registration date
- Registration/season history
- Current team and category (e.g. U10, U12, U16)
- Previous categories/teams, with effective dates
- Player status: Active, Injured/Unavailable, Suspended, Temporarily Inactive, Former Player
- Jersey number (season/team scoped; avoid assuming it is globally unique)
- Primary position and optional secondary position
- Dominant hand: Right, Left, Ambidextrous, Unknown
- Licence/registration number and expiry date, if relevant to the club

Suggested handball positions:
- Goalkeeper
- Left wing
- Right wing
- Left back
- Right back
- Centre back
- Pivot

### 5.3 Physical measurements and testing
Measurements should be timestamped, not stored only as one current value.
- Height (cm)
- Weight (kg)
- Arm span (optional)
- Vertical jump (optional)
- Horizontal jump (optional)
- Sprint test (distance and time)
- Other configurable fitness tests

Each measurement/test record should include:
- Test type
- Value and unit
- Date
- Recording staff member
- Optional notes
- Protocol/version where needed for meaningful comparisons

Avoid medical interpretation of physical measurements. Make access and visibility configurable, particularly for minors.

### 5.4 Equipment sizes
- Clothing size
- Shoe size
- Optional goalkeeper-specific or other equipment sizes
- Last confirmed date

### 5.5 Player profile sections
Recommended tabs:
- Overview
- Personal / Guardian Contacts (permission-restricted)
- Sporting Profile
- Measurements & Fitness Tests
- Attendance
- Training History
- Match History & Statistics
- Performance Trends
- Development Goals
- Injury & Availability (permission-restricted)
- Documents (permission-restricted)

### 5.6 Periodic player evaluation
Allow coaches to assess players periodically, for example every 4–8 weeks, rather than requiring a full evaluation after every session.

Suggested configurable domains:
- Technical skill
- Tactical understanding
- Attack
- Defence
- Physical capacity
- Decision-making
- Communication/teamwork
- Concentration/discipline
- Confidence/resilience

Use a configurable rating scale (for example, 1–10) with written behavioural definitions. Store date, evaluator, context, notes, and scale version. Treat these as coaching assessments, not objective facts.

---

## 6. Training management

### 6.1 Create/edit a training session
Fields:
- Training ID
- Date
- Start and end time
- Team/category
- Venue
- Head coach and optional assistant coaches
- Session type: Technical, Tactical, Physical, Defence, Attack, Goalkeepers, Pre-match, Recovery, Assessment, Other
- Planned objectives
- Session status: Draft, Scheduled, Completed, Cancelled
- General notes

### 6.2 Attendance
For every player eligible for the selected team/session, record:
- Attendance status: Present, Late, Absent, Injured/Unavailable, Excused/Not expected (final statuses to be agreed)
- Arrival time or minutes late, where useful
- Absence reason (optional and permission-controlled)
- Coach note (optional)

Keep attendance status separate from injury status. An injured player may still attend to observe or perform modified work. Define clear rules for attendance-rate calculations, including cancelled sessions and players who joined/left a team mid-season.

### 6.3 Session plan and exercise library
A session may contain an ordered list of exercises/drills.

Suggested fields per exercise:
- Exercise ID and name
- Order within session
- Duration
- Objective/focus
- Description and coaching points
- Intensity (optional)
- Expected number of players
- Equipment
- Optional diagram, image, or video reference
- Tags (e.g. passing, shooting, 6–0 defence, fast break)
- Optional link to a reusable drill from an exercise library

Session summary should calculate planned and actual duration where possible.

### 6.4 Session workload
Optional initial workload tracking:
- Session duration in minutes
- Session-level perceived intensity (RPE) if individual RPE is not collected
- Preferably, individual post-session RPE (scale 1–10) per participating player, if operationally practical
- Workload = duration in minutes × RPE

If individual RPE is collected, calculate individual session load. Aggregate weekly/monthly load only when the underlying data and participation rules are consistent.

**Important:** Workload values are monitoring indicators, not medical advice or injury predictions. Avoid presenting arbitrary thresholds as proven risk forecasts. Any alerts should be configurable and labelled as prompts for staff review.

### 6.5 Session review
After completion, the coach can record:
- Objectives covered (completed/partially completed/not completed)
- Overall session rating (optional)
- What went well
- Areas to improve
- Players to follow up with
- Notable progress/effort/attitude
- Next-session recommendations

Keep this form short and optional enough that coaches will actually use it.

### 6.6 Training Performance Index (TPI)
A possible future feature, not a fixed requirement for v1.

Do not automatically score every player using subjective data that was never collected. Do not conflate attendance, effort, technical skill, tactical execution, and physical workload into one unexplained number.

If an index is implemented:
- Show component scores and the calculation method.
- Make weights configurable and version them.
- Permit “not enough data” rather than fabricating a score.
- Distinguish coach-assessed ratings from measured values.
- Compare players only where context is reasonably comparable.
- Consider displaying a multidimensional performance profile instead of one composite score.

Illustrative domains (weights must be validated with coaches):
- Technical execution
- Tactical execution
- Defensive contribution
- Engagement/effort
- Teamwork/discipline

Attendance should normally be shown separately from performance. RPE/workload should also be shown separately unless a clear, validated use case justifies combining them.

---

## 7. Match management

### 7.1 Match record
Fields:
- Match ID
- Date and start time
- Season
- Competition/tournament
- Round or matchday
- Team/category
- Opponent
- Home/away/neutral venue
- Venue/location
- Match type: League, Cup, Tournament, Friendly, Other
- Match status: Planned, Completed, Postponed, Cancelled
- Final score for and against
- Half-time score (optional)
- Match notes
- Optional match video link
- Optional referee/staff information where useful

Support postponed/cancelled matches without treating them as played matches in statistics.

### 7.2 Squad and player participation
For each player:
- Selection status: Selected, Not selected, Suspended, Injured/Unavailable, Other
- Matchday attendance status
- Participated: Yes/No
- Starting player: Yes/No (optional)
- Position played (may vary from the player's primary position)
- Playing time in seconds/minutes
- Optional notes

Do not infer that a selected player participated. Track selection, attendance, and actual participation separately.

### 7.3 Match statistics: court players
Where data is available, capture:
- Playing time
- Goals
- Total shots
- Shots on target/attempts according to the club's agreed definitions
- Goals by shot type/location (optional)
- 7-metre throws attempted, goals, and misses
- Assists
- Turnovers/lost balls
- Steals/interceptions
- Blocks
- Defensive duels won/lost (optional)
- Fouls committed/drawn (if tracked)
- Two-minute suspensions
- Yellow cards
- Red cards
- Other match events as needed

Every statistic needs a clear definition and consistent recording rules. For example, define what counts as an assist, a blocked shot, a turnover, or a defensive duel. Do not mix events recorded by different standards in season comparisons.

### 7.4 Goalkeeper statistics
Use a separate goalkeeper-oriented view:
- Playing time
- Shots faced
- Saves
- Goals conceded while on court (define attribution rules)
- Save percentage
- 7-metre shots faced and saved
- Saves by shot type/zone, if recorded consistently
- Fast-break saves, if tracked
- Assists/long passes, if tracked

Example calculation:
- Save percentage = saves ÷ shots faced × 100
- If shots faced is zero or missing, show N/A rather than 0%.

Clearly define how rebounds, blocks, posts, and shots against an empty goal are counted.

### 7.5 Team match statistics
Potential fields:
- Goals by half
- Total shots and shooting percentage, if recorded
- Turnovers
- 7-metre attempts/goals
- Two-minute suspensions/cards
- Goalkeeper saves/save percentage
- Technical notes on attack and defence
- Tactical systems used (optional)

Only calculate metrics supported by recorded data. Do not show a statistic as zero when it is actually unknown or not entered.

---

## 8. Match Performance Index (MPI)

Potential future feature. A single universal formula is not recommended.

### Requirements
- Use position-aware models (goalkeeper vs court player at minimum).
- Show the underlying components and raw statistics.
- Make formulas and weights configurable, documented, and versioned.
- Distinguish objective match events from coach ratings.
- Account for playing time and role where appropriate.
- Avoid rewarding volume alone; consider efficiency and contribution.
- Do not compare players directly when data quality, role, minutes, or context differs materially.
- Display sample size and confidence/data-completeness warnings.
- Allow coaches to review/correct data.
- Do not use the score as the sole basis for selection, promotion, or other consequential decisions.

Potential court-player domains:
- Shooting efficiency and goals
- Assists/creation
- Turnovers
- Defensive contribution
- Discipline
- Playing-time-adjusted contribution

Potential goalkeeper domains:
- Save percentage
- Saves/volume
- 7-metre performance
- Shot-context breakdowns, if reliably captured
- Distribution/assists, if tracked

The exact formula should be designed and validated with experienced handball coaches after the event/statistics model is agreed. The earlier suggested percentages are examples only and must not be treated as validated performance science.

---

## 9. Player development

Provide optional development plans for individual players.

Each goal should contain:
- Goal ID
- Player
- Skill/domain
- Baseline rating or metric
- Target
- Start date and target date
- Responsible coach
- Planned actions/drills
- Check-in history
- Status: Not started, In progress, Achieved, On hold, Cancelled
- Notes and evidence

Examples:
- Improve shooting technique.
- Improve defensive positioning.
- Improve decision-making under pressure.

Use periodic check-ins and historical data to show progress. Avoid presenting subjective ratings as precise percentages unless the calculation is clearly defined and meaningful.

---

## 10. Injury and availability management

This module contains sensitive data and must be permission-restricted.

Potential fields:
- Injury/availability record ID
- Player
- Date reported
- Body area/type, only to the extent needed
- Status: Reported, Under assessment, Modified participation, Unavailable, Return-to-training, Returned (final vocabulary to be agreed)
- Restrictions and operational notes
- Relevant staff member
- Review date
- Expected return date (optional estimate)
- Actual return date
- Return-to-sport clearance status and responsible authorized professional, if applicable

Requirements:
- Do not make diagnoses or predict injuries automatically.
- Do not treat an estimated return date as medical clearance.
- Do not allow a coach to override a medical restriction unless the club's authorized process explicitly permits it.
- Record changes to sensitive information.
- Keep medical details hidden from users who do not need them.
- Provide a simple availability summary for team planning without exposing unnecessary medical details.

---

## 11. Dashboard, analytics, and reports

### 11.1 Club/team dashboard
Potential cards:
- Active players by category
- Upcoming training sessions and matches
- Attendance over a selected period
- Current unavailable players (only details allowed by the viewer's role)
- Recent match results
- Team performance trends
- Upcoming tasks/reviews

### 11.2 Player dashboard
- Training attendance rate
- Match appearances and minutes
- Goals, assists, shooting efficiency, and other recorded statistics
- Goalkeeper-specific statistics where relevant
- Periodic evaluation history
- Fitness-test trends
- Development goals and status
- Workload trends where individual RPE data exists

### 11.3 Reports
- Player profile/report
- Team attendance report
- Training session report
- Match report
- Season statistics report
- Player development report
- Injury/availability report for authorized staff
- Export to CSV/PDF as appropriate, with permissions applied to exports

### 11.4 Trends and alerts
Potential configurable alerts:
- Attendance below a defined threshold
- Missing match statistics or incomplete session records
- Development goal review due
- Expiring registration/licence
- Workload change that warrants staff review, if valid individual data exists
- Declining performance trend across a sufficiently large sample

Alerts must explain the triggering data, time window, and threshold. Do not present them as definitive medical or performance conclusions.

---

## 12. Seasons, teams, categories, and history

The data model must support multiple seasons and categories.

- A player may change team/category over time.
- Jersey number and primary position may change by season/team.
- Statistics must be filterable by season, team, competition, and date range.
- Historical match and training records must remain attached to the team/category at the time of the event.
- Define how players joining or leaving mid-season affect attendance denominators and statistics.
- Support a player being associated with multiple teams/categories if the club needs this.

---

## 13. Suggested domain model / entities

This is a starting point for technical design, not a final schema.

| Entity | Purpose |
|---|---|
| Club | Club settings and identity |
| User | Authentication identity |
| Role / Permission | Access control |
| Season | Season dates and status |
| Category | U10, U12, U16, etc. |
| Team | Team within a category/season |
| Player | Stable player identity and core personal data |
| PlayerContact | Player, guardian, and emergency contact information |
| PlayerRegistration | Player-to-team/season association and dates |
| PlayerPositionHistory | Primary/secondary positions over time |
| PlayerMeasurement | Dated physical measurement or test result |
| PlayerEvaluation | Periodic coach assessment |
| TrainingSession | Session metadata |
| TrainingAttendance | Player's attendance at a session |
| Exercise | Reusable exercise/drill library |
| TrainingSessionExercise | Ordered exercise instances in a session |
| SessionReview | Post-session objectives and notes |
| PlayerSessionRPE | Optional individual perceived-exertion response |
| Match | Fixture, opponent, competition, score, and status |
| MatchSquadPlayer | Selection, attendance, participation, position, playing time |
| MatchEvent | Event-level record where needed |
| PlayerMatchStatistics | Aggregated individual match statistics, if not derived from events |
| TeamMatchStatistics | Aggregated team statistics, if not derived from events |
| DevelopmentGoal | Individual goal and target |
| DevelopmentCheckIn | Progress review history |
| InjuryAvailabilityRecord | Restricted injury/availability history |
| Document | Metadata for permitted uploaded documents |
| AuditLog | Security-sensitive change history |
| Notification | Alerts and reminders |

### Data modelling notes
- Use immutable IDs and foreign keys.
- Prefer normalized relational tables for core records.
- Decide whether match statistics are entered as totals or derived from event-by-event logging. Event logging is richer but slower to enter; an initial release can support aggregate entry with a future event-log path.
- Store timestamps consistently and define the club's timezone.
- Use explicit units for measurements.
- Store missing/unknown values as null, not zero.
- Add created/updated timestamps and actor IDs to important records.
- Soft deletion/archive may be preferable for historical sports records; define data retention and deletion policies.
- Add indexes for common queries: player + season, team + date, match + player, session + player.
- Keep audit history for sensitive or consequential changes.

---

## 14. Core business rules and calculations

These definitions need product-owner/coaching approval before implementation.

### Attendance rate
A proposed formula:
`attendance_rate = attended_eligible_sessions / eligible_sessions × 100`

Before implementing, define:
- Whether Late counts as attended.
- Whether excused absences are included in the denominator.
- Whether cancelled sessions are excluded.
- How injury/unavailability is treated.
- How players joining/leaving mid-season are handled.

### Shooting percentage
`shooting_percentage = goals / shots_attempted × 100`

Return N/A when attempts are missing or zero. Define whether 7-metre throws are included in overall attempts and show a separate 7-metre percentage.

### Goalkeeper save percentage
`save_percentage = saves / shots_faced × 100`

Return N/A when shots faced are missing or zero. Define attribution when multiple goalkeepers play.

### Training workload
`session_load = session_duration_minutes × individual_RPE`

Use only when duration and the player's own RPE are available. Do not infer individual load from team-level RPE.

### Composite performance indexes
No final TPI/MPI formula is approved by this brief. Do not hard-code arbitrary weights as if they were validated. Prototype with coaches, test against real examples, document limitations, and version formulas.

---

## 15. UX principles

- Mobile-friendly and fast, especially for coaches in a sports hall.
- Optimize frequent workflows: take attendance, complete a session, record a score, enter player statistics.
- Provide bulk actions and keyboard-friendly entry where appropriate.
- Keep mandatory fields minimal; allow drafts and completion later.
- Show clear empty, loading, validation, and error states.
- Confirm destructive actions and preserve history where appropriate.
- Use consistent labels for attendance, selection, participation, injury, and suspension.
- Make statistics definitions discoverable.
- Make charts filterable by season, team, competition, and date range.
- Avoid making rankings the only way to understand performance.
- Design for accessibility and readable contrast.

### Suggested key workflows

**Training**
1. Coach selects team/category and date.
2. System loads the relevant roster for that date.
3. Coach records attendance.
4. Coach adds/reuses exercises and objectives.
5. Session is completed.
6. Coach adds optional review and workload/RPE data.
7. Dashboard and player histories update.

**Match**
1. Coach creates fixture.
2. Coach selects squad.
3. Coach records match result.
4. Coach records player participation, minutes, and statistics.
5. System validates totals and calculates supported metrics.
6. Coach reviews and finalizes the match report.
7. Season and player dashboards update.

**Player development**
1. Coach opens player profile.
2. Coach creates goal and baseline.
3. Coach records periodic check-ins.
4. System displays history and target status.

---

## 16. Non-functional requirements

- **Security:** authentication, server-side authorization, secure secrets, protection against common web/API vulnerabilities.
- **Privacy:** data minimization, least privilege, retention/deletion policy, careful handling of minors' and health-related data.
- **Reliability:** validation, transactional writes where appropriate, backups, error logging, recovery procedure.
- **Performance:** pagination and filtering for lists; avoid loading every player's complete history at once.
- **Auditability:** record important edits to match results, player identity, permissions, and restricted health records.
- **Maintainability:** modular domain boundaries, documented APIs, migrations, automated tests, clear naming conventions.
- **Accessibility:** keyboard navigation, readable labels, responsive layouts, accessible contrast.
- **Localization:** choose a default language and locale; keep date, time, number, and text formatting localizable.
- **Data export:** authorized CSV/PDF export with sensitive-field filtering.
- **Observability:** structured logs and actionable error reporting; do not log sensitive medical/contact data unnecessarily.

---

## 17. Testing and acceptance criteria

At minimum, include automated tests for the following.

### Player management
- Create, update, archive, and search players.
- Age is derived from date of birth.
- Category/team changes preserve historical associations.
- Permissions prevent unauthorized access to contacts and injury data.

### Training
- Create/edit/cancel/complete sessions.
- Attendance can be recorded for the correct roster and date.
- Cancelled sessions do not incorrectly affect attendance rates.
- Duplicate attendance records for the same player/session are prevented.
- Workload is calculated only when valid duration and RPE values exist.

### Matches
- Match result and status can be managed.
- Selected, present, and participated are separate states.
- Goal and shot calculations handle missing/zero values safely.
- Goalkeeper calculations handle zero/missing shots faced.
- Statistics do not double-count a player or event.
- Postponed/cancelled matches are excluded from played-match totals.

### Security and data quality
- Server rejects unauthorized requests even if a UI control is bypassed.
- Sensitive data is omitted from unauthorized exports and API responses.
- Audit events are created for agreed sensitive changes.
- Null values are not silently treated as zero.
- Historical records remain correct after a roster change.

### UX
- Main training attendance workflow is usable on a phone.
- Forms preserve drafts or clearly warn before losing unsaved changes.
- Empty and error states are understandable.
- Important calculations display their definitions.

---

## 18. Recommended delivery plan

### Phase 0 — Discovery and technical design
- Confirm target users, club structure, and primary workflows.
- Validate handball terminology and statistical definitions with coaches.
- Confirm data privacy/consent requirements for minors.
- Choose architecture, deployment model, authentication, and backup strategy.
- Agree the data model, API conventions, and MVP acceptance criteria.
- Create low-fidelity wireframes for the three core workflows.

### Phase 1 — MVP foundation
- Authentication and roles
- Club, seasons, categories, and teams
- Player CRUD and player profiles
- Player-to-team/season registrations
- Training creation and attendance
- Match creation, squad selection, result entry
- Basic individual/team statistics
- Basic dashboard and filters
- Database migrations, validation, audit basics, tests, backups

### Phase 2 — Operational completeness
- Exercise library and session planning
- Session review
- Match statistics expansion and goalkeeper-specific fields
- CSV/PDF reports
- Player history and season comparisons
- Injury/availability module with restricted access
- Better mobile UX and bulk data entry

### Phase 3 — Development and analytics
- Periodic player evaluations
- Development goals and check-ins
- Physical test history and charts
- Individual RPE/workload trends
- Configurable alerts
- TPI/MPI prototypes with coach validation and documented formulas

### Phase 4 — Optional extensions
- Player/parent portal
- Video links and event annotations
- Notifications/calendar integration
- Multi-club or multi-tenant support if required
- AI-assisted summaries only after data quality, consent, and governance are established

---

## 19. Decisions required from the senior developer / product owner

Resolve these before locking the architecture:

1. Is this for one club or multiple clubs?
2. Which devices must be supported at launch (desktop, tablet, mobile)?
3. What is the intended technology stack and hosting budget?
4. Will users authenticate with email/password, social login, or an existing identity provider?
5. Is internet access reliable at training venues? Is offline entry required?
6. Who can view player contact details, guardian details, and medical information?
7. Which languages are required at launch?
8. What is the official definition of each handball statistic to be recorded?
9. Will match stats be entered as totals or captured event by event?
10. Which attendance statuses count toward attendance rate?
11. How are categories, teams, and eligibility defined for each season?
12. Are player/parent accounts in scope for MVP?
13. What reports and exports are mandatory?
14. Is there a required data retention/deletion policy?
15. Are TPI/MPI required for MVP, or should they wait until reliable statistics exist?

---

## 20. Definition of MVP success

The MVP is successful when an authorized coach can:
- Find and maintain a player's profile.
- Assign players to the correct team/category and season.
- Create a training session and record attendance quickly.
- Record a match, opponent, score, squad, participation, and agreed basic statistics.
- View a player's training and match history.
- View accurate, explainable attendance and match-statistics summaries.
- Export permitted reports without exposing restricted data.
- Trust that historic records remain correct after changes to the roster.

**Recommendation:** Prioritize data quality, usability, clear definitions, security, and history before sophisticated performance scoring. A transparent system with dependable records will be more valuable than an impressive but arbitrary overall score.
