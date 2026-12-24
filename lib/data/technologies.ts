import { Technology } from "@/types";
import { TbBrandCSharp } from 'react-icons/tb';
import {
    SiDotnet, SiMongodb, SiPostgresql, SiSupabase, SiNodedotjs, SiExpress, SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiGit, SiPostman, SiVercel, SiRender
} from 'react-icons/si';

export const skills: Technology[] = [
    {
        icon: TbBrandCSharp, name: 'C#', color: '#512BD4', category: 'backend'
    }, {
        icon: SiDotnet, name: 'ASP.NET Core', color: '#512BD4', category: 'backend'
    }, {
        icon: SiDotnet, name: 'Entity Framework Core', color: '#512BD4', category: 'backend'
    }, {
        icon: SiDotnet, name: 'LINQ', color: '#512BD4', category: 'backend'
    }, {
        icon: SiMongodb, name: 'MongoDB', color: '#47A248', category: 'backend'
    }, {
        icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1', category: 'backend'
    }, {
        icon: SiSupabase, name: 'Supabase', color: '#3ECF8E', category: 'backend'
    }, {
        icon: SiNodedotjs, name: 'NodeJS', color: '#5FA04E', category: 'backend'
    }, {
        icon: SiExpress, name: 'Express.js', color: '#0A0A0A', category: 'backend'
    }, {
        icon: SiNextdotjs, name: 'Next.js', color: '#000000', category: 'frontend'
    }, {
        icon: SiReact, name: 'React.js', color: '#61DAFB', category: 'frontend'
    }, {
        icon: SiTypescript, name: 'TypeScript', color: '#3178C6', category: 'frontend'
    }, {
        icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E', category: 'frontend'
    }, {
        icon: SiTailwindcss, name: 'TailwindCSS', color: '#06B6D4', category: 'frontend'
    }, {
        icon: SiGit, name: 'Git', color: '#F03C2E', category: 'tool'
    }, {
        icon: SiPostman, name: 'Postman', color: '#FF6C37', category: 'tool'
    }, {
        icon: SiVercel, name: 'Vercel', color: '#000000', category: 'tool'
    }, {
        icon: SiRender, name: 'Render', color: '#000000', category: 'tool'
    }
]