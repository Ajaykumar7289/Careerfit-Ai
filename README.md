# CareerFit AI 🎯

> **Know your job readiness. Close your skill gap. Build a better resume.**

CareerFit AI is a comprehensive full-stack career readiness platform designed to evaluate candidate resumes against specific target job descriptions, calculate a transparent Job Match Score, detect skill gaps, generate actionable learning roadmaps, recommend portfolio projects, optimize resume wording, and produce print-friendly reports.

---

## 🌟 Key Features

1. **Resume Import & PDF Extraction**:
   - Accepts manual text entry or PDF resume uploads.
   - Client-side PDF text extraction using `pdfjs-dist` with fallback notices for scanned/image-only PDFs.

2. **Transparent Weighted Job Match Engine**:
   - **Technical Skill Match (50%)**: Ratio of demonstrated vs required job skills.
   - **Keyword & Requirement Match (20%)**: Term frequency for key industry terms and software requirements.
   - **Project Evidence (15%)**: Detection of project indicators and repository references in resume text.
   - **Experience Evidence (15%)**: Detection of career role indicators and professional background.

3. **Skill Gap Detection & Actionable Recommendations**:
   - Identifies matched skills and missing skill gaps cleanly.
   - Provides specific recommended focus areas and custom learning steps for each missing skill.

4. **Dynamic Project Recommendations**:
   - Maps detected missing skills to real portfolio project ideas complete with target tech stack, learning outcomes, difficulty level, and portfolio value.

5. **Projected Match Score**:
   - Calculates estimated score improvements upon completion of recommended roadmaps with clear disclaimers that scores are estimates.

6. **Interactive Resume Wording Optimizer**:
   - Side-by-side comparison of original bullet points vs improved, action-verb-driven phrasing without fabricating experience or unearned credentials.

7. **Multi-Template Resume Builder**:
   - Interactive form to edit Personal Information, Summary, Work Experience, Projects, Education, and Skills.
   - Live side-by-side preview with **Classic**, **Modern**, and **Minimal** templates.
   - Full support for PDF export/print (`window.print()`).

8. **Final CareerFit Readiness Report**:
   - Comprehensive assessment report detailing job target info, overall score, weighted breakdown, skill analysis, project recommendations, and print-ready PDF support (`@media print` styling).

9. **Express Backend API**:
   - Clean Node.js / Express architecture exposing `/api/health`, `/api/analyze`, `/api/resume/optimize`, and `/api/report/generate`.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, JavaScript (ES Modules), Vite 8, Vanilla CSS3 (Custom Tokens & Flexbox/Grid)
- **PDF Extraction**: `pdfjs-dist`
- **Backend**: Node.js, Express 5, CORS
- **Styling & Printing**: Custom CSS with responsive breakpoints and `@media print` print styles.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
git clone <repository-url>
cd careerfit-ai
npm install
```

### Running the Application

#### 1. Start the Frontend (Vite)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

#### 2. Start the Backend API (Express)

```bash
npm run server
```

The server will start on [http://localhost:5000](http://localhost:5000).

---

## 📂 Project Structure

```
careerfit-ai/
├── public/
├── server/
│   ├── controllers/
│   │   └── analysisController.js
│   ├── routes/
│   │   └── api.js
│   ├── services/
│   │   └── analysisService.js
│   └── server.js
├── src/
│   ├── components/
│   │   ├── ResumeBuilder.jsx
│   │   └── ResumeOptimizer.jsx
│   ├── utils/
│   │   └── analyzeResume.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

## 🔒 Privacy & Scoring Disclaimer

- **Privacy**: CareerFit AI processes resume and job text in-memory. Sensitive personal data is not persistently logged.
- **Scoring**: CareerFit Job Match Scores are rule-based estimates designed for educational self-assessment and strategic guidance. They do not guarantee recruiter screening or ATS algorithm outcomes.
