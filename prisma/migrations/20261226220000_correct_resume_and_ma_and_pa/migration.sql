-- Match the site to the current resume: GPA, graduation date, emphasis, experience, Ma and Pa's real status.
UPDATE "Education" SET
  "endDate" = TIMESTAMP '2028-12-31 00:00:00',
  "field" = 'Computer Science emphasis',
  "description" = 'Emphasis in computer science. Expected graduation December 2028.',
  "highlights" = array_replace("highlights", 'GPA: 4.00', 'GPA: 3.89'),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "school" = 'Brigham Young University';

UPDATE "Experience" SET
  "highlights" = ARRAY[
    'Keep 100+ production ETL pipelines running across 10+ university systems, including Finance, Admissions and Canvas, serving students, faculty, staff and parents.',
    'Built 10+ new ETL pipelines in Informatica and SQL, and write the documentation that keeps them maintainable.',
    'Cut runtime by about 50% on several existing pipelines by rewriting SQL queries and transformation logic.',
    'Created validation checks that catch nulls, duplicates and mismatched keys before bad data reaches downstream systems.',
    'Moved data from Workday to AssetWorks, working directly with the AssetWorks team that maintains facilities data.'
  ]::TEXT[],
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "company" = 'BYU OIT';

UPDATE "Experience" SET
  "highlights" = ARRAY[
    'Built a real-time Python pipeline on sports data APIs, load-tested with historical data at 120,000+ plays per hour.',
    'Deployed a polling worker that recalculates 10+ advanced metrics every 3 seconds, keeping live game stats current.',
    'Connected machine learning models to the live pipeline to estimate completion and win probability on every throw.',
    'Designed the relational PostgreSQL data model behind the platform''s live analytics.'
  ]::TEXT[],
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "company" = 'Shownspace';

UPDATE "Experience" SET
  "company" = 'Camp Caleb',
  "role" = 'Founder and Director',
  "description" = 'Founded and ran a youth camp business for four years.',
  "highlights" = ARRAY[
    'Founded a youth camp business and grew it every year, reaching 20+ campers with a staff of 2.',
    'Kept the business profitable by managing pricing, budgeting, expenses and client relationships.'
  ]::TEXT[],
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "company" = 'Self Run';

UPDATE "Project" SET
  "summary" = 'A mobile app, now a working front-end prototype, that helps local businesses stand out in a market dominated by large corporations.',
  "description" = 'Ma and Pa is a mobile app in development that gives small, local ("mom and pop") businesses a place to be discovered in a market crowded by huge corporations. Today it is a front-end prototype with sample data; a real database and sign-in come next.',
  "features" = array_replace(array_replace("features",
    'Native iOS experience built with React Native and Expo', 'Mobile app built with React Native and Expo'),
    'Supabase-backed data and authentication', 'Owner stories, search, a map, and recommendations'),
  "architecture" = 'React Native (Expo) front end written in TypeScript, with sample data stored in the app. No backend yet.',
  "whatILearned" = 'Building a mobile front end with React Native and Expo, from navigation and screens to saving data on the device.',
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'ma-and-pa-app';

DELETE FROM "ProjectTechnology"
WHERE "projectId" = (SELECT "id" FROM "Project" WHERE "slug" = 'ma-and-pa-app')
  AND "technologyId" = (SELECT "id" FROM "Technology" WHERE "name" = 'Supabase');

UPDATE "NowItem" SET
  "description" = 'Building a mobile app that helps local businesses stand out against large corporations, with React Native and Expo. Currently a front-end prototype.',
  "technologies" = array_remove("technologies", 'Supabase'),
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "title" = 'Ma and Pa App';

UPDATE "NowItem" SET
  "description" = 'Studying applied math with an emphasis in computer science, building on linear algebra, statistics, and data structures.',
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "title" = 'Applied Computational Mathematics @ BYU';

UPDATE "ResumeSkill" SET "level" = 2 WHERE "name" = 'XGBoost';
