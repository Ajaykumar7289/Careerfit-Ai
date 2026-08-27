import { analyzeResume } from "../../src/utils/analyzeResume.js";

export function processResumeAnalysis(resumeText, jobDescription, company = "", jobTitle = "") {
  if (!resumeText || typeof resumeText !== "string") {
    throw new Error("Resume text is required.");
  }
  if (!jobDescription || typeof jobDescription !== "string") {
    throw new Error("Job description is required.");
  }

  const analysis = analyzeResume(resumeText, jobDescription);

  return {
    company,
    jobTitle,
    analyzedAt: new Date().toISOString(),
    ...analysis,
  };
}

export function optimizeResumeContent(resumeText, jobDescription) {
  if (!resumeText) return { suggestions: [] };

  const analysis = analyzeResume(resumeText, jobDescription);
  const suggestions = [];

  if (analysis.missingSkills.length > 0) {
    suggestions.push({
      category: "Skill Coverage",
      original: "Skills listed in resume",
      recommendation: `Incorporate evidence for identified missing skills (${analysis.missingSkills.join(", ")}) into your experience or project sections.`,
    });
  }

  suggestions.push({
    category: "Action Verbs",
    original: "Worked on / Responsible for",
    recommendation: "Replace passive terms with impact-driven action verbs (e.g. Architected, Spearheaded, Optimized, Implemented).",
  });

  suggestions.push({
    category: "Measurable Impact",
    original: "Improved web application performance",
    recommendation: "Add quantifiable metrics where applicable (e.g., 'Reduced page load time by 35% using React lazy loading and memoization').",
  });

  return {
    missingSkills: analysis.missingSkills,
    matchedSkills: analysis.matchedSkills,
    suggestions,
  };
}
