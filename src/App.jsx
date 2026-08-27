import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { analyzeResume } from "./utils/analyzeResume";
import ResumeBuilder from "./components/ResumeBuilder";
import ResumeOptimizer from "./components/ResumeOptimizer";
import "./App.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const roadmapPlans = {
  react: [
    "Learn JSX, components, props, and state.",
    "Practice events, forms, and conditional rendering.",
    "Use hooks such as useState and useEffect.",
    "Build a responsive React project that consumes an API.",
    "Publish the project and add it to your portfolio.",
  ],
  "rest api": [
    "Learn HTTP methods, status codes, and JSON requests.",
    "Practice GET, POST, PUT, PATCH, and DELETE endpoints.",
    "Build routes with Express and validate request data.",
    "Create a CRUD API with authentication and error handling.",
    "Document the API and link the project in your portfolio.",
  ],
  git: [
    "Learn repositories, staging, commits, and .gitignore.",
    "Practice branches, merges, and resolving merge conflicts.",
    "Use GitHub to push work and open pull requests.",
    "Apply a clean commit workflow to a real project.",
    "Pin your strongest project repository to your profile.",
  ],
};

function getRoadmapSteps(skill) {
  const normalizedSkill = skill.toLowerCase();
  const matchingPlan = Object.entries(roadmapPlans).find(([planSkill]) =>
    normalizedSkill.includes(planSkill) || planSkill.includes(normalizedSkill)
  );

  return (
    matchingPlan?.[1] || [
      `Learn the core concepts of ${skill}.`,
      `Practice ${skill} through small exercises.`,
      `Build a project that demonstrates ${skill}.`,
      "Document your work and add it to your portfolio.",
    ]
  );
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function App() {
  const [page, setPage] = useState("home");

  const [resume, setResume] = useState(() => localStorage.getItem("cf_resume") || "");
  const [company, setCompany] = useState(() => localStorage.getItem("cf_company") || "");
  const [jobTitle, setJobTitle] = useState(() => localStorage.getItem("cf_jobTitle") || "");
  const [jobDescription, setJobDescription] = useState(() => localStorage.getItem("cf_jobDescription") || "");
  const [uploadedFileName, setUploadedFileName] = useState(() => localStorage.getItem("cf_fileName") || "");

  const [showResults, setShowResults] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(() => {
    try {
      const saved = localStorage.getItem("cf_analysisResult");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isDemo, setIsDemo] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");

  const fileInputRef = useRef(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem("cf_resume", resume);
    localStorage.setItem("cf_company", company);
    localStorage.setItem("cf_jobTitle", jobTitle);
    localStorage.setItem("cf_jobDescription", jobDescription);
    localStorage.setItem("cf_fileName", uploadedFileName);
    if (analysisResult) {
      localStorage.setItem("cf_analysisResult", JSON.stringify(analysisResult));
    }
  }, [resume, company, jobTitle, jobDescription, uploadedFileName, analysisResult]);

  const handlePdfUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setUploadStatus("❌ File size exceeds 5MB limit. Please upload a smaller PDF.");
      event.target.value = "";
      return;
    }

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setUploadStatus("❌ Please choose a valid PDF file (.pdf).");
      event.target.value = "";
      return;
    }

    setIsUploading(true);
    setUploadStatus("Reading your resume PDF...");

    try {
      const fileData = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjsLib.getDocument({ data: fileData }).promise;
      const pages = await Promise.all(
        Array.from({ length: pdf.numPages }, async (_, index) => {
          const page = await pdf.getPage(index + 1);
          const textContent = await page.getTextContent();
          return textContent.items.map((item) => item.str).join(" ");
        })
      );
      const extractedText = pages.join("\n\n").trim();

      if (!extractedText) {
        throw new Error("No selectable text found in this PDF.");
      }

      setResume(extractedText);
      setUploadedFileName(file.name);
      setUploadStatus(`✓ Imported ${file.name}. You can edit the text before analyzing.`);
    } catch (error) {
      console.error("Unable to read PDF resume:", error);
      setUploadStatus(
        error.message === "No selectable text found in this PDF."
          ? "This PDF has no selectable text. Please paste the resume text instead."
          : "We couldn't read that PDF. Please choose another file or paste the resume text."
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  const removeUploadedFile = () => {
    setResume("");
    setUploadedFileName("");
    setUploadStatus("File removed. You can upload another PDF or paste text.");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const executeAnalysis = (resumeText, companyName, titleText, jobDesc) => {
    setIsAnalyzing(true);
    setLoadingStep("Reading resume & job description...");

    setTimeout(() => {
      setLoadingStep("Extracting technical skills & keywords...");
    }, 400);

    setTimeout(() => {
      setLoadingStep("Calculating 5-tier weighted match score...");
    }, 800);

    setTimeout(() => {
      setLoadingStep("Building personalized roadmap & project suggestions...");
    }, 1200);

    setTimeout(() => {
      const result = analyzeResume(resumeText, jobDesc);
      setAnalysisResult(result);
      setIsAnalyzing(false);
      setShowResults(true);
    }, 1500);
  };

  const runDemoAnalysis = () => {
    const demoResumeText = `Alex Morgan
Full Stack Developer
Skills: Java, Spring Boot, SQL, HTML, CSS, Git, Data Structures.
Built backend services using Spring Boot and relational SQL databases.
Collaborated using Git and GitHub workflows.`;

    const demoCompany = "TechCorp";
    const demoTitle = "Junior Full Stack Developer";
    const demoJobDesc = `We are looking for a Junior Full Stack Developer to build modern web applications.
Requirements:
- Strong knowledge of JavaScript, React, Node.js, REST API, SQL, Git, HTML, CSS.
- Experience building full-stack web applications.
- Ability to work in Agile software engineering teams.`;

    setResume(demoResumeText);
    setCompany(demoCompany);
    setJobTitle(demoTitle);
    setJobDescription(demoJobDesc);
    setIsDemo(true);
    setPage("analyzer");

    executeAnalysis(demoResumeText, demoCompany, demoTitle, demoJobDesc);
  };

  // Safe Guard view when data is required
  const renderAnalysisGuard = () => (
    <div className="app">
      <nav className="navbar">
        <button className="logo" onClick={() => setPage("home")}>
          <span className="logo-box">CF</span>
          <span>CareerFit <strong>AI</strong></span>
        </button>
      </nav>
      <main className="guard-container">
        <div className="guard-card">
          <h2>No CareerFit Analysis Available Yet</h2>
          <p>Please enter your resume and target job details to run an analysis first.</p>
          <div className="guard-actions">
            <button className="primary-button" onClick={() => setPage("analyzer")}>
              Go to Analyzer →
            </button>
            <button className="secondary-button" onClick={runDemoAnalysis}>
              Try Demo Analysis
            </button>
          </div>
        </div>
      </main>
    </div>
  );

  // -------------------------
  // RESUME BUILDER PAGE
  // -------------------------
  if (page === "resume-builder") {
    return (
      <div className="app">
        <nav className="navbar no-print">
          <button className="logo" onClick={() => setPage("home")}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>
          <div className="nav-links">
            <button onClick={() => setPage("home")}>Home</button>
            <button onClick={() => setPage("analyzer")}>Analyzer</button>
            <button onClick={() => setPage("resume-optimizer")}>Optimizer</button>
          </div>
          <button className="nav-button" onClick={() => setPage("home")}>Back Home</button>
        </nav>
        <ResumeBuilder onBack={() => setPage("home")} />
      </div>
    );
  }

  // -------------------------
  // RESUME OPTIMIZER PAGE
  // -------------------------
  if (page === "resume-optimizer") {
    return (
      <div className="app">
        <nav className="navbar">
          <button className="logo" onClick={() => setPage("home")}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>
          <div className="nav-links">
            <button onClick={() => setPage("home")}>Home</button>
            <button onClick={() => setPage("analyzer")}>Analyzer</button>
            <button onClick={() => setPage("resume-builder")}>Resume Builder</button>
          </div>
          <button className="nav-button" onClick={() => setPage("home")}>Back Home</button>
        </nav>
        <main>
          <ResumeOptimizer
            resumeText={resume}
            jobDescription={jobDescription}
            analysisResult={analysisResult}
            onBack={() => setPage("analyzer")}
          />
        </main>
      </div>
    );
  }

  // -------------------------
  // PROJECTED SCORE PAGE
  // -------------------------
  if (page === "projected-score") {
    if (!analysisResult) return renderAnalysisGuard();

    const currentScore = analysisResult.score ?? 0;
    const missingCount = analysisResult.missingSkills?.length ?? 0;
    const projectedScore = Math.min(100, currentScore + missingCount * 10);
    const improvement = projectedScore - currentScore;

    return (
      <div className="app">
        <nav className="navbar">
          <button className="logo" onClick={() => { setPage("home"); setShowResults(false); }}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>
          <button className="nav-button" onClick={() => setPage("roadmap")}>
            Back to Roadmap
          </button>
        </nav>

        <main className="projected-score-page">
          <div className="projected-score-header">
            <p className="eyebrow">CAREERFIT PROJECTION</p>
            <h1>Your projected job match score</h1>
            <p>See how your CareerFit score could improve after completing your recommended roadmap.</p>
          </div>

          <section className="projected-score-card">
            <p className="card-label">PROJECTED JOB MATCH (ESTIMATE)</p>
            <div className="projected-score">
              {projectedScore}
              <span>/100</span>
            </div>
            <p className="projected-message">
              Completing the recommended skill development plan could strengthen your match for this role.
            </p>
            <div className="projected-progress">
              <div className="progress-bar">
                <div className="progress" style={{ width: `${projectedScore}%` }}></div>
              </div>
            </div>
          </section>

          <div className="score-comparison">
            <div className="comparison-card">
              <span className="result-number">01</span>
              <h2>Current Score</h2>
              <div className="comparison-score">{currentScore}<span>/100</span></div>
              <p>Your current CareerFit Job Match Score based on the resume provided.</p>
            </div>

            <div className="comparison-card improvement-card">
              <span className="result-number">02</span>
              <h2>Potential Improvement</h2>
              <div className="comparison-score">+{improvement}<span> points</span></div>
              <p>Potential improvement from strengthening identified skill gaps.</p>
            </div>

            <div className="comparison-card">
              <span className="result-number">03</span>
              <h2>Skills to Complete</h2>
              <div className="comparison-score">{missingCount}<span> skills</span></div>
              <p>Complete the roadmap skills to improve your readiness for this target role.</p>
            </div>
          </div>

          <section className="projection-note">
            <h2>How this projection works</h2>
            <p>
              This projection is an estimate based on identified skill gaps and does not guarantee ATS or recruiter results.
            </p>
          </section>

          <div className="projected-score-actions">
            <button className="secondary-button" onClick={() => setPage("roadmap")}>
              ← Back to Roadmap
            </button>
            <button className="primary-button" onClick={() => setPage("resume-improvements")}>
              Continue to Resume Improvements →
            </button>
          </div>
        </main>

        <footer>
          <div>
            <strong>CareerFit AI</strong>
            <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
          </div>
          <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
        </footer>
      </div>
    );
  }

  // -------------------------
  // ROADMAP PAGE
  // -------------------------
  if (page === "roadmap") {
    if (!analysisResult) return renderAnalysisGuard();

    return (
      <div className="app">
        <nav className="navbar">
          <button className="logo" onClick={() => { setPage("home"); setShowResults(false); }}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>
          <button className="nav-button" onClick={() => { setPage("analyzer"); setShowResults(true); }}>
            Back to Analysis
          </button>
        </nav>

        <main className="roadmap-page">
          <div className="roadmap-header">
            <p className="eyebrow">CAREERFIT ROADMAP</p>
            <h1>Your skill improvement roadmap</h1>
            <p>A practical plan based on the skills missing from your target job.</p>
          </div>

          <div className="roadmap-job">
            <span>Target Role</span>
            <strong>{jobTitle || "Target Job"}</strong>
            {company && <span>at {company}</span>}
          </div>

          <div className="roadmap-content">
            {analysisResult.missingSkillsWithPriority?.length > 0 ? (
              analysisResult.missingSkillsWithPriority.map((item, index) => {
                const skill = item.skill;
                const recommendation = analysisResult.recommendations?.find(
                  (rec) => rec.skill.toLowerCase() === skill.toLowerCase()
                );
                const steps = getRoadmapSteps(skill);

                return (
                  <div className="roadmap-card" key={skill}>
                    <div className="roadmap-number">{String(index + 1).padStart(2, "0")}</div>
                    <div className="roadmap-card-content">
                      <div className="roadmap-label-row">
                        <span className="roadmap-label">SKILL TO DEVELOP</span>
                        <span className={`priority-tag priority-${item.priority.toLowerCase()}`}>
                          {item.priority} PRIORITY
                        </span>
                      </div>
                      <h2>{skill}</h2>
                      <p>
                        {recommendation?.recommendation ||
                          `Develop your ${skill} skills and demonstrate them through a practical project.`}
                      </p>

                      <div className="roadmap-step">
                        <strong>Recommended approach</strong>
                        <ol className="roadmap-steps">
                          {steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="roadmap-empty">
                <h2>🎉 No major skill gaps found</h2>
                <p>Your resume already demonstrates the important skills for this target role.</p>
              </div>
            )}
          </div>

          <div className="roadmap-actions">
            <button className="secondary-button" onClick={() => { setPage("analyzer"); setShowResults(true); }}>
              ← Back to Analysis
            </button>
            <button className="primary-button" onClick={() => setPage("projected-score")}>
              Continue →
            </button>
          </div>
        </main>

        <footer>
          <div>
            <strong>CareerFit AI</strong>
            <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
          </div>
          <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
        </footer>
      </div>
    );
  }

  // -------------------------
  // FINAL CAREERFIT REPORT PAGE
  // -------------------------
  if (page === "final-report") {
    if (!analysisResult) return renderAnalysisGuard();

    const matchedSkills = analysisResult.matchedSkills || [];
    const missingSkillsWithPriority = analysisResult.missingSkillsWithPriority || [];
    const projectRecs = analysisResult.projectRecommendations || [];
    const score = analysisResult.score ?? 0;
    const breakdown = analysisResult.breakdown || {
      technicalScore: score,
      keywordScore: 70,
      experienceScore: 70,
      projectScore: 65,
      educationScore: 75,
    };

    const projectedScore = Math.min(100, score + missingSkillsWithPriority.length * 10);
    const readiness =
      score >= 80
        ? {
            label: "Application Ready",
            message: "Your resume demonstrates a strong foundation for this role. Tailor project descriptions before applying.",
          }
        : score >= 60
        ? {
            label: "Good Foundation",
            message: "You have relevant core strengths, but strengthening missing skills would improve your alignment.",
          }
        : {
            label: "Development Recommended",
            message: "Build practical project evidence for missing skills before prioritizing this application.",
          };

    return (
      <div className="app final-report-app">
        <nav className="navbar report-navigation no-print">
          <button className="logo" onClick={() => { setPage("home"); setShowResults(false); }}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>
          <button className="nav-button" onClick={() => setPage("resume-improvements")}>
            Back to Improvements
          </button>
        </nav>

        <main className="final-report-page printable-report">
          <header className="final-report-header">
            <p className="eyebrow">CAREERFIT OFFICIAL REPORT</p>
            <h1>CareerFit AI Final Readiness Report</h1>
            <p>A comprehensive summary of your job match analysis, skill gaps, and strategic action plan.</p>
          </header>

          <section className="report-overview">
            <div className="report-score-panel">
              <p className="card-label">OVERALL MATCH SCORE</p>
              <div className="report-score">{score}<span>/100</span></div>
              <div className="progress-bar"><div className="progress" style={{ width: `${score}%` }} /></div>
            </div>
            <div className="report-target-panel">
              <p className="card-label">TARGET OPPORTUNITY</p>
              <h2>{jobTitle || "Target Job"}</h2>
              <p>{company ? `at ${company}` : "Target Position"}</p>
              <div className="report-readiness">
                <span>Readiness Status:</span>
                <strong>{readiness.label}</strong>
              </div>
            </div>
          </section>

          {/* 5-TIER SCORE BREAKDOWN */}
          <section className="report-section">
            <div className="section-heading">
              <p className="eyebrow">SCORE METHODOLOGY BREAKDOWN</p>
              <h2>Transparent 5-Tier Weighted Scoring</h2>
            </div>
            <div className="breakdown-grid-5">
              <div className="breakdown-item">
                <span>Technical Skills (30%)</span>
                <strong>{breakdown.technicalScore}%</strong>
                <div className="mini-progress"><div style={{ width: `${breakdown.technicalScore}%` }} /></div>
              </div>
              <div className="breakdown-item">
                <span>Keywords (25%)</span>
                <strong>{breakdown.keywordScore}%</strong>
                <div className="mini-progress"><div style={{ width: `${breakdown.keywordScore}%` }} /></div>
              </div>
              <div className="breakdown-item">
                <span>Experience (20%)</span>
                <strong>{breakdown.experienceScore}%</strong>
                <div className="mini-progress"><div style={{ width: `${breakdown.experienceScore}%` }} /></div>
              </div>
              <div className="breakdown-item">
                <span>Projects (15%)</span>
                <strong>{breakdown.projectScore}%</strong>
                <div className="mini-progress"><div style={{ width: `${breakdown.projectScore}%` }} /></div>
              </div>
              <div className="breakdown-item">
                <span>Education/Other (10%)</span>
                <strong>{breakdown.educationScore}%</strong>
                <div className="mini-progress"><div style={{ width: `${breakdown.educationScore}%` }} /></div>
              </div>
            </div>
          </section>

          <section className="report-section report-readiness-section">
            <div>
              <p className="eyebrow">FINAL READINESS ASSESSMENT</p>
              <h2>{readiness.label}</h2>
            </div>
            <p>{readiness.message}</p>
          </section>

          <div className="report-grid">
            <section className="report-card">
              <span className="result-number">01</span>
              <h2>Matched Skills</h2>
              <p>Skills detected in both your resume and the target job description.</p>
              <div className="skill-tags">
                {matchedSkills.length > 0 ? (
                  matchedSkills.map((skill) => (
                    <span className="skill-tag matched" key={skill}>{skill}</span>
                  ))
                ) : (
                  <p className="report-empty">No matching skills detected.</p>
                )}
              </div>
            </section>

            <section className="report-card">
              <span className="result-number">02</span>
              <h2>Prioritized Skill Gaps</h2>
              <p>Prioritize these areas in your learning plan, projects, or resume evidence.</p>
              <div className="skill-tags-priority">
                {missingSkillsWithPriority.length > 0 ? (
                  missingSkillsWithPriority.map((item) => (
                    <div className="skill-priority-item" key={item.skill}>
                      <span className="skill-tag missing">{item.skill}</span>
                      <span className={`priority-tag priority-${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="report-empty">🎉 No major skill gaps detected.</p>
                )}
              </div>
            </section>
          </div>

          {/* PROJECT RECOMMENDATIONS */}
          {projectRecs.length > 0 && (
            <section className="report-section">
              <div className="section-heading">
                <p className="eyebrow">PROJECT RECOMMENDATIONS</p>
                <h2>Recommended Portfolio Projects</h2>
                <p>Build these specific projects to demonstrate missing technical skills.</p>
              </div>
              <div className="project-recs-grid">
                {projectRecs.slice(0, 3).map((p, idx) => (
                  <div className="project-rec-card" key={idx}>
                    <h3>{p.title}</h3>
                    <p className="project-tech"><strong>Tech:</strong> {p.technologies?.join(", ")}</p>
                    <p><strong>Demonstrates:</strong> {p.demonstrates}</p>
                    <div className="project-meta">
                      <span>Difficulty: {p.difficulty}</span>
                      <span>Portfolio Value: {p.portfolioValue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="report-projection">
            <div>
              <p className="card-label">PROJECTED SCORE (ESTIMATE)</p>
              <strong>{projectedScore}<span>/100</span></strong>
            </div>
            <p>
              Completing recommended skill improvements could increase your match by {projectedScore - score} points. This is an estimate based on skill coverage.
            </p>
          </section>

          <div className="report-actions no-print">
            <button className="secondary-button" onClick={() => setPage("resume-improvements")}>
              ← Back to Resume Improvements
            </button>
            <button className="primary-button" onClick={() => window.print()}>
              🖨️ Print Report / Save PDF
            </button>
          </div>
        </main>

        <footer className="no-print">
          <div>
            <strong>CareerFit AI</strong>
            <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
          </div>
          <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
        </footer>
      </div>
    );
  }

  // -------------------------
  // RESUME IMPROVEMENTS PAGE
  // -------------------------
  if (page === "resume-improvements") {
    if (!analysisResult) return renderAnalysisGuard();

    const matchedSkills = analysisResult.matchedSkills || [];
    const missingSkillsWithPriority = analysisResult.missingSkillsWithPriority || [];
    const score = analysisResult.score ?? 0;

    const improvementTips = [
      {
        title: "Strengthen your professional summary",
        description:
          "Add a short summary that clearly mentions your target role, strongest technical skills and the type of problems you can solve.",
      },
      {
        title: "Add measurable achievements",
        description:
          "Whenever possible, describe your work using numbers such as performance improvements, users supported, projects completed or time saved.",
      },
      {
        title: "Match the job description keywords",
        description:
          "Use relevant technical skills from the target job description naturally in your skills, projects and experience sections.",
      },
      {
        title: "Show skills through projects",
        description:
          "Do not only list a technology. Add projects that demonstrate how you actually used the technology.",
      },
      {
        title: "Improve resume readability",
        description:
          "Keep your resume concise, use consistent headings and bullet points, and avoid unnecessary paragraphs.",
      },
    ];

    return (
      <div className="app">
        <nav className="navbar">
          <button className="logo" onClick={() => { setPage("home"); setShowResults(false); }}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>
          <button className="nav-button" onClick={() => setPage("projected-score")}>
            Back to Score
          </button>
        </nav>

        <main className="resume-improvements-page">
          <div className="resume-improvements-header">
            <p className="eyebrow">CAREERFIT RESUME REVIEW</p>
            <h1>Improve your resume for this job</h1>
            <p>Practical recommendations based on your current CareerFit analysis and identified skill gaps.</p>
          </div>

          <section className="resume-score-card">
            <div>
              <p className="card-label">CURRENT RESUME MATCH</p>
              <div className="resume-score">{score}<span>/100</span></div>
            </div>
            <div className="resume-score-text">
              <h2>Your resume has a foundation.</h2>
              <p>Focus on demonstrating missing skills and improving how your experience is presented.</p>
            </div>
          </section>

          <div className="resume-skill-grid">
            <section className="resume-improvement-card">
              <span className="result-number">01</span>
              <h2>Skills Already Demonstrated</h2>
              <p>These skills were detected in your resume and appear relevant to the target role.</p>
              <div className="skill-tags">
                {matchedSkills.length > 0 ? (
                  matchedSkills.map((skill) => (
                    <span className="skill-tag matched" key={skill}>{skill}</span>
                  ))
                ) : (
                  <p>No matching skills detected.</p>
                )}
              </div>
            </section>

            <section className="resume-improvement-card">
              <span className="result-number">02</span>
              <h2>Prioritized Skill Gaps</h2>
              <p>These skills are important for the target role but were not clearly demonstrated.</p>
              <div className="skill-tags-priority">
                {missingSkillsWithPriority.length > 0 ? (
                  missingSkillsWithPriority.map((item) => (
                    <div className="skill-priority-item" key={item.skill}>
                      <span className="skill-tag missing">{item.skill}</span>
                      <span className={`priority-tag priority-${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>
                    </div>
                  ))
                ) : (
                  <p>🎉 No major skill gaps detected.</p>
                )}
              </div>
            </section>
          </div>

          <section className="resume-recommendations">
            <div className="section-heading">
              <p className="eyebrow">RECOMMENDED IMPROVEMENTS</p>
              <h2>Make your resume stronger</h2>
              <p>Follow these recommendations before applying for the target position.</p>
            </div>

            <div className="recommendation-list">
              {improvementTips.map((tip, index) => (
                <div className="resume-recommendation" key={tip.title}>
                  <div className="recommendation-number">{String(index + 1).padStart(2, "0")}</div>
                  <div>
                    <h3>{tip.title}</h3>
                    <p>{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="resume-improvement-actions">
            <button className="secondary-button" onClick={() => setPage("resume-optimizer")}>
              ✨ Try Resume Wording Optimizer
            </button>
            <button className="primary-button" onClick={() => setPage("final-report")}>
              View Final CareerFit Report →
            </button>
          </div>
        </main>

        <footer>
          <div>
            <strong>CareerFit AI</strong>
            <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
          </div>
          <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
        </footer>
      </div>
    );
  }

  // -------------------------
  // ANALYZER PAGE
  // -------------------------
  if (page === "analyzer") {
    if (showResults && analysisResult) {
      return (
        <div className="app">
          <nav className="navbar">
            <button className="logo" onClick={() => { setShowResults(false); setPage("home"); }}>
              <span className="logo-box">CF</span>
              <span>CareerFit <strong>AI</strong></span>
            </button>
            <button className="nav-button" onClick={() => setShowResults(false)}>
              Back to Analyzer
            </button>
          </nav>

          <main className="results-page">
            <div className="results-header">
              {isDemo && <span className="demo-badge">DEMO ANALYSIS</span>}
              <p className="eyebrow">CAREERFIT ANALYSIS</p>
              <h1>Your job match analysis</h1>
              <p>
                Here's your CareerFit analysis for <strong>{jobTitle}</strong> at <strong>{company}</strong>.
              </p>
            </div>

            <div className="result-score-card">
              <div>
                <p className="card-label">CAREERFIT JOB MATCH</p>
                <div className="result-score">
                  {analysisResult.score}
                  <span>/100</span>
                </div>
                <p className="score-message">
                  {analysisResult.score >= 75
                    ? "Strong match! Your background aligns well."
                    : "Good foundation, but there are skills you can strengthen for this role."}
                </p>
              </div>

              <div className="result-progress">
                <div className="progress-bar">
                  <div className="progress" style={{ width: `${analysisResult.score}%` }}></div>
                </div>
              </div>
            </div>

            {/* 5-TIER WEIGHTED SCORE BREAKDOWN */}
            {analysisResult.breakdown && (
              <div className="breakdown-container">
                <h3>5-Tier Score Methodology Breakdown</h3>
                <div className="breakdown-grid-5">
                  <div className="breakdown-item">
                    <span>Technical Skills (30%)</span>
                    <strong>{analysisResult.breakdown.technicalScore}%</strong>
                    <div className="mini-progress"><div style={{ width: `${analysisResult.breakdown.technicalScore}%` }} /></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Keywords (25%)</span>
                    <strong>{analysisResult.breakdown.keywordScore}%</strong>
                    <div className="mini-progress"><div style={{ width: `${analysisResult.breakdown.keywordScore}%` }} /></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Experience (20%)</span>
                    <strong>{analysisResult.breakdown.experienceScore}%</strong>
                    <div className="mini-progress"><div style={{ width: `${analysisResult.breakdown.experienceScore}%` }} /></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Projects (15%)</span>
                    <strong>{analysisResult.breakdown.projectScore}%</strong>
                    <div className="mini-progress"><div style={{ width: `${analysisResult.breakdown.projectScore}%` }} /></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Education/Other (10%)</span>
                    <strong>{analysisResult.breakdown.educationScore}%</strong>
                    <div className="mini-progress"><div style={{ width: `${analysisResult.breakdown.educationScore}%` }} /></div>
                  </div>
                </div>
              </div>
            )}

            <div className="result-grid">
              <div className="result-card">
                <span className="result-number">01</span>
                <h2>Matched Skills</h2>
                <p>Skills detected in your resume relevant to this job.</p>
                <div className="result-tags">
                  {analysisResult.matchedSkills.length > 0 ? (
                    analysisResult.matchedSkills.map((skill) => (
                      <span className="matched" key={skill}>{skill}</span>
                    ))
                  ) : (
                    <span className="no-result">No matching skills found</span>
                  )}
                </div>
              </div>

              <div className="result-card">
                <span className="result-number">02</span>
                <h2>Prioritized Skill Gaps</h2>
                <p>Skills required by the job but missing from your resume.</p>
                <div className="skill-tags-priority">
                  {analysisResult.missingSkillsWithPriority?.length > 0 ? (
                    analysisResult.missingSkillsWithPriority.map((item) => (
                      <div className="skill-priority-item" key={item.skill}>
                        <span className="skill-tag missing">{item.skill}</span>
                        <span className={`priority-tag priority-${item.priority.toLowerCase()}`}>
                          {item.priority}
                        </span>
                      </div>
                    ))
                  ) : (
                    <span className="no-result">No major skill gaps found</span>
                  )}
                </div>
              </div>

              <div className="result-card">
                <span className="result-number">03</span>
                <h2>Recommended Focus</h2>
                <p>Strengthen your missing technical skills and demonstrate them through projects.</p>
                {analysisResult.recommendations?.length > 0 && (
                  <div className="recommendation-list">
                    {analysisResult.recommendations.map((item, index) => (
                      <div className="recommendation-item" key={index}>
                        <strong>{item.skill}</strong>
                        <p>{item.recommendation}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="results-actions">
              <button className="secondary-button" onClick={() => setShowResults(false)}>
                ← Edit Analysis
              </button>
              <button className="primary-button" onClick={() => setPage("roadmap")}>
                View Skill Roadmap →
              </button>
            </div>
          </main>

          <footer>
            <div>
              <strong>CareerFit AI</strong>
              <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
            </div>
            <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
          </footer>
        </div>
      );
    }

    return (
      <div className="app">
        <nav className="navbar">
          <button className="logo" onClick={() => setPage("home")}>
            <span className="logo-box">CF</span>
            <span>CareerFit <strong>AI</strong></span>
          </button>

          <div className="nav-links">
            <button onClick={() => setPage("home")}>Home</button>
            <button onClick={() => setPage("resume-builder")}>Resume Builder</button>
            <button onClick={() => setPage("resume-optimizer")}>Optimizer</button>
          </div>

          <button className="nav-button" onClick={() => setPage("home")}>Back Home</button>
        </nav>

        {/* LOADING OVERLAY */}
        {isAnalyzing && (
          <div className="analysis-loader-overlay">
            <div className="analysis-loader-box">
              <div className="spinner"></div>
              <h2>Analyzing Your CareerFit...</h2>
              <p className="loader-step">{loadingStep}</p>
            </div>
          </div>
        )}

        <main className="analyzer-page">
          <div className="analyzer-header">
            <p className="eyebrow">CAREERFIT ANALYZER</p>
            <h1>Compare your resume with a target job.</h1>
            <p>Add your resume and the job description to discover matching skills, missing skills, and score.</p>
          </div>

          <div className="analyzer-grid">
            <section className="input-card">
              <div className="input-title">
                <span>01</span>
                <div>
                  <h2>Your Resume</h2>
                  <p>Paste your current resume below or upload a PDF.</p>
                </div>
              </div>
              <textarea
                className="resume-input"
                placeholder="Paste your complete resume here..."
                rows="18"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
              />

              <div className="upload-area">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfUpload}
                  hidden
                />
                
                {uploadedFileName ? (
                  <div className="file-chip">
                    <span>📄 {uploadedFileName}</span>
                    <button type="button" onClick={removeUploadedFile}>❌ Remove File</button>
                  </div>
                ) : (
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                  >
                    {isUploading ? "Reading PDF..." : "📄 Upload PDF (Max 5MB)"}
                  </button>
                )}

                <span aria-live="polite">
                  {uploadStatus || "Upload a PDF to fill in your resume automatically."}
                </span>
              </div>
            </section>

            <section className="input-card">
              <div className="input-title">
                <span>02</span>
                <div>
                  <h2>Target Job</h2>
                  <p>Add the job details you want to target.</p>
                </div>
              </div>

              <input
                className="form-input"
                type="text"
                placeholder="Company name (e.g. TechCorp)"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <input
                className="form-input"
                type="text"
                placeholder="Job title (e.g. Frontend Engineer)"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
              <textarea
                className="job-input"
                placeholder="Paste the complete job description here..."
                rows="13"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </section>
          </div>

          <div className="analyze-action">
            <button
              className="primary-button"
              disabled={isAnalyzing}
              onClick={() => {
                if (
                  !resume.trim() ||
                  !company.trim() ||
                  !jobTitle.trim() ||
                  !jobDescription.trim()
                ) {
                  alert("Please fill in all fields (Resume, Company, Job Title, Job Description) before analyzing.");
                  return;
                }

                setIsDemo(false);
                executeAnalysis(resume, company, jobTitle, jobDescription);
              }}
            >
              {isAnalyzing ? "Analyzing..." : "🔍 Analyze Resume"}
            </button>
          </div>
        </main>

        <footer>
          <div>
            <strong>CareerFit AI</strong>
            <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
          </div>
          <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
        </footer>
      </div>
    );
  }

  // -------------------------
  // HOME PAGE
  // -------------------------
  return (
    <div className="app">
      <nav className="navbar">
        <button className="logo" onClick={() => setPage("home")}>
          <span className="logo-box">CF</span>
          <span>CareerFit <strong>AI</strong></span>
        </button>

        <div className="nav-links">
          <a href="#how-it-works">How It Works</a>
          <a href="#features">Features</a>
          <button onClick={() => setPage("resume-builder")}>Resume Builder</button>
          <button onClick={() => setPage("resume-optimizer")}>Optimizer</button>
        </div>

        <button className="nav-button" onClick={() => setPage("analyzer")}>
          Analyze Resume
        </button>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">AI-POWERED CAREER READINESS</p>
            <h1>
              Know exactly what your <span>target job needs.</span>
            </h1>
            <p className="hero-description">
              Compare your resume with a specific job description, discover your skill gaps, find projects to close them, and build a targeted resume.
            </p>

            <div className="hero-buttons">
              <button className="primary-button" onClick={() => setPage("analyzer")}>
                Analyze My Resume →
              </button>
              <button className="secondary-button" onClick={runDemoAnalysis}>
                Try Demo
              </button>
            </div>

            <div className="trust-items">
              <span>✓ Transparent scoring</span>
              <span>✓ Skill gap analysis</span>
              <span>✓ Resume optimization</span>
            </div>
          </div>

          <div className="score-card">
            <p className="card-label">CAREERFIT JOB MATCH (DEMO SAMPLE SCORE)</p>
            <div className="score">67<span>/100</span></div>
            <div className="progress-bar"><div className="progress" style={{ width: "67%" }}></div></div>
            <div className="score-details">
              <div><span>Technical Skills</span><strong>72%</strong></div>
              <div><span>Keywords</span><strong>65%</strong></div>
              <div><span>Projects</span><strong>55%</strong></div>
              <div><span>Experience</span><strong>70%</strong></div>
            </div>
            <div className="skills">
              <span className="missing">React</span>
              <span className="missing">REST API</span>
              <span className="matched">Java</span>
              <span className="matched">SQL</span>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>From resume to a practical <br />improvement plan.</h2>
          <div className="steps">
            <div className="step">
              <span>01</span>
              <h3>Add your resume</h3>
              <p>Paste your resume or upload a PDF to add it automatically.</p>
            </div>
            <div className="step">
              <span>02</span>
              <h3>Choose a job</h3>
              <p>Add the exact job description you want to target.</p>
            </div>
            <div className="step">
              <span>03</span>
              <h3>Analyze the gap</h3>
              <p>Discover matching skills, missing skills and your CareerFit score.</p>
            </div>
            <div className="step">
              <span>04</span>
              <h3>Improve & build</h3>
              <p>Follow your roadmap and create a targeted resume.</p>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="feature">
            <span>01</span>
            <h3>Job Match Analysis</h3>
            <p>Compare your resume against the skills and requirements of a target job.</p>
          </div>
          <div className="feature">
            <span>02</span>
            <h3>Skill Gap Detection</h3>
            <p>Clearly see the skills you already have and the skills you need to develop.</p>
          </div>
          <div className="feature">
            <span>03</span>
            <h3>Project Recommendations</h3>
            <p>Find projects that can help you genuinely demonstrate missing skills.</p>
          </div>
          <div className="feature">
            <span>04</span>
            <h3>Resume Optimization</h3>
            <p>Improve resume wording without inventing experience or achievements.</p>
          </div>
          <div className="feature">
            <span>05</span>
            <h3>Learning Roadmap</h3>
            <p>Turn your skill gaps into a practical learning plan.</p>
          </div>
          <div className="feature" onClick={() => setPage("resume-builder")} style={{ cursor: "pointer" }}>
            <span>06</span>
            <h3>Resume Builder</h3>
            <p>Build a professional resume using multiple clean templates.</p>
          </div>
        </section>
      </main>

      <footer>
        <div>
          <strong>CareerFit AI</strong>
          <p>Know your job readiness. Close your skill gap. Build a better resume.</p>
        </div>
        <p>CareerFit scores are estimates and are not guaranteed ATS or recruiter scores.</p>
      </footer>
    </div>
  );
}

export default App;
