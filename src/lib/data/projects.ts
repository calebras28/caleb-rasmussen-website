import type { Project } from "@/types/content";

/**
 * Personal projects. Add screenshots, GitHub, and live-demo links as they
 * become available — the shape maps 1:1 to the Prisma `Project` model.
 */
export const projects: Project[] = [
  {
    slug: "ma-and-pa-app",
    title: "Ma and Pa App",
    summary:
      "A mobile app, now a working front-end prototype, that helps local businesses stand out in a market dominated by large corporations.",
    description:
      "Ma and Pa is a mobile app in development that gives small, local (\"mom and pop\") businesses a place to be discovered in a market crowded by huge corporations. Today it is a front-end prototype with sample data; a real database and sign-in come next.",
    problem:
      "Local businesses struggle to get visibility next to big-budget national brands, and existing platforms aren't built to highlight what makes them special.",
    solution:
      "A mobile-first app that surfaces local businesses to nearby users, giving small shops a simple way to build a presence and reach customers.",
    features: [
      "Mobile app built with React Native and Expo",
      "Business profiles for local shops",
      "Owner stories, search, a map, and recommendations",
      "Mobile-first, responsive UI",
    ],
    architecture:
      "React Native (Expo) front end written in TypeScript, with sample data stored in the app. No backend yet.",
    whatILearned:
      "Building a mobile front end with React Native and Expo, from navigation and screens to saving data on the device.",
    challenges: null,
    futureImprovements: null,
    category: "MOBILE",
    status: "IN_DEVELOPMENT",
    githubUrl: null,
    liveUrl: null,
    coverImage: "/projects/ma-and-pa-cover.png",
    featured: true,
    order: 1,
    date: "2026-05-01",
    technologies: ["TypeScript", "React Native", "Expo"],
    images: [],
  },
  {
    slug: "together-wedding-planner",
    title: "Together Wedding Planner",
    summary:
      "A shared wedding-planning app for couples and their helpers, bringing RSVPs, budget, tasks, calendar, and vendor email into one plan.",
    description:
      "Led a three-person hackathon team to build Together, a collaborative wedding-planning app for couples and the people helping them. Built with Next.js, React, TypeScript, and Supabase, it brings guest-list RSVPs with QR codes, budget tracking, tasks, a shared calendar, role-based access, a Claude-powered AI planner, and a dedicated wedding email inbox into one shared plan. Deployed on Vercel and used by me and others while planning weddings.",
    problem:
      "Wedding plans often get split across notebooks, inboxes, and text threads, making it hard for couples and their helpers to stay aligned on guests, tasks, budget, and the schedule.",
    solution:
      "Together gives each wedding one shared plan with individual accounts and roles for the couple and their helpers, so everyone can see and update the parts they are responsible for.",
    features: [
      "Shared wedding plan with role-based access for couples and helpers",
      "Guest list and RSVP tracking with QR codes",
      "Budget tracking, tasks, and a shared calendar",
      "Claude-powered AI planning assistant (Piper)",
      "Dedicated wedding email inbox for vendor communications",
    ],
    architecture:
      "Next.js and React frontend in TypeScript, Supabase for application data and authentication, and the Claude API for the AI planning assistant; deployed on Vercel.",
    whatILearned: null,
    challenges: null,
    futureImprovements: null,
    category: "FULLSTACK",
    status: "DEPLOYED",
    githubUrl: null,
    liveUrl: "https://togetherwed.com",
    coverImage: "/projects/together-wedding-planner.png",
    featured: true,
    order: 2,
    date: "2026-12-10",
    technologies: ["React", "Next.js", "TypeScript", "Supabase", "Claude API", "Vercel"],
    images: [],
  },
  {
    slug: "internship-job-pipeline",
    title: "Internship Job Pipeline",
    summary:
      "A Python pipeline that has collected 20,000+ job postings from 3,400+ companies and ranks matches with an LLM.",
    description:
      "An automated pipeline that gathers internship postings from public listings and job-board APIs, stores them in one database, and uses an LLM to rank how well each one fits. It runs every day and reports new matches on a dashboard.",
    problem:
      "Internship postings are spread across thousands of company job boards, so finding the few that fit means checking the same sites over and over.",
    solution:
      "One daily run collects the postings, merges duplicates, filters by role and location, and ranks what is left, so the best matches are in one place each morning.",
    features: [
      "Collects postings from public listings and the Greenhouse, Lever, and Ashby job boards",
      "Merges duplicate postings from different sources",
      "Ranks each match with an LLM and a one-line reason",
      "Reports new matches on a daily dashboard",
    ],
    architecture:
      "Python with SQLite for storage, Playwright for reading postings that need a browser, and Claude for ranking. A scheduled job runs it every morning.",
    whatILearned: null,
    challenges: null,
    futureImprovements: null,
    category: "AI",
    status: "DEPLOYED",
    githubUrl: null,
    liveUrl: null,
    coverImage: "/projects/internship-job-pipeline.png",
    featured: false,
    order: 3,
    date: "2026-12-18",
    technologies: ["Python", "SQLite", "Playwright", "Claude"],
    images: [],
  },
];
