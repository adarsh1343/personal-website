/*
 * Professional experience, most recent first. Bullets lead with the
 * contribution and end with the outcome.
 */

export type Role = {
  company: string;
  companyFull?: string;
  title: string;
  period: string;
  dates: string;
  location: string;
  metric: { value: string; label: string };
  highlights: string[];
  tools: string[];
};

export const roles: Role[] = [
  {
    company: "DTCC",
    companyFull: "Depository Trust & Clearing Corporation",
    title: "IT Intern",
    period: "Summer 2026",
    dates: "Jun – Aug 2026",
    location: "Tampa, FL",
    metric: { value: "3×", label: "less compute for disaster-recovery automation" },
    highlights: [
      "Optimized the automation behind disaster recovery and disaster-recovery coordination for seven teams on Ansible Automation Platform, cutting compute use roughly threefold and improving logging for error debugging.",
      "Built an AI-assisted workflow in Kiro that processes the error reports and log files attached to customer Jira tickets, reducing business-as-usual workload by 40%.",
      "Created a Power BI dashboard that tracks the team’s Jira project progress on a 24-hour refresh cycle.",
      "Documented responsibilities and progress for a two-year project with a RACI matrix and a custom Excel tracker for the components still to be built.",
    ],
    tools: ["Ansible Automation Platform", "Kiro", "Jira", "Power BI", "Excel"],
  },
  {
    company: "DEC at USF",
    companyFull: "Digital Engagement Center",
    title: "Student Engagement Specialist",
    period: "Aug 2024 – Present",
    dates: "Aug 2024 – Present",
    location: "Tampa, FL",
    metric: { value: "+15%", label: "donation conversion from SQL-driven caller assignment" },
    highlights: [
      "Make around 90 calls a day to USF alumni through VanillaSoft, averaging $5,000 in donations each month.",
      "Worked with supervisors to break down call data and analyze success trends in SQL, then used them to match new hires with the right alumni groups, raising donation conversion by 15%.",
    ],
    tools: ["SQL", "VanillaSoft"],
  },
  {
    company: "Kapzia",
    title: "IT Intern",
    period: "Summer 2024",
    dates: "Jun – Jul 2024",
    location: "Manchester, UK · Remote",
    metric: { value: "40%", label: "faster database performance through MongoDB indexing" },
    highlights: [
      "Implemented MongoDB indexing that improved database performance by 40% by speeding up query execution.",
      "Built security practices into the web stack, mitigating cross-site scripting (XSS) and SQL injection risks.",
      "Audited the site with Lighthouse and used the findings to improve performance and the overall user experience.",
    ],
    tools: ["MongoDB", "Lighthouse", "Web security"],
  },
];
