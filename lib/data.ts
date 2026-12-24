import { AboutCardText, SocialLink } from '@/types';
import {  Brain, Blocks, ScanSearch, BookOpen, Mail } from "lucide-react";
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

export const aboutCardText: AboutCardText[] = [
  {
    icon: Brain,
    title: 'Think Deeply',
    desc: 'Understanding before implementation.'
  }, {
    icon: Blocks,
    title: 'Build Intentionally',
    desc: 'Structure over shortcuts'
}, {
    icon: ScanSearch,
    title: 'Secure by default',
    desc: "Access control isn't an afterthought"
}, {
    icon: BookOpen,
    title: 'Keep growing',
    desc: 'Every project teaches the next one.'
  }
]

export const socialLinks: SocialLink[] = [
  { icon: SiGithub, href: "https://github.com/abdulganiy-ibrahim", label: "GitHub", color: "181717" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/abdulganiy-ibrahim-04339840a", label: "LinkedIn", color: "0077B5" },
  { icon: Mail, href: "mailto:abdulganiyibrahim.dev@gmail.com", label: "Email", color: "000000" },
];