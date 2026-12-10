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
      "A full-stack iOS app that helps local businesses stand out in a market dominated by large corporations.",
    description:
      "Ma and Pa is a full-stack iOS application built to give small, local (\"mom and pop\") businesses a place to be discovered in a market crowded by huge corporations. It focuses on a clean mobile experience backed by a real database and authentication.",
    problem:
      "Local businesses struggle to get visibility next to big-budget national brands, and existing platforms aren't built to highlight what makes them special.",
    solution:
      "A mobile-first app that surfaces local businesses to nearby users, giving small shops a simple way to build a presence and reach customers.",
    features: [
      "Native iOS experience built with React Native and Expo",
      "Business profiles for local shops",
      "Supabase-backed data and authentication",
      "Mobile-first, responsive UI",
    ],
    architecture:
      "React Native (Expo) client with a Supabase backend (PostgreSQL, auth, and storage), written end-to-end in TypeScript.",
    whatILearned:
      "Building for mobile end-to-end — from data modeling in Supabase to native UI patterns and app distribution with Expo.",
    challenges: null,
    futureImprovements: null,
    category: "MOBILE",
    status: "IN_DEVELOPMENT",
    githubUrl: null,
    liveUrl: null,
    coverImage: null,
    featured: true,
    order: 1,
    date: "2026-05-01",
    technologies: ["TypeScript", "React Native", "Expo", "Supabase"],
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
];
