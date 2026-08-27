import { processResumeAnalysis, optimizeResumeContent } from "../services/analysisService.js";

export function handleHealthCheck(req, res) {
  res.json({
    success: true,
    status: "ok",
    service: "CareerFit AI Analysis API",
    timestamp: new Date().toISOString(),
  });
}

export function handleAnalyze(req, res) {
  try {
    const { resume, jobDescription, company, jobTitle } = req.body || {};

    if (!resume || !jobDescription) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: resume and jobDescription are required.",
      });
    }

    const data = processResumeAnalysis(resume, jobDescription, company, jobTitle);

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to analyze resume.",
    });
  }
}

export function handleOptimize(req, res) {
  try {
    const { resume, jobDescription } = req.body || {};

    const data = optimizeResumeContent(resume, jobDescription);

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to generate optimization suggestions.",
    });
  }
}

export function handleGenerateReport(req, res) {
  try {
    const { resume, jobDescription, company, jobTitle } = req.body || {};

    const analysis = processResumeAnalysis(resume || "", jobDescription || "", company, jobTitle);

    return res.json({
      success: true,
      data: {
        reportId: `RPT-${Date.now()}`,
        generatedAt: new Date().toISOString(),
        analysis,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to generate report.",
    });
  }
}
