import { useState } from "react";

export default function ResumeOptimizer({ resumeText = "", jobDescription = "", onBack, analysisResult }) {
  const missingSkills = analysisResult?.missingSkills || [];
  const matchedSkills = analysisResult?.matchedSkills || [];

  const [customBullet, setCustomBullet] = useState("");
  const [optimizedCustom, setOptimizedCustom] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Generate realistic recommendations based strictly on input resume text
  const generateOptimizations = () => {
    const lines = resumeText
      ? resumeText
          .split("\n")
          .map((l) => l.trim())
          .filter((l) => l.length > 10 && !l.includes("@") && !l.toLowerCase().startsWith("education"))
      : [];

    const suggestions = [];

    // Rule 1: Action Verb Optimization
    if (lines.length > 0) {
      const sampleLine =
        lines.find(
          (l) =>
            l.toLowerCase().startsWith("worked") ||
            l.toLowerCase().startsWith("helped") ||
            l.toLowerCase().startsWith("responsible")
        ) || lines[0];

      let improved = sampleLine
        .replace(/^(worked on|helped with|responsible for)\s+/i, "Engineered and maintained ")
        .replace(/^(developed)\s+/i, "Architected and deployed ");

      if (matchedSkills.length > 0 && !improved.toLowerCase().includes(matchedSkills[0])) {
        improved += ` using ${matchedSkills.slice(0, 2).join(" and ")}.`;
      }

      suggestions.push({
        id: 1,
        title: "Strengthen Action Verbs & Tech Proof",
        original: sampleLine,
        suggested: improved,
        reasoning: "Replaces weak phrasing with proactive engineering verbs and highlights demonstrated technologies.",
      });
    } else {
      suggestions.push({
        id: 1,
        title: "Strengthen Action Verbs",
        original: "Worked on frontend features and bug fixes.",
        suggested: "Developed and optimized responsive web interfaces using modern JavaScript and React.",
        reasoning: "Uses action-oriented verbs without fabricating non-existent experience.",
      });
    }

    // Rule 2: Skill Alignment Optimization
    if (missingSkills.length > 0) {
      suggestions.push({
        id: 2,
        title: "Skill Gap Integration Strategy",
        original: `Missing skills detected: ${missingSkills.join(", ")}`,
        suggested: `Include evidence of ${missingSkills[0]} in your projects or summary once you complete practical implementation.`,
        reasoning: "Ensures target job keywords are integrated naturally without inventing unearned experience.",
      });
    }

    // Rule 3: Quantifiable Outcomes
    suggestions.push({
      id: 3,
      title: "Add Quantifiable Achievement Metrics",
      original: "Improved site speed and query performance.",
      suggested: "Optimized database queries and component rendering, reducing load time and improving responsiveness.",
      reasoning: "Focuses on technical clarity and measurable results rather than generic task lists.",
    });

    return suggestions;
  };

  const handleOptimizeCustomBullet = () => {
    if (!customBullet.trim()) return;

    let text = customBullet.trim();

    // Replace weak action verbs
    let improved = text
      .replace(/^(worked on|helped with|responsible for|handled|did|made)\s+/i, "Engineered and optimized ")
      .replace(/^(built|created|developed)\s+/i, "Architected, developed, and deployed ")
      .replace(/^(wrote|coded)\s+/i, "Implemented clean, maintainable ");

    // If missing verb at start, add proactive verb
    if (!/^[A-Z][a-z]+ed\b/.test(improved)) {
      improved = `Engineered and implemented ${improved.charAt(0).toLowerCase() + improved.slice(1)}`;
    }

    setOptimizedCustom({
      original: text,
      suggested: improved,
      reasoning: "Transformed phrasing to use active engineering verbs and professional structural clarity.",
    });
  };

  const optimizations = generateOptimizations();

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="resume-optimizer-page">
      <header className="optimizer-header">
        <p className="eyebrow">CAREERFIT RESUME OPTIMIZER</p>
        <h1>Smart Resume Wording Optimizer</h1>
        <p>
          Optimize your bullet points with impact-driven phrasing derived strictly from your provided resume details.
        </p>
      </header>

      <div className="optimizer-notice">
        <strong>🛡️ Privacy & Authenticity Guarantee</strong>
        <p>
          CareerFit AI strictly optimizes existing text. We never fabricate companies, fake certifications, or unearned achievements.
        </p>
      </div>

      {/* INTERACTIVE CUSTOM BULLET OPTIMIZER */}
      <section className="custom-optimizer-section">
        <h2>Optimize Custom Bullet Point</h2>
        <p>Paste any bullet point from your resume below to optimize it instantly:</p>
        <div className="custom-input-group">
          <textarea
            rows="3"
            placeholder="e.g. Worked on a web application using React and Node.js..."
            value={customBullet}
            onChange={(e) => setCustomBullet(e.target.value)}
          />
          <button className="primary-button" onClick={handleOptimizeCustomBullet}>
            ✨ Optimize Bullet
          </button>
        </div>

        {optimizedCustom && (
          <div className="optimizer-card custom-result-card">
            <div className="card-header">
              <span className="card-num">CUSTOM</span>
              <h3>Optimized Bullet Point</h3>
            </div>
            <div className="comparison-box">
              <div className="original-side">
                <span className="box-label weak">Original</span>
                <p>"{optimizedCustom.original}"</p>
              </div>
              <div className="suggested-side">
                <span className="box-label strong">Suggested Improvement</span>
                <p>"{optimizedCustom.suggested}"</p>
                <button
                  className="copy-btn"
                  onClick={() => handleCopy(optimizedCustom.suggested, "custom")}
                >
                  {copiedIndex === "custom" ? "✓ Copied!" : "📋 Copy Improvement"}
                </button>
              </div>
            </div>
            <p className="reasoning-text">
              <strong>Why this works:</strong> {optimizedCustom.reasoning}
            </p>
          </div>
        )}
      </section>

      <div className="optimizer-grid">
        {optimizations.map((item, idx) => (
          <div className="optimizer-card" key={item.id}>
            <div className="card-header">
              <span className="card-num">0{idx + 1}</span>
              <h3>{item.title}</h3>
            </div>

            <div className="comparison-box">
              <div className="original-side">
                <span className="box-label weak">Original Wording</span>
                <p>"{item.original}"</p>
              </div>

              <div className="suggested-side">
                <span className="box-label strong">Suggested Improvement</span>
                <p>"{item.suggested}"</p>
                <button
                  className="copy-btn"
                  onClick={() => handleCopy(item.suggested, idx)}
                >
                  {copiedIndex === idx ? "✓ Copied!" : "📋 Copy Improvement"}
                </button>
              </div>
            </div>

            <p className="reasoning-text">
              <strong>Why this works:</strong> {item.reasoning}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
