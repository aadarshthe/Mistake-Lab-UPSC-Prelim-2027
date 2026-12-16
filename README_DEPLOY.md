# MistakeLab — UPSC Prelims 2027

**Practice smarter. Understand your mistakes. Improve with every test.**

MistakeLab is a UPSC Prelims preparation and performance-analysis dashboard designed to help aspirants identify weak areas, track mistakes, analyze mock tests, and plan revision using data-driven insights.

Rather than simply displaying test scores, MistakeLab helps answer an important question:

**Why am I losing marks, and what should I improve next?**

## Live Website

[Launch MistakeLab](https://aadarshthe.github.io/Mistake-Lab-UPSC-Prelim-2027/)

## Features

### 1. PDF Mock Test Import
- Import question papers and solutions.
- Convert supported PDFs into interactive MCQ tests.
- Support for daily, weekly, sectional, and full-length tests.
- Question-wise timing and performance tracking.

### 2. Mistake Book
- Automatically collect incorrectly answered questions.
- Organize mistakes by subject, topic, and subtopic.
- Revisit incorrect questions through Smart Practice.
- Track improvement over repeated attempts.

### 3. Performance Analytics
- Subject-wise accuracy and scores.
- Topic-wise strengths and weaknesses.
- Negative marking analysis.
- Question difficulty analysis.
- Test history and performance trends.

### 4. Smart Practice
- Practice questions from weak areas.
- Revise previously incorrect questions.
- Track improvement through repeated practice.

### 5. Preparation Dashboard
- Countdown to UPSC Prelims 2027 — **23 May 2027**.
- Preparation consistency heatmap.
- Subject-wise progress.
- Test and revision history.

### 6. Strategy Lab
- Review test performance.
- Identify repeated mistakes.
- Compare strengths and weaknesses.
- Use performance insights to prioritize revision.

### 7. Cloud Sync
- Supabase-based authentication and data synchronization.
- Access saved preparation data across supported browser sessions.
- Maintain test history and progress.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive interface and styling |
| JavaScript | Quiz engine, analytics, and application logic |
| PDF.js | PDF text extraction |
| Tesseract.js | OCR for supported scanned documents |
| Supabase | Authentication and cloud data |
| GitHub Pages | Static website hosting |

## Project Structure

```text
MistakeLab/
├── index.html
├── css/
│   ├── base.css
│   ├── ui-and-landing.css
│   ├── analytics.css
│   └── editorial.css
├── js/
│   ├── 00-theme-bootstrap.js
│   ├── 02-app-core.js
│   ├── 03-exam-and-reports.js
│   ├── 10-supabase-public-config.js
│   ├── 11-supabase-data-sync.js
│   ├── 13-pdf-extraction-parsers.js
│   ├── 18-strategy-lab.js
│   └── ...
├── assets/
│   ├── mistake-mark.webp
│   ├── newspaper-reader.webp
│   ├── illustrated-students.gif
│   └── ...
├── verify.py
├── build-manifest.json
└── README_DEPLOY.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/aadarshthe/Mistake-Lab-UPSC-Prelim-2027.git
cd Mistake-Lab-UPSC-Prelim-2027
```

### 2. Start a Local Server

Make sure Python 3 is installed.

```bash
python3 -m http.server 8000
```

Open:

`http://localhost:8000`

### 3. Deploy on GitHub Pages

1. Push the project files to the `main` branch.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select `main` and `/ (root)`.
5. Save and wait for deployment.

The application will be available at:

https://aadarshthe.github.io/Mistake-Lab-UPSC-Prelim-2027/

## Important Notes

- Keep `index.html` in the repository root.
- Preserve the `css/`, `js/`, and `assets/` directory structure.
- Do not upload only `index.html`; the modular application requires its supporting files.
- PDF extraction quality depends on the document format and scan quality.
- Keep Supabase service-role keys and other private credentials out of the public repository.

## Roadmap

- Improved PDF parsing across different test providers.
- More detailed subject and topic analytics.
- Advanced revision recommendations.
- Improved mobile responsiveness.
- Additional exam simulation and revision workflows.

## Disclaimer

MistakeLab is an independent preparation tool and is not affiliated with or endorsed by UPSC. Imported question papers and solutions remain subject to their respective owners' rights.

## Made With ❤️

**Made by Adarsh Tripathi**

Built to make UPSC preparation more structured, measurable, and focused on continuous improvement.
