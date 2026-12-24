import { FaGithub, FaLinkedin } from "react-icons/fa"
import { ImMail4 } from "react-icons/im"
import { IoLogoWhatsapp } from "react-icons/io"
import { MdAccessibilityNew, MdAutoAwesome, MdBugReport, MdChecklist, MdDevices, MdSpeed, MdSyncAlt, MdTranslate } from "react-icons/md"
import { SiCloudflare, SiCss3, SiGit, SiGraphql, SiHtml5, SiJavascript, SiNextdotjs, SiReact, SiRedux, SiShadcnui, SiTailwindcss, SiTypescript } from "react-icons/si"
import {
  MdBuild,
  MdCode,
  MdComputer,
  MdDescription,
  MdFactCheck,
  MdLaptop,
  MdMemory,
  MdRouter,
  MdSearch,
  MdSupportAgent,
  MdWifi,
} from 'react-icons/md';

import type { ExperienceProps, SkillGroupProps, WorkProps } from "@/types"
import { CONTACT } from "./site"

export { SITE, CONTACT } from "./site"

export const NavItems = [
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
]

export const Hero = {
    headline: 'SaaS Product Support & Software Implementation',
    location: 'Alexandria, Egypt',
    availability: 'Open to relocation and remote work',
    pitch: 'I work with software products, business workflows and application testing. My experience combines a computer science background with 3 years of professional work on digital products for businesses in Egypt, France and the UAE.',
    proofs: [
        'Experience across production web applications and client projects.',
        'Business requirements, workflow validation and product testing.',
        'Technical understanding of web applications and REST APIs.',
    ],
}

export const Work: WorkProps[] = [
    {
        name: 'Elevent',
        featured: true,
        tagline: 'Live event-operations platform ·  Web Application Specialist',
        description: 'One platform for the whole vendor lifecycle at UAE and GCC events: onboarding and document checks, contracts, on-site operations, POS sales, reconciliation and payouts.',
        caseStudy: '/work/elevent',
        link: 'https://elevent.ae/',
        img: { src: '/elevent-site.jpg', width: 720, height: 405 },
        techs: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'FastAPI', 'PostgreSQL', 'Cloudflare'],
    },
    {
        name: 'MedicaProf',
        tagline: 'Production healthcare platform · Frontend developer',
        description: 'Appointment scheduling and analytics dashboards for patients and doctors.',
        link: 'https://medicaprof.com/en',
        img: { src: '/medicaprof-site.jpg', width: 720, height: 405 },
        techs: ['Next.js', 'TypeScript', 'Tailwind CSS', 'HeroUI', 'FullCalendar', 'ECharts'],
    },
]

// Live demo URLs of the open-source showcases on Cloudflare Pages.
const DEMO = {
    slotwise: 'https://slotwise-d21.pages.dev',
    gatekeeper: 'https://gatekeeper-demo.pages.dev',
    pulseboard: 'https://pulseboard-enb.pages.dev',
}

export const ShowcaseIntro = {
    title: 'Open-source showcases',
    body: 'Elevent and MedicaProf are private codebases, so these three small, finished apps show the same kind of work in the open. Each mirrors a feature I built in production, including scheduling rules, role-based access control, API response inspection, and automated end-to-end testing.',
}

export const Showcases: WorkProps[] = [
    {
        name: 'Slotwise',
        tagline: 'Appointment scheduling · Open source',
        description: 'A clinic scheduler with week, day and month views, drag to move and resize, overlap and working-hours rules kept in pure, tested functions, and a next-free-slot finder.',
        link: DEMO.slotwise,
        source: 'https://github.com/Mostafa3ta/slotwise',
        img: { src: '/slotwise.png', width: 720, height: 405 },
        techs: ['Next.js', 'TypeScript', 'FullCalendar', 'Tailwind CSS', 'shadcn/ui', 'Vitest', 'Playwright'],
    },
    {
        name: 'Gatekeeper',
        tagline: 'Role-based access control · Open source',
        description: 'Three roles, one permission catalog, a UI that hides what you can’t do and a mock API that refuses it anyway. An inspector panel shows every permission check and API response as you click around.',
        link: DEMO.gatekeeper,
        source: 'https://github.com/Mostafa3ta/gatekeeper-demo',
        img: { src: '/gatekeeper.png', width: 720, height: 405 },
        techs: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod', 'Vitest', 'Playwright'],
    },
    {
        name: 'Pulseboard',
        tagline: 'Analytics dashboard · Open source',
        description: 'A sales and operations dashboard over a year of seeded orders: KPI tiles with period-over-period change, four Apache ECharts charts, filters that live in the URL so any view can be shared, and CSV export.',
        link: DEMO.pulseboard,
        source: 'https://github.com/Mostafa3ta/pulseboard',
        img: { src: '/pulseboard.png', width: 720, height: 405 },
        techs: ['Next.js', 'TypeScript', 'Apache ECharts', 'Tailwind CSS', 'shadcn/ui', 'Vitest', 'Playwright'],
    },
]

export const Social = [
    { name: 'GitHub', link: CONTACT.github, icon: <FaGithub className='icon_link' /> },
    { name: 'LinkedIn', link: CONTACT.linkedin, icon: <FaLinkedin className='icon_link' /> },
    { name: 'Email', link: `mailto:${CONTACT.email}`, icon: <ImMail4 className='icon_link' /> },
    { name: 'WhatsApp', link: CONTACT.whatsapp, icon: <IoLogoWhatsapp className='icon_link' /> },

]

// Newest first.
export const Experiences: ExperienceProps[] = [
    {
        company: 'Elevent',
        title: 'Web Application Specialist',
        from: 'Jan 2026', to: 'Present',
        location: 'Remote · UAE',
        link: 'https://elevent.ae/',
        description: [
            'Led end-to-end delivery and launch of a multi-role event platform for UAE food, retail, and catering operations.',
            'Configured and validated 120+ application screens with role-based portals across 7 user types (13 roles, 45 permissions), API integrations across 40+ domains, and automated cross-device responsive checks.',
            'Implemented secure authentication using a Next.js proxy with httpOnly cookies, CSRF protection, and silent token refresh.',
            'Manage full production operations on FastAPI, PostgreSQL, Cloudflare, and DigitalOcean—including CI checks, daily backups, and one-step rollbacks.',
            'Conducted structured testing rounds with the product owner, translating feedback into documented, tracked updates.',
            // 'Took a multi-role event-operations platform for UAE food, retail and catering events from first build to a production launch in October 2026, as its only developer.',
            // 'Own the frontend end to end: 120+ pages with role-based portals for 7 user types (13 roles, 45 permissions), a typed API client layer across 40+ domains, and a responsive system checked automatically at five screen widths.',
            // 'Built the auth layer so tokens never reach JavaScript: a Next.js proxy with httpOnly cookies, CSRF protection and silent token refresh.',
            // 'Shipped and operate the full product in production: FastAPI and PostgreSQL backend, Cloudflare and DigitalOcean hosting, CI on every push, daily backups and one-step rollback.',
            // 'Ran structured testing rounds with the product owner and turned the feedback into tracked changes.',
        ],
        techs: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'FastAPI', 'PostgreSQL', 'Cloudflare'],
    },
    {
        company: 'MedicaProf',
        title: 'Frontend Developer',
        from: 'Apr 2025', to: 'Dec 2025',
        location: 'Remote · France',
        link: 'https://www.linkedin.com/company/medicaprof/',
        description: [
            'Frontend developer in a small cross-functional team (web, backend and mobile) building a production healthcare platform for patients and doctors with Next.js, TypeScript and HeroUI.',
            'Built the appointment calendar with FullCalendar and the analytics dashboard with Apache ECharts, the platform’s most complex features.',
            'Built the reusable component library the platform’s screens are assembled from.',
        ],
        techs: ['Next.js', 'TypeScript', 'Tailwind CSS', 'HeroUI', 'FullCalendar', 'ECharts'],
    },
    {
        company: 'Camp Coding',
        title: 'Frontend Developer',
        from: 'Mar 2024', to: 'Apr 2025',
        location: 'Tanta, Egypt',
        link: 'https://www.linkedin.com/company/campcoding/',
        description: [
            'Built and maintained multiple client web apps in React and Next.js in a fast-paced software agency.',
            'Turned designs into responsive, accessible UI components and integrated them with backend REST APIs.',
        ],
        techs: ['React', 'Next.js', 'TypeScript', 'Redux', 'REST APIs'],
    },
    {
        company: 'Route Academy',
        title: 'Frontend Development Bootcamp',
        from: 'Oct 2023', to: 'Mar 2024',
        location: 'Cairo, Egypt',
        link: 'https://www.facebook.com/Routelearning/',
        description: [
            'Six-month intensive bootcamp in JavaScript, React and Next.js; built 7+ projects.',
        ],
        techs: [],
    },
]


// export const SkillGroups: SkillGroupProps[] = [
//   {
//     label: 'Application Support & QA',
//     skills: [
//       { name: 'Application Troubleshooting', icon: MdBugReport, color: 'group-hover:text-rose-400' },
//       { name: 'Functional & E2E Testing (Playwright, Vitest)', icon: MdDevices, color: 'group-hover:text-green-500' },
//       { name: 'Workflow Validation & Requirements', icon: MdFactCheck, color: 'group-hover:text-emerald-400' },
//       { name: 'Root-Cause Analysis & Escalation', icon: MdSearch, color: 'group-hover:text-amber-400' },
//       { name: 'Browser DevTools & API Debugging', icon: MdCode, color: 'group-hover:text-cyan-400' },
//       { name: 'Technical Documentation & Client Support', icon: MdSupportAgent, color: 'group-hover:text-sky-400' },
//     ],
//   },
//   {
//     label: 'Web & Software Stack',
//     skills: [
//       { name: 'JavaScript', icon: SiJavascript, color: 'group-hover:text-yellow-400' },
//       { name: 'HTML', icon: SiHtml5, color: 'group-hover:text-orange-500' },
//       { name: 'CSS', icon: SiCss3, color: 'group-hover:text-blue-500' },
//       { name: 'React.js', icon: SiReact, color: 'group-hover:text-cyan-400' },
//       { name: 'Next.js (App Router)', icon: SiNextdotjs, color: 'group-hover:text-slate-100' },
//       { name: 'TypeScript', icon: SiTypescript, color: 'group-hover:text-blue-400' },
//       { name: 'REST & GraphQL APIs', icon: SiGraphql, color: 'group-hover:text-fuchsia-500' },
//       { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'group-hover:text-sky-400' },
//       { name: 'shadcn/ui', icon: SiShadcnui, color: 'group-hover:text-slate-100' },
//       { name: 'React Hook Form & Zod', icon: MdChecklist, color: 'group-hover:text-pink-500' },
//       { name: 'Redux Toolkit & Context API', icon: SiRedux, color: 'group-hover:text-purple-500' },
//       { name: 'Accessibility', icon: MdAccessibilityNew, color: 'group-hover:text-teal-400' },
//       { name: 'Performance', icon: MdSpeed, color: 'group-hover:text-amber-400' },
//     ],
//   },
//   {
//     label: 'IT, Networking & Hardware',
//     skills: [
//       { name: 'Windows Installation & Configuration', icon: MdComputer, color: 'group-hover:text-blue-400' },
//       { name: 'PC Assembly & Component Upgrades (RAM, Storage)', icon: MdMemory, color: 'group-hover:text-emerald-400' },
//       { name: 'Laptop Hardware & Peripheral Diagnostics', icon: MdLaptop, color: 'group-hover:text-indigo-400' },
//       { name: 'LAN & Wi-Fi Troubleshooting', icon: MdWifi, color: 'group-hover:text-cyan-400' },
//       { name: 'Router Configuration, TCP/IP, DNS & DHCP', icon: MdRouter, color: 'group-hover:text-orange-400' },
//     ],
//   },
//   {
//     label: 'DevOps, Tools & Languages',
//     skills: [
//       { name: 'Git (GitHub, GitLab)', icon: SiGit, color: 'group-hover:text-orange-600' },
//       { name: 'CI/CD (GitLab CI, Cloudflare)', icon: MdSyncAlt, color: 'group-hover:text-teal-400' },
//       { name: 'Cloud Deployment (Cloudflare, Vercel)', icon: SiCloudflare, color: 'group-hover:text-orange-400' },
//       { name: 'AI-Assisted Workflows (Claude Code, Copilot)', icon: MdAutoAwesome, color: 'group-hover:text-violet-400' },
//       { name: 'Microsoft Office & Google Workspace', icon: MdDescription, color: 'group-hover:text-blue-400' },
//       { name: 'Arabic (Native)', icon: MdTranslate, color: 'group-hover:text-teal-400' },
//       { name: 'English (Advanced)', icon: MdTranslate, color: 'group-hover:text-teal-400' },
//     ],
//   },
// ];
export const SkillGroups: SkillGroupProps[] = [
  {
    label: 'Application Support & QA',
    skills: [
      { name: 'Application Troubleshooting', icon: MdBugReport, color: 'group-hover:text-rose-400' },
      { name: 'E2E & Functional Testing', icon: MdDevices, color: 'group-hover:text-green-500' },
      { name: 'Workflow Validation', icon: MdFactCheck, color: 'group-hover:text-emerald-400' },
      { name: 'Root-Cause Analysis', icon: MdSearch, color: 'group-hover:text-amber-400' },
      { name: 'API & DevTools Debugging', icon: MdCode, color: 'group-hover:text-cyan-400' },
      { name: 'Client Support & Docs', icon: MdSupportAgent, color: 'group-hover:text-sky-400' },
    ],
  },
  {
    label: 'Web & Software Stack',
    skills: [
      { name: 'React & Next.js', icon: SiNextdotjs, color: 'group-hover:text-slate-100' },
      { name: 'TypeScript & JavaScript', icon: SiTypescript, color: 'group-hover:text-blue-400' },
      { name: 'REST & GraphQL APIs', icon: SiGraphql, color: 'group-hover:text-fuchsia-500' },
      { name: 'Tailwind CSS & UI Systems', icon: SiTailwindcss, color: 'group-hover:text-sky-400' },
      { name: 'Accessibility & Performance', icon: MdAccessibilityNew, color: 'group-hover:text-teal-400' },
    ],
  },
  {
    label: 'IT, Networking & Hardware',
    skills: [
      { name: 'Windows Setup & Config', icon: MdComputer, color: 'group-hover:text-blue-400' },
      { name: 'PC Assembly & Upgrades', icon: MdMemory, color: 'group-hover:text-emerald-400' },
      { name: 'Hardware Diagnostics', icon: MdLaptop, color: 'group-hover:text-indigo-400' },
      { name: 'LAN & Wi-Fi Troubleshooting', icon: MdWifi, color: 'group-hover:text-cyan-400' },
      { name: 'Router, TCP/IP, DNS & DHCP', icon: MdRouter, color: 'group-hover:text-orange-400' },
    ],
  },
  {
    label: 'Tools & Languages',
    skills: [
      { name: 'Git & CI/CD', icon: SiGit, color: 'group-hover:text-orange-600' },
      { name: 'Cloudflare & Vercel', icon: SiCloudflare, color: 'group-hover:text-orange-400' },
      { name: 'AI Workflows (Claude, Copilot)', icon: MdAutoAwesome, color: 'group-hover:text-violet-400' },
      { name: 'Office & Google Workspace', icon: MdDescription, color: 'group-hover:text-blue-400' },
      { name: 'Arabic (Native)', icon: MdTranslate, color: 'group-hover:text-teal-400' },
      { name: 'English (Advanced)', icon: MdTranslate, color: 'group-hover:text-teal-400' },
    ],
  },
];
