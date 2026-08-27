const SKILLS = [
  "javascript",
  "typescript",
  "react",
  "node.js",
  "express",
  "rest api",
  "html",
  "css",
  "java",
  "python",
  "c++",
  "c#",
  "sql",
  "mongodb",
  "mysql",
  "postgresql",
  "git",
  "github",
  "docker",
  "aws",
  "azure",
  "machine learning",
  "artificial intelligence",
  "data structures",
  "algorithms",
  "spring boot",
  "angular",
  "vue",
];

const SKILL_ALIASES = {
  nodejs: "node.js",
  "node js": "node.js",
  expressjs: "express",
  "express js": "express",
  "restful api": "rest api",
  "restful apis": "rest api",
  "rest apis": "rest api",
  js: "javascript",
  ts: "typescript",
  reactjs: "react",
  "react js": "react",
  vuejs: "vue",
  "vue js": "vue",
  angularjs: "angular",
  ml: "machine learning",
  ai: "artificial intelligence",
  postgres: "postgresql",
};

const HIGH_PRIORITY_SKILLS = [
  "javascript", "typescript", "react", "node.js", "express", "java", "python",
  "c++", "c#", "sql", "spring boot", "angular", "vue"
];

const MEDIUM_PRIORITY_SKILLS = [
  "rest api", "mongodb", "mysql", "postgresql", "docker", "aws", "azure",
  "machine learning", "artificial intelligence"
];

const SKILL_RECOMMENDATIONS = {
  javascript: "Practice modern JavaScript including ES6+, asynchronous programming and API integration.",
  typescript: "Learn TypeScript types, interfaces, generics and how to use TypeScript with React or Node.js.",
  react: "Build a React project using components, hooks, state management and API integration.",
  "node.js": "Build a Node.js backend with Express, authentication and REST API endpoints.",
  express: "Create an Express.js API with routing, middleware, validation and error handling.",
  "rest api": "Build a REST API with CRUD operations, authentication, validation and proper HTTP status codes.",
  html: "Strengthen HTML5 skills by building semantic, accessible and responsive web pages.",
  css: "Practice responsive layouts using Flexbox, Grid, media queries and modern CSS.",
  java: "Strengthen Java fundamentals, object-oriented programming, collections and exception handling.",
  python: "Practice Python fundamentals, object-oriented programming and API development.",
  "c++": "Practice C++ fundamentals, STL, object-oriented programming and problem solving.",
  "c#": "Strengthen C# fundamentals, object-oriented programming and .NET application development.",
  sql: "Practice SQL queries, joins, subqueries, indexes and database design.",
  mongodb: "Build a project using MongoDB with schema design, CRUD operations and aggregation.",
  mysql: "Practice MySQL database design, joins, indexing and transaction management.",
  postgresql: "Practice PostgreSQL queries, relational database design and performance optimization.",
  git: "Practice Git using branches, commits, merges, pull requests and collaborative workflows.",
  github: "Use GitHub effectively with repositories, branches, pull requests and project documentation.",
  docker: "Containerize a full-stack application using Docker and Docker Compose.",
  aws: "Learn AWS fundamentals including EC2, S3, IAM and basic cloud deployment.",
  azure: "Learn Azure fundamentals and practice deploying a web application to the cloud.",
  "machine learning": "Build a machine learning project using data preprocessing, model training and evaluation.",
  "artificial intelligence": "Build an AI-powered application using an appropriate model or AI API.",
  "data structures": "Practice arrays, linked lists, stacks, queues, trees, graphs and hash tables.",
  algorithms: "Practice sorting, searching, recursion, dynamic programming and graph algorithms.",
  "spring boot": "Build a Spring Boot REST API with authentication, database integration and CRUD operations.",
  angular: "Build an Angular application using components, services, routing and API integration.",
  vue: "Build a Vue application using components, state management and API integration.",
};

const PROJECT_RECOMMENDATIONS = {
  react: {
    title: "Job Application Tracker",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    demonstrates: "React components, custom hooks, state management, and CRUD API integration",
    difficulty: "Intermediate",
    portfolioValue: "High",
  },
  "rest api": {
    title: "Career Application Management API",
    technologies: ["Node.js", "Express", "REST API", "PostgreSQL"],
    demonstrates: "RESTful architecture, JWT authentication, data validation, and documentation",
    difficulty: "Intermediate",
    portfolioValue: "High",
  },
  sql: {
    title: "Job Analytics Dashboard",
    technologies: ["SQL", "PostgreSQL", "Node.js", "Chart.js"],
    demonstrates: "Complex SQL queries, database indexing, aggregation, and data visualization",
    difficulty: "Intermediate",
    portfolioValue: "Medium-High",
  },
  "machine learning": {
    title: "Resume Skill Classification System",
    technologies: ["Python", "Scikit-Learn", "Pandas", "Flask"],
    demonstrates: "Natural language processing, feature extraction, model evaluation, and deployment",
    difficulty: "Advanced",
    portfolioValue: "High",
  },
  "node.js": {
    title: "E-Commerce Microservice API",
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    demonstrates: "Backend architecture, asynchronous handling, middleware, and database modeling",
    difficulty: "Intermediate",
    portfolioValue: "High",
  },
  python: {
    title: "Data Processing & Pipeline Automation Tool",
    technologies: ["Python", "Pandas", "FastAPI", "SQLite"],
    demonstrates: "Python object-oriented design, data transformation, and API development",
    difficulty: "Beginner-Intermediate",
    portfolioValue: "Medium",
  },
  docker: {
    title: "Containerized Microservices Portal",
    technologies: ["Docker", "Docker Compose", "Node.js", "Nginx"],
    demonstrates: "Containerization, multi-stage builds, service orchestration, and environment isolation",
    difficulty: "Intermediate-Advanced",
    portfolioValue: "High",
  },
  aws: {
    title: "Serverless Resume Processing Service",
    technologies: ["AWS Lambda", "AWS S3", "DynamoDB", "Python"],
    demonstrates: "Cloud architecture, event-driven computing, IAM security, and object storage",
    difficulty: "Intermediate",
    portfolioValue: "High",
  },
  typescript: {
    title: "Type-Safe Full Stack Web App",
    technologies: ["TypeScript", "React", "Node.js", "Prisma"],
    demonstrates: "End-to-end static typing, interface contracts, generic utilities, and database ORM",
    difficulty: "Intermediate",
    portfolioValue: "High",
  },
  git: {
    title: "Open Source Collaboration Workflow",
    technologies: ["Git", "GitHub Actions", "Markdown"],
    demonstrates: "Feature branching, pull requests, CI/CD pipeline automation, and code reviews",
    difficulty: "Beginner",
    portfolioValue: "Medium",
  },
};

const INDUSTRY_KEYWORDS = [
  "agile", "scrum", "testing", "unit test", "integration test", "ci/cd",
  "microservices", "architecture", "optimization", "performance", "security",
  "cloud", "database", "design patterns", "code review", "collaboration",
  "leadership", "problem solving"
];

const PROJECT_INDICATORS = [
  "built", "developed", "created", "designed", "implemented", "deployed",
  "project", "github", "repository", "application", "app", "system", "platform"
];

const EXPERIENCE_INDICATORS = [
  "experience", "developer", "engineer", "intern", "internship", "company",
  "years", "worked", "led", "managed", "maintained", "collaborated", "spearheaded"
];

const EDUCATION_INDICATORS = [
  "bachelor", "master", "degree", "computer science", "university", "college",
  "bs", "ms", "phd", "gpa", "coursework", "certification", "certified"
];

/** Normalize text for skill matching while preserving special characters in tokens */
function cleanText(text) {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/([a-zA-Z0-9+#]+)[.,;:!?)]+(?=\s|$)/g, "$1 ")
    .replace(/(?:\s|^)[.(]+([a-zA-Z0-9+#]+)/g, " $1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Check if skill exists as a complete word/phrase in text */
function containsSkill(text, skill) {
  const normalizedText = cleanText(text);
  const normalizedSkill = cleanText(skill);

  const escaped = normalizedSkill.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
  const regex = new RegExp(`(?:^|[^a-zA-Z0-9+#.])${escaped}(?:$|[^a-zA-Z0-9+#.])`, "i");

  return regex.test(normalizedText);
}

/** Extract matching skills from text */
function extractSkills(text) {
  if (!text) return [];
  const foundSkills = [];

  for (const skill of SKILLS) {
    if (containsSkill(text, skill)) {
      foundSkills.push(skill);
    }
  }

  for (const [alias, actualSkill] of Object.entries(SKILL_ALIASES)) {
    if (containsSkill(text, alias)) {
      foundSkills.push(actualSkill);
    }
  }

  return [...new Set(foundSkills)];
}

/** Count keyword matches */
function countKeywordMatches(text, keywords) {
  if (!text) return 0;
  let count = 0;
  const lower = text.toLowerCase();
  for (const kw of keywords) {
    if (lower.includes(kw.toLowerCase())) {
      count++;
    }
  }
  return count;
}

/** 5-Tier Transparent Weighted Model:
 *  - Technical Skills: 30%
 *  - Keywords & Terms: 25%
 *  - Experience: 20%
 *  - Projects: 15%
 *  - Education/Other: 10%
 */
function calculateWeightedScore(resumeText, jobDescription, matchedSkills, jobSkills) {
  // 1. Technical Skills (30%)
  const techRatio = jobSkills.length > 0 ? matchedSkills.length / jobSkills.length : 1;
  const technicalScore = Math.min(100, Math.round(techRatio * 100));

  // 2. Job Keywords (25%)
  const jobKeywords = INDUSTRY_KEYWORDS.filter((kw) => jobDescription.toLowerCase().includes(kw));
  let keywordScore = 70;
  if (jobKeywords.length > 0) {
    const matchedKws = jobKeywords.filter((kw) => resumeText.toLowerCase().includes(kw));
    keywordScore = Math.min(100, Math.round((matchedKws.length / jobKeywords.length) * 100));
  } else {
    const generalMatches = countKeywordMatches(resumeText, INDUSTRY_KEYWORDS);
    keywordScore = Math.min(100, Math.round(Math.min(generalMatches / 4, 1) * 100));
  }

  // 3. Experience Evidence (20%)
  const expMatches = countKeywordMatches(resumeText, EXPERIENCE_INDICATORS);
  const experienceScore = Math.min(100, Math.round(Math.min(expMatches / 3, 1) * 100));

  // 4. Project Evidence (15%)
  const projectMatches = countKeywordMatches(resumeText, PROJECT_INDICATORS);
  const projectScore = Math.min(100, Math.round(Math.min(projectMatches / 3, 1) * 100));

  // 5. Education & Certifications (10%)
  const eduMatches = countKeywordMatches(resumeText, EDUCATION_INDICATORS);
  const educationScore = Math.min(100, Math.round(Math.min(eduMatches / 2, 1) * 100));

  // Total Weighted Calculation
  const totalWeighted = Math.round(
    technicalScore * 0.30 +
    keywordScore * 0.25 +
    experienceScore * 0.20 +
    projectScore * 0.15 +
    educationScore * 0.10
  );

  return {
    score: Math.min(100, Math.max(0, totalWeighted)),
    breakdown: {
      technicalScore,
      keywordScore,
      experienceScore,
      projectScore,
      educationScore,
    },
  };
}

/** Assign Priority Levels to missing skills */
function assignSkillPriorities(missingSkills) {
  return missingSkills.map((skill) => {
    let priority = "LOW";
    let reason = "Secondary utility or general skill.";

    if (HIGH_PRIORITY_SKILLS.includes(skill)) {
      priority = "HIGH";
      reason = "Core programming language or primary framework required for this role.";
    } else if (MEDIUM_PRIORITY_SKILLS.includes(skill)) {
      priority = "MEDIUM";
      reason = "Important database, backend API, or cloud infrastructure skill.";
    }

    return {
      skill,
      priority,
      reason,
    };
  });
}

export function analyzeResume(resumeText = "", jobDescription = "") {
  const resumeSkills = extractSkills(resumeText);
  const jobSkills = extractSkills(jobDescription);

  const matchedSkills = jobSkills.filter((skill) => resumeSkills.includes(skill));
  const missingSkills = jobSkills.filter((skill) => !resumeSkills.includes(skill));

  const uniqueMatchedSkills = [...new Set(matchedSkills)];
  const uniqueMissingSkills = [...new Set(missingSkills)];

  const { score, breakdown } = calculateWeightedScore(
    resumeText,
    jobDescription,
    uniqueMatchedSkills,
    jobSkills
  );

  const missingSkillsWithPriority = assignSkillPriorities(uniqueMissingSkills);

  const recommendations = uniqueMissingSkills.map((skill) => ({
    skill,
    recommendation:
      SKILL_RECOMMENDATIONS[skill] ||
      `Build a practical project that demonstrates your ${skill} skills.`,
  }));

  const projectRecommendations = uniqueMissingSkills.map((skill) => {
    const defaultProject = {
      title: `${skill.charAt(0).toUpperCase() + skill.slice(1)} Portfolio Project`,
      technologies: [skill, "Git", "Clean Code"],
      demonstrates: `Practical implementation and usage of ${skill} in a full project`,
      difficulty: "Intermediate",
      portfolioValue: "High",
    };
    return {
      skill,
      ...(PROJECT_RECOMMENDATIONS[skill] || defaultProject),
    };
  });

  return {
    score,
    breakdown,
    matchedSkills: uniqueMatchedSkills,
    missingSkills: uniqueMissingSkills,
    missingSkillsWithPriority,
    recommendations,
    projectRecommendations,
    resumeSkills,
    jobSkills,
  };
}