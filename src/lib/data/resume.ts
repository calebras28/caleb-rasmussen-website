import type { Education, Experience } from "@/types/content";

/** Work experience, newest first. */
export const experiences: Experience[] = [
  {
    role: "Data Engineer",
    company: "BYU OIT",
    location: "Provo, UT",
    startDate: "2026-04-01",
    endDate: null,
    current: true,
    description:
      "Build and maintain ETL data pipelines across the university's core systems.",
    highlights: [
      "Keep 100+ production ETL pipelines running across 10+ university systems, including Finance, Admissions and Canvas, serving students, faculty, staff and parents.",
      "Built 10+ new ETL pipelines in Informatica and SQL, and write the documentation that keeps them maintainable.",
      "Cut runtime by about 50% on several existing pipelines by rewriting SQL queries and transformation logic.",
      "Created validation checks that catch nulls, duplicates and mismatched keys before bad data reaches downstream systems.",
      "Moved data from Workday to AssetWorks, working directly with the AssetWorks team that maintains facilities data.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Shownspace",
    location: "Provo, UT",
    startDate: "2026-01-01",
    endDate: "2026-04-30",
    current: false,
    description:
      "Built real-time sports analytics infrastructure for Ultimate Frisbee data.",
    highlights: [
      "Built a real-time Python pipeline on sports data APIs, load-tested with historical data at 120,000+ plays per hour.",
      "Deployed a polling worker that recalculates 10+ advanced metrics every 3 seconds, keeping live game stats current.",
      "Connected machine learning models to the live pipeline to estimate completion and win probability on every throw.",
      "Designed the relational PostgreSQL data model behind the platform's live analytics.",
    ],
  },
  {
    role: "Founder and Director",
    company: "Camp Caleb",
    location: "Moorpark, CA",
    startDate: "2019-09-01",
    endDate: "2023-08-31",
    current: false,
    description:
      "Founded and ran a youth camp business for four years.",
    highlights: [
      "Founded a youth camp business and grew it every year, reaching 20+ campers with a staff of 2.",
      "Kept the business profitable by managing pricing, budgeting, expenses and client relationships.",
    ],
  },
];

/** Education history, newest first. */
export const education: Education[] = [
  {
    school: "Brigham Young University",
    degree: "B.S. Applied Computational Mathematics",
    field: "Computer Science emphasis",
    location: "Provo, UT",
    startDate: "2025-09-01",
    endDate: "2028-12-31",
    current: true,
    description:
      "Emphasis in computer science. Expected graduation December 2028.",
    highlights: [
      "GPA: 3.89",
      "Academic Scholarship: half-tuition four-year scholarship",
      "Organizations: AI in Business Club, AI Association",
      "Relevant coursework: Linear Algebra, Multivariable Calculus, Differential Equations, Statistics, Mathematical Programming (Python), Computational Linear Algebra",
    ],
  },
];

/** Leadership, volunteering, and activities for the resume page. */
export const activities = [
  {
    title: "Full-Time Church Representative",
    organization: "The Church of Jesus Christ of Latter-day Saints",
    period: "2023 — 2025",
    description:
      "Served in Iquitos, Peru. Achieved fluency in Spanish, led and trained groups of 30+ volunteers, and served the community through service projects and free English classes.",
  },
  {
    title: "Academic Scholarship",
    organization: "Brigham Young University",
    period: "2025 — 2028",
    description:
      "Awarded a half-tuition, four-year academic scholarship while maintaining a 3.89 GPA.",
  },
  {
    title: "AI in Business Club & AI Association",
    organization: "Brigham Young University",
    period: "2025 — Present",
    description:
      "Active member of BYU's AI in Business Club and AI Association.",
  },
];
