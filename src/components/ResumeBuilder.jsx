import { useState } from "react";

const INITIAL_RESUME_DATA = {
  personalInfo: {
    fullName: "Alex Morgan",
    jobTitle: "Full Stack Software Engineer",
    email: "alex.morgan@example.com",
    phone: "(555) 234-5678",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
  },
  summary:
    "Detail-oriented Full Stack Engineer with experience building responsive web applications, RESTful microservices, and relational databases. Passionate about writing clean, maintainable code and solving complex technical challenges.",
  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science",
      institution: "University of Technology",
      location: "San Francisco, CA",
      year: "2020 - 2024",
      details: "Relevant Coursework: Data Structures, Algorithms, Web Development, Database Systems.",
    },
  ],
  experience: [
    {
      id: "exp-1",
      title: "Software Engineering Intern",
      company: "TechFlow Systems",
      location: "San Francisco, CA",
      dates: "Jun 2023 - Dec 2023",
      bullets:
        "Developed responsive frontend features using React and JavaScript.\nBuilt and documented REST API endpoints with Node.js and Express.\nCollaborated with cross-functional team in Agile/Scrum environment.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Job Application Tracker Portal",
      tech: "React, Node.js, Express, PostgreSQL",
      link: "github.com/alexmorgan/job-tracker",
      description:
        "Engineered full-stack portal to track job applications and interview schedules. Implemented JWT authentication and RESTful CRUD endpoints.",
    },
  ],
  skills: [
    { category: "Languages", list: "JavaScript, TypeScript, Python, HTML5, CSS3, SQL" },
    { category: "Frameworks & Libraries", list: "React, Node.js, Express, Spring Boot" },
    { category: "Tools & Databases", list: "Git, GitHub, PostgreSQL, MongoDB, Docker, REST APIs" },
  ],
  certifications: [
    { id: "cert-1", name: "AWS Certified Developer Associate", issuer: "Amazon Web Services", year: "2024" },
  ],
  languages: ["English (Native)", "Spanish (Conversational)"],
};

export default function ResumeBuilder({ onBack, onImportAnalysis }) {
  const [template, setTemplate] = useState("modern"); // classic, modern, minimal
  const [resumeData, setResumeData] = useState(INITIAL_RESUME_DATA);
  const [activeTab, setActiveTab] = useState("edit"); // edit, preview

  // Helper state handlers
  const updatePersonal = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  // Education Handlers
  const addEducation = () => {
    const newItem = {
      id: `edu-${Date.now()}`,
      degree: "New Degree",
      institution: "University / College",
      location: "City, State",
      year: "2024",
      details: "",
    };
    setResumeData((prev) => ({ ...prev, education: [...prev.education, newItem] }));
  };

  const updateEducation = (id, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const deleteEducation = (id) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  };

  // Experience Handlers
  const addExperience = () => {
    const newItem = {
      id: `exp-${Date.now()}`,
      title: "Software Engineer",
      company: "Company Name",
      location: "Location",
      dates: "2024 - Present",
      bullets: "Key responsibility or achievement",
    };
    setResumeData((prev) => ({ ...prev, experience: [...prev.experience, newItem] }));
  };

  const updateExperience = (id, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const deleteExperience = (id) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  };

  const moveExperience = (index, direction) => {
    const list = [...resumeData.experience];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;
    const temp = list[index];
    list[index] = list[targetIndex];
    list[targetIndex] = temp;
    setResumeData((prev) => ({ ...prev, experience: list }));
  };

  // Project Handlers
  const addProject = () => {
    const newItem = {
      id: `proj-${Date.now()}`,
      name: "New Project",
      tech: "React, Node.js",
      link: "github.com/example/project",
      description: "Project description and key outcomes",
    };
    setResumeData((prev) => ({ ...prev, projects: [...prev.projects, newItem] }));
  };

  const updateProject = (id, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  };

  const deleteProject = (id) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  };

  return (
    <div className="resume-builder-page">
      <header className="builder-header no-print">
        <div>
          <p className="eyebrow">RESUME BUILDER</p>
          <h1>Create your professional resume</h1>
          <p>Choose a template, customize your sections, and export a clean print PDF.</p>
        </div>
        <div className="template-selector">
          <label>Template:</label>
          <button
            className={`template-btn ${template === "classic" ? "active" : ""}`}
            onClick={() => setTemplate("classic")}
          >
            Classic
          </button>
          <button
            className={`template-btn ${template === "modern" ? "active" : ""}`}
            onClick={() => setTemplate("modern")}
          >
            Modern
          </button>
          <button
            className={`template-btn ${template === "minimal" ? "active" : ""}`}
            onClick={() => setTemplate("minimal")}
          >
            Minimal
          </button>
        </div>
      </header>

      <div className="builder-mobile-tabs no-print">
        <button
          className={activeTab === "edit" ? "active" : ""}
          onClick={() => setActiveTab("edit")}
        >
          ✏️ Edit Resume
        </button>
        <button
          className={activeTab === "preview" ? "active" : ""}
          onClick={() => setActiveTab("preview")}
        >
          👁️ Preview Resume
        </button>
      </div>

      <div className="builder-layout">
        {/* EDIT FORM PANEL */}
        <div className={`builder-form ${activeTab === "edit" ? "show-mobile" : "hide-mobile"} no-print`}>
          <section className="form-section">
            <h2>Personal Information</h2>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Full Name"
                value={resumeData.personalInfo.fullName}
                onChange={(e) => updatePersonal("fullName", e.target.value)}
              />
              <input
                type="text"
                placeholder="Target Job Title"
                value={resumeData.personalInfo.jobTitle}
                onChange={(e) => updatePersonal("jobTitle", e.target.value)}
              />
              <input
                type="email"
                placeholder="Email Address"
                value={resumeData.personalInfo.email}
                onChange={(e) => updatePersonal("email", e.target.value)}
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={resumeData.personalInfo.phone}
                onChange={(e) => updatePersonal("phone", e.target.value)}
              />
              <input
                type="text"
                placeholder="Location (City, State)"
                value={resumeData.personalInfo.location}
                onChange={(e) => updatePersonal("location", e.target.value)}
              />
              <input
                type="text"
                placeholder="LinkedIn Profile URL"
                value={resumeData.personalInfo.linkedin}
                onChange={(e) => updatePersonal("linkedin", e.target.value)}
              />
              <input
                type="text"
                placeholder="GitHub / Portfolio URL"
                value={resumeData.personalInfo.github}
                onChange={(e) => updatePersonal("github", e.target.value)}
              />
            </div>
          </section>

          <section className="form-section">
            <h2>Professional Summary</h2>
            <textarea
              rows="4"
              placeholder="Write a concise professional summary..."
              value={resumeData.summary}
              onChange={(e) => setResumeData((prev) => ({ ...prev, summary: e.target.value }))}
            />
          </section>

          <section className="form-section">
            <div className="section-title-row">
              <h2>Work Experience</h2>
              <button className="add-btn" onClick={addExperience}>+ Add Experience</button>
            </div>
            {resumeData.experience.map((exp, idx) => (
              <div className="form-card-item" key={exp.id}>
                <div className="card-item-controls">
                  <span>Entry #{idx + 1}</span>
                  <div>
                    {idx > 0 && (
                      <button type="button" onClick={() => moveExperience(idx, -1)}>▲ Move Up</button>
                    )}
                    {idx < resumeData.experience.length - 1 && (
                      <button type="button" onClick={() => moveExperience(idx, 1)}>▼ Move Down</button>
                    )}
                    <button type="button" className="delete-btn" onClick={() => deleteExperience(exp.id)}>Delete</button>
                  </div>
                </div>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={exp.title}
                    onChange={(e) => updateExperience(exp.id, "title", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Dates (e.g., Jun 2023 - Present)"
                    value={exp.dates}
                    onChange={(e) => updateExperience(exp.id, "dates", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={exp.location}
                    onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                  />
                </div>
                <textarea
                  rows="3"
                  placeholder="Bullet points (one per line)..."
                  value={exp.bullets}
                  onChange={(e) => updateExperience(exp.id, "bullets", e.target.value)}
                />
              </div>
            ))}
          </section>

          <section className="form-section">
            <div className="section-title-row">
              <h2>Projects</h2>
              <button className="add-btn" onClick={addProject}>+ Add Project</button>
            </div>
            {resumeData.projects.map((proj, idx) => (
              <div className="form-card-item" key={proj.id}>
                <div className="card-item-controls">
                  <span>Project #{idx + 1}</span>
                  <button type="button" className="delete-btn" onClick={() => deleteProject(proj.id)}>Delete</button>
                </div>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Project Name"
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, "name", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Technologies Used"
                    value={proj.tech}
                    onChange={(e) => updateProject(proj.id, "tech", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Project Link"
                    value={proj.link}
                    onChange={(e) => updateProject(proj.id, "link", e.target.value)}
                  />
                </div>
                <textarea
                  rows="2"
                  placeholder="Project description and achievements..."
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                />
              </div>
            ))}
          </section>

          <section className="form-section">
            <div className="section-title-row">
              <h2>Education</h2>
              <button className="add-btn" onClick={addEducation}>+ Add Education</button>
            </div>
            {resumeData.education.map((edu, idx) => (
              <div className="form-card-item" key={edu.id}>
                <div className="card-item-controls">
                  <span>Education #{idx + 1}</span>
                  <button type="button" className="delete-btn" onClick={() => deleteEducation(edu.id)}>Delete</button>
                </div>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Degree / Certificate"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="School / University"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Year Range"
                    value={edu.year}
                    onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={edu.location}
                    onChange={(e) => updateEducation(edu.id, "location", e.target.value)}
                  />
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* LIVE PREVIEW PANEL */}
        <div className={`builder-preview-container ${activeTab === "preview" ? "show-mobile" : "hide-mobile"}`}>
          <div className="preview-toolbar no-print">
            <span>Template: <strong>{template.toUpperCase()}</strong></span>
            <button className="primary-button" onClick={() => window.print()}>
              🖨️ Print / Save PDF
            </button>
          </div>

          <div className={`resume-paper template-${template}`} id="printable-resume">
            {/* RESUME HEADER */}
            <header className="resume-paper-header">
              <h1>{resumeData.personalInfo.fullName || "Your Name"}</h1>
              <p className="resume-paper-title">{resumeData.personalInfo.jobTitle}</p>
              <div className="resume-contact-bar">
                {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                {resumeData.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
                {resumeData.personalInfo.location && <span>{resumeData.personalInfo.location}</span>}
                {resumeData.personalInfo.linkedin && <span>{resumeData.personalInfo.linkedin}</span>}
                {resumeData.personalInfo.github && <span>{resumeData.personalInfo.github}</span>}
              </div>
            </header>

            {/* SUMMARY */}
            {resumeData.summary && (
              <section className="resume-paper-section">
                <h2>Professional Summary</h2>
                <p className="summary-text">{resumeData.summary}</p>
              </section>
            )}

            {/* EXPERIENCE */}
            {resumeData.experience.length > 0 && (
              <section className="resume-paper-section">
                <h2>Work Experience</h2>
                {resumeData.experience.map((exp) => (
                  <div className="paper-entry" key={exp.id}>
                    <div className="entry-header">
                      <strong>{exp.title}</strong>
                      <span className="entry-dates">{exp.dates}</span>
                    </div>
                    <div className="entry-subheader">
                      <span>{exp.company}</span>
                      <span>{exp.location}</span>
                    </div>
                    {exp.bullets && (
                      <ul className="entry-bullets">
                        {exp.bullets
                          .split("\n")
                          .filter(Boolean)
                          .map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* PROJECTS */}
            {resumeData.projects.length > 0 && (
              <section className="resume-paper-section">
                <h2>Projects</h2>
                {resumeData.projects.map((proj) => (
                  <div className="paper-entry" key={proj.id}>
                    <div className="entry-header">
                      <strong>{proj.name}</strong>
                      {proj.link && <span className="entry-link">{proj.link}</span>}
                    </div>
                    {proj.tech && <p className="tech-stack"><strong>Tech:</strong> {proj.tech}</p>}
                    <p className="project-desc">{proj.description}</p>
                  </div>
                ))}
              </section>
            )}

            {/* EDUCATION */}
            {resumeData.education.length > 0 && (
              <section className="resume-paper-section">
                <h2>Education</h2>
                {resumeData.education.map((edu) => (
                  <div className="paper-entry" key={edu.id}>
                    <div className="entry-header">
                      <strong>{edu.degree}</strong>
                      <span className="entry-dates">{edu.year}</span>
                    </div>
                    <div className="entry-subheader">
                      <span>{edu.institution}</span>
                      <span>{edu.location}</span>
                    </div>
                    {edu.details && <p className="edu-details">{edu.details}</p>}
                  </div>
                ))}
              </section>
            )}

            {/* SKILLS */}
            {resumeData.skills.length > 0 && (
              <section className="resume-paper-section">
                <h2>Technical Skills</h2>
                <ul className="skills-paper-list">
                  {resumeData.skills.map((s, idx) => (
                    <li key={idx}>
                      <strong>{s.category}:</strong> {s.list}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
