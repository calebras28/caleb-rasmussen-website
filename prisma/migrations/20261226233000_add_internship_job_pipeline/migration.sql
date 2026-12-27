-- Add the Internship Job Pipeline to the portfolio.
INSERT INTO "Technology" ("id", "name", "createdAt")
VALUES
  ('tech_job_pipeline_python_20261226', 'Python', CURRENT_TIMESTAMP),
  ('tech_job_pipeline_sqlite_20261226', 'SQLite', CURRENT_TIMESTAMP),
  ('tech_job_pipeline_playwright_20261226', 'Playwright', CURRENT_TIMESTAMP),
  ('tech_job_pipeline_claude_20261226', 'Claude', CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "Project" (
  "id", "slug", "title", "summary", "description", "problem", "solution",
  "features", "architecture", "category", "status", "featured", "order", "date", "createdAt", "updatedAt"
)
VALUES (
  'project_internship_job_pipeline_20261226',
  'internship-job-pipeline',
  'Internship Job Pipeline',
  'A Python pipeline that has collected 20,000+ job postings from 3,400+ companies and ranks matches with an LLM.',
  'An automated pipeline that gathers internship postings from public listings and job-board APIs, stores them in one database, and uses an LLM to rank how well each one fits. It runs every day and reports new matches on a dashboard.',
  'Internship postings are spread across thousands of company job boards, so finding the few that fit means checking the same sites over and over.',
  'One daily run collects the postings, merges duplicates, filters by role and location, and ranks what is left, so the best matches are in one place each morning.',
  ARRAY[
    'Collects postings from public listings and the Greenhouse, Lever, and Ashby job boards',
    'Merges duplicate postings from different sources',
    'Ranks each match with an LLM and a one-line reason',
    'Reports new matches on a daily dashboard'
  ]::TEXT[],
  'Python with SQLite for storage, Playwright for reading postings that need a browser, and Claude for ranking. A scheduled job runs it every morning.',
  'AI'::"ProjectCategory",
  'DEPLOYED'::"ProjectStatus",
  FALSE,
  3,
  TIMESTAMP '2026-12-18 00:00:00',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
)
ON CONFLICT ("slug") DO NOTHING;

INSERT INTO "ProjectTechnology" ("projectId", "technologyId")
SELECT project."id", technology."id"
FROM "Project" AS project
JOIN "Technology" AS technology
  ON technology."name" IN ('Python', 'SQLite', 'Playwright', 'Claude')
WHERE project."slug" = 'internship-job-pipeline'
ON CONFLICT DO NOTHING;
