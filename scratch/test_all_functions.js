import { analyzeResume } from "../src/utils/analyzeResume.js";

async function runTests() {
  console.log("==========================================");
  console.log("CAREERFIT AI - COMPREHENSIVE FUNCTION TEST");
  console.log("==========================================\n");

  let passed = 0;
  let total = 0;

  function assert(condition, testName) {
    total++;
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${testName}`);
    }
  }

  // TEST 1: Basic Skill Extraction & Alias Matching
  const resume1 = "Experienced software engineer with Node.js, JS, React, SQL, Git.";
  const job1 = "Looking for Node.js, JavaScript, React, PostgreSQL, Docker.";
  const res1 = analyzeResume(resume1, job1);

  assert(res1.matchedSkills.includes("node.js"), "Node.js matched correctly");
  assert(res1.matchedSkills.includes("javascript"), "JS alias resolved to javascript");
  assert(res1.matchedSkills.includes("react"), "React matched correctly");
  assert(res1.missingSkills.includes("postgresql"), "PostgreSQL detected as missing");
  assert(res1.missingSkills.includes("docker"), "Docker detected as missing");

  // TEST 2: Special Characters Handling (C++, C#, REST API)
  const resume2 = "Strong background in C++, C#, REST APIs, and Docker.";
  const job2 = "Required: C++, C#, REST API, AWS, Kubernetes.";
  const res2 = analyzeResume(resume2, job2);

  assert(res2.matchedSkills.includes("c++"), "C++ matched without regex corruption");
  assert(res2.matchedSkills.includes("c#"), "C# matched without regex corruption");
  assert(res2.matchedSkills.includes("rest api"), "REST APIs alias matched to rest api");

  // TEST 3: 5-Tier Score Breakdown Structure & Ranges
  assert(typeof res2.score === "number" && res2.score >= 0 && res2.score <= 100, "Score is valid percentage 0-100");
  assert(res2.breakdown !== undefined, "Breakdown object exists");
  assert(typeof res2.breakdown.technicalScore === "number", "Technical score breakdown (30%) exists");
  assert(typeof res2.breakdown.keywordScore === "number", "Keyword score breakdown (25%) exists");
  assert(typeof res2.breakdown.experienceScore === "number", "Experience score breakdown (20%) exists");
  assert(typeof res2.breakdown.projectScore === "number", "Project score breakdown (15%) exists");
  assert(typeof res2.breakdown.educationScore === "number", "Education score breakdown (10%) exists");

  // TEST 4: Skill Priorities (HIGH, MEDIUM, LOW)
  assert(Array.isArray(res2.missingSkillsWithPriority), "missingSkillsWithPriority array exists");
  const awsItem = res2.missingSkillsWithPriority.find((i) => i.skill === "aws");
  assert(awsItem && awsItem.priority === "MEDIUM", "AWS assigned MEDIUM priority");

  // TEST 5: Portfolio Project Recommendations
  assert(res2.projectRecommendations.length === res2.missingSkills.length, "Project recommendations created for each missing skill");
  const awsRec = res2.projectRecommendations.find((p) => p.skill === "aws");
  assert(awsRec && awsRec.title.length > 0, "AWS project recommendation has valid title and metadata");

  // TEST 6: Express Backend API Endpoints
  try {
    const healthRes = await fetch("http://localhost:5000/api/health").then((r) => r.json());
    assert(healthRes.success === true && healthRes.status === "ok", "API /api/health endpoint working");

    const analyzeRes = await fetch("http://localhost:5000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        resume: resume1,
        jobDescription: job1,
        company: "TestCorp",
        jobTitle: "Software Developer",
      }),
    }).then((r) => r.json());

    assert(analyzeRes.success === true && analyzeRes.data.score !== undefined, "API /api/analyze endpoint working");

    const optimizeRes = await fetch("http://localhost:5000/api/resume/optimize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resume: resume1, jobDescription: job1 }),
    }).then((r) => r.json());

    assert(optimizeRes.success === true && Array.isArray(optimizeRes.data.suggestions), "API /api/resume/optimize endpoint working");

    const reportRes = await fetch("http://localhost:5000/api/report/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resume: resume1, jobDescription: job1, company: "TestCorp", jobTitle: "Software Developer" }),
    }).then((r) => r.json());

    assert(reportRes.success === true && reportRes.data.reportId !== undefined, "API /api/report/generate endpoint working");
  } catch (err) {
    console.error("API test error:", err);
    assert(false, "Backend API endpoints responding");
  }

  console.log("\n------------------------------------------");
  console.log(`TEST SUMMARY: ${passed}/${total} assertions passed.`);
  console.log("------------------------------------------");
  if (passed === total) {
    console.log("🎉 ALL FUNCTIONS ARE WORKING PERFECTLY!");
  }
}

runTests();
