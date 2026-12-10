# MistakeLab — UPSC Prelims 2027

**Master your mistakes. Own your Prelims.**

MistakeLab is a personalised mock test, performance analytics and revision platform designed for UPSC Civil Services aspirants. It transforms conventional PDF-based mock tests into interactive quizzes and helps aspirants identify weaknesses, analyse mistakes and build subject mastery through targeted practice.

## Live Dashboard

[Launch MistakeLab](https://aadarshthe.github.io/Mistake-Lab-UPSC-Prelim-2027/)

## Key Features

### Mock Test Engine
- Import question papers and solution PDFs.
- Automatically extract questions, options and answer keys.
- Support for Daily Tests, Weekly Tests, Sectional Tests, Full-Length Tests and PYQs.
- Support for GS Paper I and CSAT.
- Individual question timers and overall test timers.
- One-click question verification.
- Access to original question papers and solutions.

### Mistake Book
- Automatically record incorrectly answered questions.
- Organise mistakes by subject, topic and subtopic.
- Review previous mistakes and explanations.
- Track revision progress and recurring weaknesses.

### Smart Practice
- Generate personalised quizzes from incorrectly answered questions.
- Select specific subjects and topics for targeted practice.
- Remove corrected questions from the active practice queue.
- Reattempt incorrect questions to strengthen conceptual understanding.

### Performance Analytics
- Subject mastery heatmap.
- Topic and subtopic performance analysis.
- Accuracy and score progression.
- Question-wise time analysis.
- Identification of strong and weak areas.
- Test category-wise performance tracking.

### Cloud Synchronisation
- Secure email and password authentication.
- Supabase-powered database persistence.
- Private cloud storage for uploaded PDFs.
- Cross-device data synchronisation.
- Local backup and recovery.
- Row Level Security for user-specific data access.

## Supported Test Formats

| Test Category | Supported |
|---|---|
| Daily Tests | Yes |
| Weekly Tests | Yes |
| Sectional Tests | Yes |
| Full-Length Tests | Yes |
| Previous Year Questions | Yes |

PDF extraction has been tested with selected papers from Sarrthi IAS, ForumIAS and Vajiram & Ravi. Extraction accuracy may vary depending on PDF formatting and scan quality.

## Marking Scheme

| Paper | Correct Answer | Incorrect Answer | Unattempted |
|---|---:|---:|---:|
| GS Paper I | +2 | -0.66 | 0 |
| CSAT Paper II | +2.5 | -0.83 | 0 |

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive user interface |
| JavaScript | Application logic and analytics |
| PDF.js | PDF text extraction |
| Tesseract.js | OCR-based document processing |
| IndexedDB | Local data persistence |
| Supabase | Authentication, database and cloud storage |
| PostgreSQL | Persistent workspace data |
| GitHub Pages | Application hosting |

## System Architecture

```text
MistakeLab Frontend
        |
        |-- PDF Extraction Engine
        |-- Interactive Mock Test Engine
        |-- Mistake Management System
        |-- Performance Analytics
        |-- Smart Practice Engine
        |
        |-- Local Browser Storage
        |
        +-- Supabase
              |-- Authentication
              |-- PostgreSQL Database
              |-- Private PDF Storage
              +-- Row Level Security
```

## How It Works

1. Create an account or sign in.
2. Upload a question paper and its corresponding solution PDF.
3. Review and verify the extracted questions.
4. Attempt the interactive mock test.
5. Analyse your score, accuracy and time management.
6. Review incorrect questions in the Mistake Book.
7. Practise weak topics using Smart Practice.
8. Track improvement through the Performance Lab.

## Getting Started Locally

Clone the repository:

```bash
git clone https://github.com/aadarshthe/Mistake-Lab-UPSC-Prelim-2027.git
```

Open the project folder in VS Code and launch `index.html` using the Live Server extension.

No Node.js, npm or additional backend server is required.

For an independent cloud deployment, configure your own Supabase project, publishable key, database schema and storage access policies.

## Data Privacy

MistakeLab uses authenticated workspaces, Row Level Security and private storage to protect individual user data.

Personal mock test records, uploaded documents and performance data are stored separately for each authenticated user.

## Current Version

**V21 — Supabase Cloud Integration**

- Cloud authentication
- Persistent database storage
- Private PDF storage
- Cross-device synchronisation
- Optimised large mock test extraction
- Bulk question verification
- Improved dashboard rendering

## Project Philosophy

Preparation is not just about attempting more mock tests. It is about understanding why mistakes happen, correcting them systematically and ensuring they are not repeated.

**Attempt. Analyse. Revise. Improve. Repeat.**

---

Built for UPSC Civil Services Examination aspirants, with a focus on Prelims 2027.

*This is an independent educational project and is not affiliated with UPSC or any coaching institute.*
