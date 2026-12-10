const projects = {
  "lights-on": {
    name: "Lights On",
    category: "Personal finance and FIRE portfolio app",
    summary:
      "A personal finance app for logging daily income and expenses, tracking investments, and planning for Financial Independence, Retire Early (FIRE).",
    role: "Team Lead",
    technologies: ["React Native", "Node.js", "Express.js", "MongoDB"],
    details: [
      "Built tools to log daily income and expenses.",
      "Tracks five asset categories, including stocks, mutual funds, savings, and other investments.",
      "Includes a FIRE (Financial Independence, Retire Early) calculator.",
      "Led the team through the development lifecycle, system architecture, backend implementation, and deployment.",
    ],
    link: "https://github.com/Sanjeevi18/LigthsOn",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "homework-manager": {
    name: "Homework Manager",
    category: "Academic task organizer",
    summary:
      "A Flutter app for organizing academic tasks, with interactive task management and real-time synchronization.",
    technologies: ["Flutter", "Firebase", "GetX"],
    details: [
      "Organizes academic tasks in one place.",
      "Keeps task updates synchronized in real time.",
      "Uses Firebase services and GetX for the app experience.",
    ],
    link: "https://github.com/Sanjeevi18/HomeWork-Management",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "tourism-system": {
    name: "Tourism System",
    category: "Tourism and booking platform",
    summary:
      "A tourism platform for browsing travel packages and making bookings.",
    technologies: ["PHP", "MySQL", "TypeScript"],
    details: [
      "Presents travel packages for visitors to explore.",
      "Supports a booking flow for selected packages.",
    ],
    link: "https://github.com/Sanjeevi18/TourismManagementSystem",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "attendance-system": {
    name: "Attendance System",
    category: "GPS-based attendance app",
    summary:
      "A mobile attendance app that uses GPS to support location-based attendance tracking.",
    role: "Team Lead",
    technologies: ["Flutter", "Firebase"],
    details: [
      "Built around GPS-based attendance tracking.",
      "Led the team developing the app.",
    ],
    link: "https://github.com/Sanjeevi18/GPS_Attendence_System",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "web-communication-tool": {
    name: "Web Communication Tool",
    category: "Real-time messaging",
    summary:
      "A real-time chat app with authentication, group and private conversations, and online status.",
    technologies: ["MERN Stack", "Socket.io", "Authentication"],
    details: [
      "Supports group and private conversations.",
      "Uses real-time messaging and online status.",
      "Includes user authentication.",
    ],
    link: "https://github.com/Sanjeevi18/web-based-communication-tool",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "cloth-weight-billing": {
    name: "TUP Cloth Weight Billing App",
    category: "Precision billing app",
    summary:
      "A billing app for cloth sales that uses gram-level weight calculations for accurate totals.",
    technologies: ["Flutter", "GetX", "Firebase"],
    details: [
      "Calculates bills using precise cloth weights.",
      "Uses gram-level calculations to improve billing accuracy.",
    ],
    link: "https://github.com/Sanjeevi18/TUP_Cloth_billing",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  neurocinematics: {
    name: "NEUROCINEMATICS",
    category: "Machine learning and wellness",
    summary:
      "A project exploring how movie genres affect mood, using machine-learning models for wellness applications.",
    technologies: ["Machine Learning", "Random Forest", "XGBoost"],
    details: [
      "Studies the relationship between movie genres and mood.",
      "Applies machine-learning models to a wellness use case.",
    ],
    link: "https://github.com/Sanjeevi18/NEUROCINEMATICS",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "dono-books": {
    name: "Dono Books",
    category: "Small business billing and accounting app",
    summary:
      "A cross-platform billing and accounting app for small businesses, published on the Google Play Store and built around practical billing, inventory, and reporting workflows.",
    role: "Solo Developer",
    technologies: ["Flutter (Mobile & Web)", "Firebase", "Cloud Functions", "FCM"],
    details: [
      "Solo-built and published the app on the Google Play Store.",
      "Includes eight modules, with GST and non-GST invoicing, inventory alerts, CA-ready financial and tax reports, and subscription plans.",
      "Built Firebase Cloud Functions to automate monthly email reports and billing summaries.",
      "Integrated Firebase Cloud Messaging (FCM) for real-time push alerts.",
    ],
    link: "https://play.google.com/store/apps/details?id=com.coreverse.donobooks",
    linkLabel: "View App",
    linkIcon: "fab fa-google-play",
  },
  "homework-manager-pro": {
    name: "Homework Manager Pro",
    category: "Student productivity app",
    summary:
      "A Flutter app for organizing, tracking, and managing academic assignments, with Google authentication.",
    technologies: ["Flutter", "Firebase", "GetX", "Google Auth"],
    details: [
      "Helps students organize and track academic assignments.",
      "Supports Google authentication.",
    ],
    link: "https://github.com/Sanjeevi18/homework-manager-pro",
    linkLabel: "View Code",
    linkIcon: "fab fa-github",
  },
  "cross-account-aws-automation": {
    name: "Cross-Account AWS Automation",
    category: "Cloud automation practice project",
    summary:
      "A personal practice project exploring secure automation between AWS accounts using temporary access.",
    technologies: [
      "AWS Lambda",
      "IAM",
      "STS",
      "EC2",
      "CloudTrail",
      "Python",
      "Boto3",
    ],
    details: [
      "Explores temporary access for cross-account automation.",
      "Practices AWS service integrations and cloud automation workflows.",
    ],
    link: null,
  },
  "mithra-tech": {
    name: "Mithra Home Tech",
    category: "Home appliance service management platform",
    summary:
      "A three-part home appliance service platform with customer and technician apps plus a web admin portal. Hosted on DigitalOcean after migrating from AWS.",
    role: "Solo Developer",
    technologies: ["Flutter", "Node.js", "PostgreSQL", "AWS", "DigitalOcean"],
    details: [
      "Solo-built the customer app, technician app, and web admin portal with seven logins.",
      "Customer workflows support manual and AI-assisted bookings, appliance specifications, appointment scheduling, and live tracking.",
      "Technician workflows include Normal and Admin Technician roles.",
      "Connected admin booking approval, service history, and technician assignment across the web and mobile apps.",
      "Added customer OTP verification when service jobs are completed.",
      "Migrated hosting from AWS to DigitalOcean.",
    ],
    link: null,
  },
};

const themeToggle = document.getElementById("case-study-theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeButton(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark";
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("theme", nextTheme);
  updateThemeButton(nextTheme);
});

function updateThemeButton(theme) {
  const isLight = theme === "light";
  themeIcon.classList.toggle("fa-sun", !isLight);
  themeIcon.classList.toggle("fa-moon", isLight);
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isLight ? "dark" : "light"} theme`,
  );
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderProject(project) {
  const main = document.getElementById("case-study-content");
  main.replaceChildren();

  const article = createElement("article", "case-study-panel");
  const eyebrow = createElement("p", "case-study-eyebrow", project.category);
  const title = createElement("h1", "case-study-title", project.name);
  const summary = createElement("p", "case-study-summary", project.summary);
  const detailsSection = createElement("section", "case-study-section");
  const detailsTitle = createElement("h2", "", "Project details");
  const detailList = createElement("ul", "case-study-details");

  project.details.forEach((detail) => {
    detailList.appendChild(createElement("li", "", detail));
  });

  const technologySection = createElement("section", "case-study-section");
  const technologyTitle = createElement("h2", "", "Technologies");
  const technologyList = createElement("ul", "case-study-technologies");
  project.technologies.forEach((technology) => {
    technologyList.appendChild(createElement("li", "", technology));
  });

  detailsSection.append(detailsTitle, detailList);
  technologySection.append(technologyTitle, technologyList);
  article.append(eyebrow, title, summary);

  if (project.role) {
    article.appendChild(
      createElement("p", "case-study-role", `Role: ${project.role}`),
    );
  }

  article.append(detailsSection, technologySection);

  const actions = createElement("div", "case-study-actions");
  if (project.link) {
    const projectLink = createElement(
      "a",
      "case-study-action primary",
      project.linkLabel,
    );
    projectLink.href = project.link;
    projectLink.target = "_blank";
    projectLink.rel = "noopener noreferrer";
    const icon = createElement("i", project.linkIcon);
    icon.setAttribute("aria-hidden", "true");
    projectLink.appendChild(icon);
    actions.appendChild(projectLink);
  } else {
    actions.appendChild(
      createElement(
        "p",
        "case-study-link-note",
        "Source code is not publicly available.",
      ),
    );
  }

  const backLink = createElement("a", "case-study-action", "Back to Projects");
  backLink.href = "/#projects";
  actions.appendChild(backLink);
  article.appendChild(actions);
  main.appendChild(article);
  document.title = `${project.name} | Case Study`;
}

const projectId = new URLSearchParams(window.location.search).get("project");
const selectedProject = projectId ? projects[projectId] : null;

if (selectedProject) {
  renderProject(selectedProject);
} else {
  const main = document.getElementById("case-study-content");
  main.replaceChildren();
  const message = createElement("article", "case-study-panel");
  message.append(
    createElement("h1", "case-study-title", "Project not found"),
    createElement(
      "p",
      "case-study-summary",
      "Choose a project from the portfolio to view its case study.",
    ),
  );
  const backLink = createElement("a", "case-study-action primary", "All Projects");
  backLink.href = "/#projects";
  message.appendChild(backLink);
  main.appendChild(message);
  document.title = "Project Not Found | Sanjeevi G";
}
