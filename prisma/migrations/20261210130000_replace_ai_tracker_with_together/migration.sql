-- Replace the AI Internship Tracker portfolio entry with Together Wedding Planner.
-- Cascading foreign keys remove the superseded project's technology and image rows.
DELETE FROM "Project"
WHERE "slug" IN ('ai-internship-tracker', 'together-wedding-planner');

INSERT INTO "Technology" ("id", "name", "createdAt")
VALUES
  ('tech_together_react_20261210', 'React', CURRENT_TIMESTAMP),
  ('tech_together_nextjs_20261210', 'Next.js', CURRENT_TIMESTAMP),
  ('tech_together_typescript_20261210', 'TypeScript', CURRENT_TIMESTAMP),
  ('tech_together_supabase_20261210', 'Supabase', CURRENT_TIMESTAMP),
  ('tech_together_claude_20261210', 'Claude API', CURRENT_TIMESTAMP),
  ('tech_together_vercel_20261210', 'Vercel', CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "Project" (
  "id", "slug", "title", "summary", "description", "problem", "solution",
  "features", "architecture", "whatILearned", "challenges", "futureImprovements",
  "category", "status", "githubUrl", "liveUrl", "coverImage", "featured",
  "order", "date", "createdAt", "updatedAt"
)
VALUES (
  'project_together_wedding_planner_20261210',
  'together-wedding-planner',
  'Together Wedding Planner',
  'A shared wedding-planning app for couples and their helpers, bringing RSVPs, budget, tasks, calendar, and vendor email into one plan.',
  'Led a three-person hackathon team to build Together, a collaborative wedding-planning app for couples and the people helping them. Built with Next.js, React, TypeScript, and Supabase, it brings guest-list RSVPs with QR codes, budget tracking, tasks, a shared calendar, role-based access, a Claude-powered AI planner, and a dedicated wedding email inbox into one shared plan. Deployed on Vercel and used by me and others while planning weddings.',
  'Wedding plans often get split across notebooks, inboxes, and text threads, making it hard for couples and their helpers to stay aligned on guests, tasks, budget, and the schedule.',
  'Together gives each wedding one shared plan with individual accounts and roles for the couple and their helpers, so everyone can see and update the parts they are responsible for.',
  ARRAY[
    'Shared wedding plan with role-based access for couples and helpers',
    'Guest list and RSVP tracking with QR codes',
    'Budget tracking, tasks, and a shared calendar',
    'Claude-powered AI planning assistant (Piper)',
    'Dedicated wedding email inbox for vendor communications'
  ]::TEXT[],
  'Next.js and React frontend in TypeScript, Supabase for application data and authentication, and the Claude API for the AI planning assistant; deployed on Vercel.',
  NULL,
  NULL,
  NULL,
  'FULLSTACK'::"ProjectCategory",
  'DEPLOYED'::"ProjectStatus",
  NULL,
  'https://togetherwed.com',
  '/projects/together-wedding-planner.png',
  TRUE,
  2,
  TIMESTAMP '2026-12-10 00:00:00',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);

INSERT INTO "ProjectTechnology" ("projectId", "technologyId")
SELECT
  'project_together_wedding_planner_20261210',
  "Technology"."id"
FROM "Technology"
WHERE "Technology"."name" IN ('React', 'Next.js', 'TypeScript', 'Supabase', 'Claude API', 'Vercel');
