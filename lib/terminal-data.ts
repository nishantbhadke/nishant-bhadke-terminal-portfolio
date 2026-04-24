export const profile = {
  name: "Nishant Bhadke",
  role: "Senior .NET Backend Engineer",
  location: "Nashik, India",
  email: "nishantbhadke119@gmail.com",
  phone: "+91 9172773982",
  linkedin: "https://www.linkedin.com/in/nishant-bhadke-983837185/"
};

export const rootSections = ["about", "projects", "experience", "skills", "contact", "resume"] as const;
export type RootSection = (typeof rootSections)[number];
export type ContactStep = "name" | "email" | "message";

export const projects = [
  {
    slug: "suryoday-api",
    title: "Suryoday Small Finance Bank",
    summary:
      "Built transaction and authentication APIs for a banking rollout and introduced Redis caching to stabilize performance under peak load.",
    impact:
      "Cut database pressure by roughly 95 percent during high-volume API traffic and improved response times for core banking requests.",
    stack: [".NET Core", "SQL Server", "Redis", "REST APIs", "Authentication"],
    notes:
      "Delivery centered on secure API contracts, measurable throughput gains, and production-ready backend hardening."
  },
  {
    slug: "city-union",
    title: "City Union Bank",
    summary:
      "Handled enterprise banking migration work by redesigning schemas, procedures, and service integrations for Oracle-backed delivery.",
    impact:
      "Implemented certificate-based integrations and encrypted third-party API flows aligned with compliance-heavy banking operations.",
    stack: ["Oracle", "SQL Server", ".NET", "Secure APIs", "Data Migration"],
    notes:
      "The project combined migration planning, secure integration design, and low-defect execution across a regulated environment."
  },
  {
    slug: "rbl-bcms",
    title: "RBL BCMS",
    summary:
      "Delivered maker-checker loan journeys, account opening flows, and renewal workflows for a BFSI compliance and loan-processing platform.",
    impact:
      "Helped ship approval-sensitive workflows that let retail operations teams process lending activity with stronger control gates.",
    stack: [".NET Core", "Entity Framework", "SQL Server", "AWS S3", "Docker"],
    notes:
      "The emphasis here was operational rigor: role-based approvals, workflow resilience, and delivery that held up under business rules."
  },
  {
    slug: "rbl-radc",
    title: "RBL RADC",
    summary:
      "Built utilities for loan collection operations including document generation, activity tracking, and service integrations.",
    impact:
      "Improved document traceability and operational visibility across collection workflows tied to lending products.",
    stack: [".NET Core", "ASP.NET", "SQL Server", "REST APIs", "Docker"],
    notes:
      "This work focused on reliable internal tooling for collections teams, especially where documents and audit trails mattered."
  },
  {
    slug: "churn-lab",
    title: "Bank Customer Churn Prediction",
    summary:
      "Combined .NET services with Python classification models to highlight customers with higher attrition risk.",
    impact:
      "Turned profile and transaction data into practical churn indicators using Random Forest and Logistic Regression models.",
    stack: [".NET", "Python", "Scikit-learn", "Pandas", "SQL"],
    notes:
      "A personal build that connected backend service thinking with applied machine-learning experimentation."
  }
] as const;

export type ProjectSlug = (typeof projects)[number]["slug"];
export type TerminalPath = "/" | `/${RootSection}` | `/projects/${ProjectSlug}`;

function directoryRow(name: string, description: string) {
  return `[dir] ${name.padEnd(16)} ${description}`;
}

function fileRow(name: string, description: string) {
  return `[file] ${name.padEnd(15)} ${description}`;
}

export const projectSlugs: ProjectSlug[] = projects.map((project) => project.slug);

export function isProjectSlug(value: string): value is ProjectSlug {
  return projectSlugs.includes(value as ProjectSlug);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function isProjectPath(path: string): path is `/projects/${ProjectSlug}` {
  return path.startsWith("/projects/") && isProjectSlug(path.replace("/projects/", ""));
}

export function isTerminalPath(path: string): path is TerminalPath {
  if (path === "/") {
    return true;
  }

  if (rootSections.some((section) => path === `/${section}`)) {
    return true;
  }

  return isProjectPath(path);
}

export function formatListing(path: TerminalPath) {
  if (path === "/") {
    return [
      "FILESYSTEM",
      "----------",
      directoryRow("about", "profile, focus, and delivery style"),
      directoryRow("projects", "banking and applied-ML project archive"),
      directoryRow("experience", "work timeline and operating context"),
      directoryRow("skills", "core stack grouped by capability"),
      directoryRow("contact", "direct contact details and form entry"),
      directoryRow("resume", "PDF download instructions"),
      "",
      "Use `cd <section>` to move through the portfolio."
    ].join("\n");
  }

  if (path === "/projects") {
    return [
      "PROJECT DIRECTORIES",
      "-------------------",
      ...projects.map((project) => directoryRow(project.slug, project.title)),
      "",
      "Use `cd <project-slug>` to open a project directory."
    ].join("\n");
  }

  if (isProjectPath(path)) {
    return formatProjectFiles(path.replace("/projects/", ""));
  }

  if (path === "/about") {
    return [fileRow("profile.txt", "concise personal and professional summary")].join("\n");
  }

  if (path === "/experience") {
    return [fileRow("timeline.txt", "work history and delivery highlights")].join("\n");
  }

  if (path === "/skills") {
    return [fileRow("stack.txt", "core stack grouped by category")].join("\n");
  }

  if (path === "/contact") {
    return [fileRow("details.txt", "direct contact channels and form hint")].join("\n");
  }

  return "Run `download resume` to save the PDF immediately.";
}

export function formatProjectFiles(slug: string) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return "Project not found.";
  }

  return [
    `PROJECT FILES: ${project.slug}`,
    "----------------------",
    fileRow("summary.txt", "project scope and delivery snapshot"),
    fileRow("impact.txt", "measurable outcome or business value"),
    fileRow("stack.txt", "tools and platform choices"),
    fileRow("notes.txt", "operational context and execution style")
  ].join("\n");
}

export function formatAboutSection() {
  return [
    "ABOUT",
    "-----",
    `${profile.name}`,
    `${profile.role} | ${profile.location}`,
    "",
    "I build backend systems for banking and BFSI workflows with a bias toward operational clarity, secure integrations, and measurable performance gains.",
    "My recent work centers on .NET delivery, SQL tuning, Redis-backed performance improvements, maker-checker controls, and production APIs that hold up under compliance pressure."
  ].join("\n");
}

export function formatProjectDetail(slug: string) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return "Project not found.";
  }

  return [
    `PROJECT: ${project.title}`,
    `${"-".repeat(9 + project.title.length)}`,
    `Slug   : ${project.slug}`,
    `Scope  : ${project.summary}`,
    `Impact : ${project.impact}`,
    `Stack  : ${project.stack.join(", ")}`,
    `Notes  : ${project.notes}`,
    "",
    "Run `ls` to inspect files in this directory or `cat summary.txt` to read individual project data."
  ].join("\n");
}

export function formatExperienceSection() {
  return [
    "EXPERIENCE",
    "----------",
    "Winjit Technologies | Software Engineer | Sep 2021 - Present",
    "- Delivered backend features for BFSI loan, compliance, and document-driven workflows.",
    "- Improved SQL performance by roughly 40 to 45 percent through query tuning and data-access cleanup.",
    "- Built secure maker-checker paths, AWS S3 integrations, and Docker-based release flows.",
    "- Worked across banking projects where uptime, data integrity, and auditability were non-negotiable."
  ].join("\n");
}

export function formatSkillsSection() {
  return [
    "SKILLS",
    "------",
    "Backend     : C#, .NET Core, ASP.NET Core, Entity Framework, ADO.NET",
    "Data        : SQL Server, Oracle, Stored Procedures, Query Tuning, Redis, MongoDB",
    "Integration : REST APIs, SOAP, Swagger, Certificate Auth, Third-party Services",
    "Delivery    : AWS, AWS S3, Docker, CI/CD, Azure DevOps, GitHub",
    "Frontend    : React.js, JavaScript, HTML, CSS, Bootstrap, jQuery, AJAX"
  ].join("\n");
}

export function formatContactSection() {
  return [
    "CONTACT",
    "-------",
    `Email    : ${profile.email}`,
    `Phone    : ${profile.phone}`,
    `LinkedIn : ${profile.linkedin}`,
    "",
    "Run `contact` or `contact-form` to start the terminal contact flow."
  ].join("\n");
}

export function formatHelp() {
  return [
    "COMMANDS",
    "--------",
    "help               show the command reference",
    "ls | list          list directories or files for the current location",
    "pwd                print the current simulated path",
    "cd <name>          move to a section or project directory",
    "cd ..              move one level up",
    "cat <file>         print file contents from the active directory",
    "about              shortcut for `cd about`",
    "projects           shortcut for `cd projects`",
    "experience         shortcut for `cd experience`",
    "skills             shortcut for `cd skills`",
    "contact            start the sequential contact form",
    "download resume    save the PDF resume immediately",
    "clear              clear the terminal history"
  ].join("\n");
}
