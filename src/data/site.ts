import zapify from "@/assets/zapify.png";
import salesforce from "@/assets/salesforce.png";
import todo from "@/assets/todo.png";
import typing from "@/assets/typing.png";
import todo2 from "@/assets/personaltodo.png";
import weather from "@/assets/weather.png";
import portfolio from "@/assets/portfolio.png";
import clubio from "@/assets/club.png";
import convox from "@/assets/convox.png";
import urbannest from "@/assets/urbannest.png";
import roomease from "@/assets/roomease.png";
import foodloop from "@/assets/foodloop.png";

export const EMAIL = "devendhraalathur@gmail.com";
export const GITHUB = "https://github.com/devendhra";
export const LINKEDIN = "https://www.linkedin.com/in/devendhra";
export const LEETCODE = "https://leetcode.com/u/Devendhra/";
export const RESUME = "/resume1.pdf";

export const triggerResumeDownload = () => {
  const link = document.createElement("a");
  link.href = RESUME;
  link.download = "Devendhra_A_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export interface Certification {
  title: string;
  badge: string;
  description: string;
  certificateUrl: string;
}

export const certifications: Certification[] = [
  {
    title: "NPTEL Python for Data Science",
    badge: "Score: 66%",
    description: "Certified in Python programming and analytical workflows for data science applications.",
    certificateUrl: "/certificates/Nptel_Python.pdf",
  },
  {
    title: "Typewriting High Speed",
    badge: "Second Class",
    description: "Certified in high-speed, high-accuracy touch typewriting.",
    certificateUrl: "/certificates/typewriting.pdf",
  },
  {
    title: "School First (12th Grade)",
    badge: "Score: 88%",
    description: "Secured first rank in the school with outstanding academic performance.",
    certificateUrl: "/certificates/12th_Marksheet.pdf",
  },
];

export type ProjectCategory = "fullstack" | "frontend";

export interface Project {
  name: string;
  description: string;
  highlights?: string[];
  tech: string[];
  live: string;
  github: string;
  image: string;
  category: ProjectCategory;
}

export const projects: Project[] = [
  {
    name: "FoodLoop – Food Waste Redistribution Platform",
    description:
      "Full-stack platform connecting surplus food donors with admin-verified NGOs through role-based Donor, NGO, and Admin dashboards, atomic donation claiming, 6-digit OTP handovers, and GeoJSON 'Near Me' map search.",
    highlights: [
      "Role-based Donor, NGO & Admin guards with Auth.js v5 (OAuth + bcrypt) enforced across routes and server APIs.",
      "Shared request state machine (requested → accepted → picked up → completed) with atomic findOneAndUpdate claiming & 6-digit OTP handover.",
      "2dsphere GeoJSON 'Near Me' search with React Leaflet map/list views, lazy expiry, Zod schemas, TanStack Query, and Recharts impact stats.",
    ],
    tech: [
      "Next.js 16",
      "TypeScript",
      "MongoDB",
      "Auth.js v5",
      "TanStack Query",
      "React Leaflet",
      "Zod",
      "Tailwind CSS",
    ],
    live: "https://foodloop-virid.vercel.app/",
    github: "https://github.com/devendhra/FoodLoop",
    image: foodloop,
    category: "fullstack",
  },
  {
    name: "Zapify – Luxury Electronics E-Commerce",
    description: "A premium e-commerce storefront for luxury gadgets with smooth interactions and performance-focused design.",
    tech: ["React", "Vite", "TypeScript", "Tailwind"],
    live: "https://zapify-sigma.vercel.app/",
    github: "https://github.com/devendhra/zapify.git",
    image: zapify,
    category: "frontend",
  },
  {
    name: "Club IO – Event Management Platform",
    description: "Event management SaaS for clubs with QR-based check-ins, registrations and real-time updates.",
    tech: ["Next.js", "TypeScript", "Supabase", "Zustand", "React Query"],
    live: "https://club-fawn-mu.vercel.app/events",
    github: "https://github.com/devendhra/club",
    image: clubio,
    category: "fullstack",
  },
  {
    name: "RoomEase – Hotel Booking & Management",
    description: "Booking and operations dashboard with role-based workflows for guests, front-desk staff and admins.",
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL", "Next.js"],
    live: "https://roomease-hotel.vercel.app/",
    github: "https://github.com/devendhra/roomease-hotel.git",
    image: roomease,
    category: "fullstack",
  },
  {
    name: "Urban Nest – Real Estate Platform",
    description: "Full-stack property platform with secure auth, listing management and direct owner communication.",
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://urban-nest-brown.vercel.app/",
    github: "https://github.com/devendhra/urban-nest",
    image: urbannest,
    category: "fullstack",
  },
  {
    name: "Convox – Real-Time Chat",
    description: "Real-time chat with authentication and live messaging powered by Supabase.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    live: "https://convox-kappa.vercel.app/",
    github: "https://github.com/devendhra/convox",
    image: convox,
    category: "fullstack",
  },
  {
    name: "AI-Powered To-Do App",
    description: "Clean task manager with AI-assisted features for better productivity.",
    tech: ["HTML", "Tailwind", "JavaScript", "AI API"],
    live: "https://to-do-app-manager-virid.vercel.app/",
    github: "https://github.com/devendhra/to-do-app.git",
    image: todo,
    category: "frontend",
  },
  {
    name: "Task Manager Application",
    description: "Task management with priorities, categories and local storage persistence.",
    tech: ["React", "Context API", "CSS-in-JS"],
    live: "https://task-manager-self-seven.vercel.app/",
    github: "https://github.com/devendhra/TaskManager",
    image: todo2,
    category: "frontend",
  },
  {
    name: "Skywatcher's Companion",
    description: "Real-time weather app with hourly updates and location-based tracking.",
    tech: ["React", "Tailwind", "Rapid API"],
    live: "https://weather-management-virid.vercel.app/",
    github: "https://github.com/devendhra/Weather-App",
    image: weather,
    category: "frontend",
  },
  {
    name: "Typing Speed Test",
    description: "Typing test with real-time WPM calculation, countdown timer and generated words.",
    tech: ["HTML", "Tailwind", "JavaScript"],
    live: "https://typingtestapplication.vercel.app/",
    github: "https://github.com/devendhra/Typingtest.git",
    image: typing,
    category: "frontend",
  },
  {
    name: "Salesforce Landing Page Clone",
    description: "Responsive, mobile-first clone of Salesforce's landing page with smooth hover effects.",
    tech: ["HTML", "Tailwind", "JavaScript"],
    live: "https://salesforceclone-one.vercel.app/",
    github: "https://github.com/devendhra/Salesforceclone-html-tailwindcss.git",
    image: salesforce,
    category: "frontend",
  },
  {
    name: "Personal Portfolio (v1)",
    description: "Earlier portfolio site showcasing projects, skills and experience.",
    tech: ["React", "Next.js", "Tailwind"],
    live: "https://portfolio-1-theta-lake.vercel.app/",
    github: "https://github.com/devendhra/portfolio-1",
    image: portfolio,
    category: "frontend",
  },
];
