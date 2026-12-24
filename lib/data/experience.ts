import type { Experience } from "@/types/experience";

export const experiences: Experience[] = [
    {
        id: "agentfutmx",
        role: "Software Developer",
        company: "Agentfutmx",
        type: "Remote",
        period: "October 2026 to Present",
        summary:
            "I took over a live application built with C# and ASP.NET Core MVC. I'm responsible for keeping it reliable, improving its performance and building on what's already there.",
        highlights: [
            "Trace and fix production issues across controllers, services and views in code I didn't originally write.",
            "Build new features and improve existing ones without breaking what people already use.",
            "Follow the project's MVC structure and conventions so changes stay consistent.",
            "Ship changes with Git in small, reviewable steps.",
        ],
        technologies: ["C#", "ASP.NET Core MVC", "MongoDB", "Git"],
    },
    {
        id: "sellora",
        role: "Full Stack Developer",
        company: "Sellora",
        type: "Personal Project",
        period: "March 2026 to July 2026",
        summary:
            "A platform where each business runs its own online store. I built it full stack.",
        highlights: [
            "Kept every store's data isolated with Row Level Security in Supabase.",
            "Built the dashboard and public storefronts, with orders arriving through WhatsApp.",
            "Handled sign in and sessions with Supabase Auth.",
        ],
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    },
    {
        id: "auth-system",
        role: "Backend Developer",
        company: "Authentication System",
        type: "Personal Project",
        period: "August 2026 to September 2026",
        summary:
            "An end to end authentication system built from scratch with Node.js and Express.js to understand how secure sign in works beyond using a ready made service.",
        highlights: [
            "Built sign up and sign in flows with input validation and clear error responses.",
            "Hashed passwords before storage so plain text credentials are never saved.",
            "Issued and verified JWT tokens to keep users signed in across requests.",
            "Added authorization middleware to protect routes and restrict access by user role.",
            "Applied rate limiting to slow down brute force attempts on sensitive endpoints.",
        ],
        technologies: ["Node.js", "Express.js", "JWT"],
    },
];