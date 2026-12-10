-- Ensure Ma and Pa App is a portfolio project and remove the obsolete tracker from Now.
DELETE FROM "Project"
WHERE "slug" = 'ai-internship-tracker';

DELETE FROM "NowItem"
WHERE lower(trim("title")) = 'ai internship tracker';

INSERT INTO "Technology" ("id", "name", "createdAt")
VALUES
  ('tech_ma_pa_typescript_20261210', 'TypeScript', CURRENT_TIMESTAMP),
  ('tech_ma_pa_react_native_20261210', 'React Native', CURRENT_TIMESTAMP),
  ('tech_ma_pa_expo_20261210', 'Expo', CURRENT_TIMESTAMP),
  ('tech_ma_pa_supabase_20261210', 'Supabase', CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "Project" (
  "id", "slug", "title", "summary", "description", "problem", "solution",
  "features", "architecture", "whatILearned", "challenges", "futureImprovements",
  "category", "status", "githubUrl", "liveUrl", "coverImage", "featured",
  "order", "date", "createdAt", "updatedAt"
)
VALUES (
  'project_ma_and_pa_app_20261210_corrected',
  'ma-and-pa-app',
  'Ma and Pa App',
  'A full-stack iOS app that helps local businesses stand out in a market dominated by large corporations.',
  'Ma and Pa is a full-stack iOS application built to give small, local ("mom and pop") businesses a place to be discovered in a market crowded by huge corporations. It focuses on a clean mobile experience backed by a real database and authentication.',
  'Local businesses struggle to get visibility next to big-budget national brands, and existing platforms aren''t built to highlight what makes them special.',
  'A mobile-first app that surfaces local businesses to nearby users, giving small shops a simple way to build a presence and reach customers.',
  ARRAY[
    'Native iOS experience built with React Native and Expo',
    'Business profiles for local shops',
    'Supabase-backed data and authentication',
    'Mobile-first, responsive UI'
  ]::TEXT[],
  'React Native (Expo) client with a Supabase backend (PostgreSQL, auth, and storage), written end-to-end in TypeScript.',
  'Building for mobile end-to-end — from data modeling in Supabase to native UI patterns and app distribution with Expo.',
  NULL,
  NULL,
  'MOBILE'::"ProjectCategory",
  'IN_DEVELOPMENT'::"ProjectStatus",
  NULL,
  NULL,
  NULL,
  TRUE,
  1,
  TIMESTAMP '2026-05-01 00:00:00',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
)
ON CONFLICT ("slug") DO UPDATE SET
  "title" = EXCLUDED."title",
  "summary" = EXCLUDED."summary",
  "description" = EXCLUDED."description",
  "problem" = EXCLUDED."problem",
  "solution" = EXCLUDED."solution",
  "features" = EXCLUDED."features",
  "architecture" = EXCLUDED."architecture",
  "whatILearned" = EXCLUDED."whatILearned",
  "challenges" = EXCLUDED."challenges",
  "futureImprovements" = EXCLUDED."futureImprovements",
  "category" = EXCLUDED."category",
  "status" = EXCLUDED."status",
  "githubUrl" = EXCLUDED."githubUrl",
  "liveUrl" = EXCLUDED."liveUrl",
  "coverImage" = EXCLUDED."coverImage",
  "featured" = EXCLUDED."featured",
  "order" = EXCLUDED."order",
  "date" = EXCLUDED."date",
  "updatedAt" = CURRENT_TIMESTAMP;

DELETE FROM "ProjectTechnology"
WHERE "projectId" = (SELECT "id" FROM "Project" WHERE "slug" = 'ma-and-pa-app');

INSERT INTO "ProjectTechnology" ("projectId", "technologyId")
SELECT project."id", technology."id"
FROM "Project" AS project
JOIN "Technology" AS technology
  ON technology."name" IN ('TypeScript', 'React Native', 'Expo', 'Supabase')
WHERE project."slug" = 'ma-and-pa-app';
