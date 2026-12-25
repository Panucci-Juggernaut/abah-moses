import type { Project } from "@/types/project";
import { GITHUB_URL } from ".";

// Sourced from the public repositories at https://github.com/Argent14.

export const projects: Project[] = [
  {
    title: "Credit Risk Optimization Engine",
    body: "Fintech-style engine that scores default probability, estimates expected loss and recommends whether to increase, maintain or reduce credit exposure.",
    tools: ["Power BI", "Power Query", "DAX"],
    year: "2026",
    href: `${GITHUB_URL}/credit-risk-optimization-engine`,
    featured: true,
  },
  {
    title: "Customer Intelligence Dashboard",
    body: "Executive dashboard segmenting customers (VIP, Growth, At Risk, Low Value) and analysing churn risk and revenue drivers.",
    tools: ["Power BI", "DAX", "Data Modeling"],
    year: "2026",
    href: `${GITHUB_URL}/customer-intelligence-dashboard`,
    featured: true,
  },
  {
    title: "Retail Revenue Leakage Analysis",
    body: "Uncovers where profit is lost to discounts, returns and unprofitable products and customers, with strategic recommendations.",
    tools: ["Power BI", "DAX"],
    year: "2026",
    href: `${GITHUB_URL}/Retail-Revenue-Leakage-Analysis`,
  },
  {
    title: "The Hidden Cost of Waiting",
    body: "Time-to-value analysis quantifying how fulfillment delays erode the real value of revenue and drive up return rates.",
    tools: ["SQL", "CTEs", "Window Functions"],
    year: "2026",
    href: `${GITHUB_URL}/The-Hidden-Cost-of-Waiting-Time-to-Value-Analysis`,
  },
  {
    title: "Customer Churn Analysis",
    body: "Telecom churn dashboard covering churn drivers, cohort churn and revenue lost from churned customers.",
    tools: ["Power BI", "SQL", "DAX"],
    year: "2025",
    href: `${GITHUB_URL}/Customer_Churn_Analyis`,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
