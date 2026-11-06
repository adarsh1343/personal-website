/*
 * The About window. Every claim points back to something on the résumé.
 */

export const about = {
  intro: [
    "I’m an Information Technology student at the University of South Florida and a developer who likes the practical end of software: pipelines that run on their own, infrastructure you can rebuild from a file, and automation that hands a team its time back.",
    "Most of what I build sits where code meets operations. At DTCC in summer 2026, that meant reworking disaster-recovery automation for seven teams and putting an AI agent to work on support tickets. In my projects, it has meant serverless data pipelines and cloud deployments that ship themselves.",
  ],
  interests: [
    {
      title: "Software development",
      text: "Full-stack work in Node.js, Express and React, and Python when the problem is data. Java, C# and .NET round out the toolbox.",
    },
    {
      title: "Cloud infrastructure",
      text: "AWS and Azure, defined in Terraform and packaged with Docker, so an environment is reviewable, repeatable and disposable.",
    },
    {
      title: "Automation",
      text: "From Ansible Automation Platform playbooks to GitHub Actions pipelines: if a task repeats, it should run itself and log what it did.",
    },
    {
      title: "AI-assisted tooling",
      text: "Putting models to work on real queues, like the Kiro agent at DTCC that works through the error reports and logs on customer Jira tickets.",
    },
  ],
  approach: [
    {
      title: "Measure before changing",
      text: "Lighthouse audits before tuning a site at Kapzia. SQL trend analysis before reassigning callers at DEC. The numbers decide where effort goes.",
    },
    {
      title: "Automate the repetitive",
      text: "Disaster-recovery runs across seven teams, support triage, deployments. Repetition is a signal to write the system once.",
    },
    {
      title: "Make it reproducible",
      text: "Infrastructure in Terraform, runtimes in Docker, delivery in CI. Anyone on the team can rebuild it, and nothing depends on one laptop.",
    },
    {
      title: "Secure by default",
      text: "Tight security groups, secrets kept in the pipeline rather than the repo, and inputs that can’t be turned into XSS or SQL injection.",
    },
  ],
};

export const education = {
  school: "University of South Florida",
  location: "Tampa, FL",
  degree: "B.S. in Information Technology",
  graduation: "Expected May 2027",
  gpa: "3.77",
  coursework: [
    "Data Structures & Algorithms",
    "Program Design",
    "Cloud Computing",
    "Advanced Database Systems",
    "Web Systems for IT",
  ],
};

export const credentials = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
  },
  {
    name: "Advanced AI Open-Source Capstone",
    issuer: "CodePath",
  },
];

export const leadership = {
  role: "President",
  org: "Pakistan Student Association at USF",
  short: "PSA @ USF",
  period: "April 2025 – Present",
  location: "Tampa, FL",
  metric: { value: "$2,000", label: "raised from sponsors and supporters" },
  highlights: [
    "Led the partnership between the United Pakistan Student Association and PSA @ USF, opening the chapter to nationwide collaboration.",
    "Reached out to sponsors and supporters directly and raised $2,000 in funding for the organization.",
  ],
};
