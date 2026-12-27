-- Cover images for the Projects page.
UPDATE "Project" SET "coverImage" = '/projects/ma-and-pa-cover.png', "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'ma-and-pa-app';

UPDATE "Project" SET "coverImage" = '/projects/internship-job-pipeline.png', "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'internship-job-pipeline';
