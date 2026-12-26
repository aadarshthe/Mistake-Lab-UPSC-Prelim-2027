# 🧪 MistakeLab

### Every mistake is an opportunity to improve.

![Version](https://img.shields.io/badge/Version-63.1-047857)
![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Android-047857)
![Database](https://img.shields.io/badge/Database-Supabase-3ECF8E)
![Status](https://img.shields.io/badge/Status-Development%20Frozen-blue)
![Focus](https://img.shields.io/badge/Focus-UPSC%202027-orange)

MistakeLab is a personal examination preparation, mistake analysis and intelligent revision platform built to transform everyday mock-test mistakes into structured learning opportunities.

Originally designed for my UPSC Prelims 2027 preparation, MistakeLab brings mock tests, performance analytics, mistake tracking, spaced revision and daily study planning into a unified workspace.

## 🌐 Live Application

- [Launch MistakeLab Web](https://aadarshthe.github.io/F-MistakeLab-Web-V63.1-Tests-Fix/)
- [Web Source Code](https://github.com/aadarshthe/F-MistakeLab-Web-V63.1-Tests-Fix)
- [Android Source Code](https://github.com/aadarshthe/-F---MistakeLab-Android-V63.1-Tests-Fix)

---

## 💡 Why I Built MistakeLab

While preparing for UPSC, I encountered a recurring problem.

Attempting mock tests was relatively straightforward, but analysing them, manually writing incorrect questions in notebooks, identifying repeated mistakes and remembering revision schedules became increasingly time-consuming.

Over time, my preparation resources became scattered across notebooks, PDFs, spreadsheets and multiple test-series platforms.

I wanted a system that could answer a few fundamental questions:

- Why am I repeatedly making the same mistakes?
- Which subjects and topics require more attention?
- How many marks am I losing through incorrect guesses?
- What should I revise today?
- Is my preparation genuinely improving?

Instead of continuing with fragmented manual workflows, I decided to build my own solution.

MistakeLab is the result of that decision — a personal learning laboratory built by an aspirant, for his own preparation.

---

## 🎯 Core Philosophy

MistakeLab is built around a continuous learning feedback loop:

```mermaid
flowchart TD
    A[Attempt Mock Test] --> B[Analyse Performance]
    B --> C[Identify Mistakes]
    C --> D[Diagnose Weak Topics]
    D --> E[Targeted Revision]
    E --> F[Smart Practice]
    F --> G[Measure Improvement]
    G --> A
```

The objective is not merely to attempt more questions, but to reduce repeated mistakes, improve accuracy and make preparation more systematic.

---

## ✨ Key Features

### 1. Personalized Dashboard

- Examination countdown.
- Daily study overview.
- Preparation progress.
- Study-hour tracking.
- Performance summaries.
- Revision workload.
- Pending tasks and backlogs.
- Activity heatmaps.

### 2. Mock Test Management

- Import mock-test PDFs.
- Convert supported question formats into interactive tests.
- Daily, weekly, sectional and full-length mock tests.
- Previous Year Question practice.
- Individual question timers.
- Answer verification.
- Test history and attempt records.
- Bookmark important questions.
- Add personal notes.
- Rename and organize tests.

### 3. Mistake Book

A centralized digital notebook for incorrect questions.

- Automatic collection of incorrect answers.
- Subject and topic classification.
- Repeated mistake identification.
- Personalized notes.
- Targeted revision.
- Reduced dependence on handwritten mistake notebooks.

### 4. Smart Practice

Focused practice based on previous mistakes.

- Reattempt incorrect questions.
- Practice weak areas.
- Track correction progress.
- Reduce repeated errors.
- Remove corrected questions from active practice according to the configured workflow.

### 5. Spaced Revision System

Structured revision scheduling based on spaced repetition principles.

| Revision cycle | Interval |
|---|---|
| D1 | 1 day |
| D3 | 3 days |
| D5 | 5 days |
| D7 | 7 days |
| D15 | 15 days |
| D30 | 30 days |

Additional capabilities include:

- Daily revision workload.
- Completed and pending revisions.
- Backlog management.
- Subject-wise revision tracking.
- Personalized study planning.

### 6. Performance Analytics

Understand preparation beyond raw mock-test scores.

- Subject-wise performance.
- Topic and subtopic analysis.
- Accuracy tracking.
- Negative marking analysis.
- Confidence-level assessment.
- Repeated mistake detection.
- Difficulty analysis.
- PYQ versus mock-test comparison.
- Weekly performance reports.
- Syllabus coverage.
- Preparation heatmaps.

### 7. Strategy Lab

A dedicated workspace for understanding examination-taking behaviour.

- Question-attempt strategies.
- Confidence calibration.
- Guessing behaviour analysis.
- Time-management insights.
- Negative marking patterns.
- Four-round examination strategy.

### 8. Multiple Examination Workspaces

MistakeLab supports separate preparation environments for different examination goals.

- UPSC
- JEE
- NEET
- CAT
- GATE
- Other examination goals

Each workspace is designed to maintain its own examination date, subjects, tests, revision records and performance analytics.

### 9. Web and Android Synchronization

MistakeLab integrates Supabase for cloud-based data synchronization.

- Email-based authentication.
- Cloud persistence.
- Cross-device synchronization.
- Local data storage.
- Workspace-specific records.
- Backup and restore capabilities.

Successful synchronization requires an active connection and correctly configured Supabase services. Independent backups are recommended.

### 10. User Interface

- Eye-friendly green visual identity.
- Light and dark modes.
- Liquid Glass-inspired interface.
- Responsive layouts.
- Mobile-friendly navigation.
- Focused examination preparation environment.

---

## 📊 UPSC Marking System

MistakeLab incorporates the UPSC Prelims marking structure.

| Examination | Correct answer | Incorrect answer | Unattempted |
|---|---:|---:|---:|
| General Studies Paper I | +2 | −0.6667 | 0 |
| CSAT Paper II | +2.5 | −0.8333 | 0 |

The application uses its configured marking rules to calculate scores and analyse negative marking.

---

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend services | Supabase |
| Database | PostgreSQL via Supabase |
| Authentication | Supabase Auth |
| Cloud storage | Supabase Storage |
| Local persistence | Browser local storage |
| Mobile application | Android WebView |
| Web deployment | GitHub Pages |
| Version control | Git and GitHub |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Web Application] --> C[Application Logic]
    B[Android Application] --> C
    C --> D[Local Storage]
    C --> E[Mock Test Engine]
    C --> F[Analytics Engine]
    C --> G[Revision Engine]
    C --> H[Supabase Integration]
    H --> I[Authentication]
    H --> J[PostgreSQL Database]
    H --> K[Cloud Storage]
```

The application combines local persistence with cloud synchronization to support preparation across web and Android environments.

---

## 🚀 Getting Started

### Using the Web Application

1. Open the [live application](https://aadarshthe.github.io/F-MistakeLab-Web-V63.1-Tests-Fix/).
2. Create an account or sign in.
3. Select your examination goal.
4. Configure your examination date.
5. Import a mock test.
6. Attempt questions and analyse your performance.
7. Revise mistakes using Smart Practice and the revision tracker.

### Running Locally

Clone the repository:

```bash
git clone https://github.com/aadarshthe/F-MistakeLab-Web-V63.1-Tests-Fix.git
```

Navigate to the project directory:

```bash
cd F-MistakeLab-Web-V63.1-Tests-Fix
```

Start a local development server:

```bash
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000
```

Cloud functionality requires a valid Supabase configuration, database schema, authentication settings and appropriate security policies.

---

## 🔐 Data Privacy and Backup

MistakeLab is designed to maintain personal examination preparation records.

Users should:

- Verify successful cloud synchronization.
- Maintain independent backups.
- Protect account credentials.
- Avoid exposing Supabase service-role keys.
- Monitor database and storage usage.
- Import only study materials they are authorized to use.

Cloud synchronization should not be considered a substitute for independent backups.

---

## 📈 Development Journey

MistakeLab began as a simple solution to the inconvenience of manually maintaining a mistake notebook.

Through successive iterations, it evolved into a comprehensive personal preparation workspace incorporating mock-test analysis, revision scheduling, performance tracking, examination strategies and cloud synchronization.

Each major feature originated from a practical preparation requirement rather than an attempt to increase the feature count.

---

## 📦 Current Release

### Version 63.1

Current personal preparation release.

Key improvements include:

- Multiple examination workspaces.
- Editable examination goals and dates.
- Improved mock-test synchronization handling.
- Guest-data recovery mechanisms.
- Test-library refresh improvements.
- Strategy Lab rendering fixes.
- Improved synchronization diagnostics.

---

## 🧊 Development Status

**Development frozen — December 2026.**

MistakeLab has reached the stage where further feature development is no longer my primary objective.

Until UPSC Prelims 2027, development will remain limited to critical bug fixes, data protection and essential maintenance.

The focus has shifted from building the preparation system to using it consistently.

| Milestone | Status |
|---|---|
| Core application development | Completed |
| Mock-test management | Implemented |
| Mistake Book and Smart Practice | Implemented |
| Spaced revision | Implemented |
| Performance analytics | Implemented |
| Web deployment | Completed |
| Android application | Built |
| Supabase integration | Implemented |
| New feature development | Frozen |
| UPSC Prelims preparation | In progress |

---

## ⚠️ Disclaimer

MistakeLab is an independently developed personal educational project.

It is not affiliated with the Union Public Service Commission or any coaching institute.

The application is intended to assist examination preparation and does not guarantee examination success. Imported questions and extracted answers should be verified against their original sources.

Third-party examination materials remain the property of their respective copyright holders.

---

## 👨‍💻 Author

**Adarsh Tripathi**

Built out of necessity, refined through experience and dedicated to continuous improvement.

[GitHub Profile](https://github.com/aadarshthe)

---

## ❤️ A Personal Note

MistakeLab is more than a software project for me.

It represents the frustration of repeatedly making mistakes, the exhaustion of maintaining handwritten records and the determination to make my preparation more disciplined and systematic.

What began as a simple mistake tracker gradually became a personal learning laboratory.

Now, after numerous iterations, it is time to stop improving the laboratory and start improving the aspirant.

**Development Mode: OFF.**

**Preparation Mode: ON.**

**Next Mission: UPSC Prelims — 23 May 2027.**

---

*Made by Adarsh Tripathi with love.*

**Learn from every mistake. Improve with every attempt.**
