import { Project } from '@/types'

export const projects: Project[] = [
    {
        id: '1',
        image: '/projectImages/hostel-booking.png',
        name: 'Hostel Booking',
        desc: "I wanted to know what happens when many students go for the last space in a room at the same moment. Here, only one of them gets it, and the others get a clear message instead of a broken booking. Each student can hold only one booking, and admins can see who booked what without having to share out rooms themselves.",
        technology: [
            'Next.js', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL'
        ],
        LiveUrl: 'https://hostel-booking-eta-navy.vercel.app',
        githubUrl: 'https://github.com/abdulganiy-ibrahim/HostelBooking',
        status: 'public'
    }, {
        id: '2',
        image: '/projectImages/business-management.png',
        name: 'Business Management System',
        desc: "Built for small businesses that need to know what's in stock and what has been sold. Record a sale and the stock goes down with it. If one part fails, neither is saved, so the numbers don't drift apart. The key business figures are worked out for you from your own records.",
        technology: [
            'Next.js', 'C#', 'ASP.NET Core', 'PostgreSQL', 'Supabase'
        ],
        LiveUrl: 'https://bizview-pi.vercel.app',
        githubUrl: 'https://github.com/abdulganiy-ibrahim/bizview',
        status: 'public'
    }, {
        id: '3',
        image: '/projectImages/sellora-dash-sreenshot.webp',
        name: 'Sellora',
        desc: "Lets businesses run their own online store, each with a storefront, product list and dashboard. One business can never see or change another's information, and I built that protection into the database itself. Customers send their orders through WhatsApp, which keeps buying simple and familiar.",
        technology: [
            'React.js', 'Next.js', 'TailwindCSS', 'Supabase'
        ],
        LiveUrl: 'https://sellora-project-pi.vercel.app',
        githubUrl: 'https://github.com/abdulganiy-ibrahim/sellora-project',
        status: 'public'
    }, {
        id: '4',
        image: '/projectImages/auth-system.png',
        name: 'Authentication system',
        desc: "A secure sign up and login system that any app can use to know who its users are. People create an account, sign in, and stay signed in safely. Passwords are never saved in a readable form, different users get access to different things, and repeated wrong guesses are blocked so nobody can break into an account by trial and error. This isn't live online right now because hosting it has a cost, but the full source code is open on GitHub for anyone who wants to look inside.",
        technology: [
            'Node.js', 'Express.js', 'JWT'
        ],
        githubUrl: 'https://github.com/abdulganiy-ibrahim/express-auth-system',
        status: 'public'
    }, {
        id: '5',
        image: '/projectImages/LPMS.png',
        name: 'Product management system',
        desc: "A simple tool for keeping track of the products a business has in stock. You can add new items, update their details, remove old ones, and see everything in one place. It was the first time I built the behind the scenes part of an app on my own, and it taught me how to keep that part organised and easy to maintain as it grows.",
        technology: [
            'React.js', 'TailwindCSS', 'Typescript', 'Express.js', 'PostgreSQL'
        ],
        LiveUrl: 'https://product-management-web-seven.vercel.app/',
        githubUrl: 'https://github.com/abdulganiy-ibrahim/product-management-system',
        status: 'public'
    }, {
        id: '6',
        image: '/projectImages/my-portfolio.png',
        name: 'Portfolio: Personal website',
        desc: "The website you are on right now. I designed every part of it myself, including a scrolling timeline of my journey that has its own layout on phones, pop up windows for each project, and smooth animations. Everything was built from scratch instead of using ready made design kits, so it reflects my own style.",
        technology: [
            'Next.js', 'Typescript', 'TailwindCSS', 'Framer Motion'
        ],
        LiveUrl: 'https://abdulganiyibrahimdev.vercel.app/',
        githubUrl: 'https://github.com/abdulganiy-ibrahim/abdulganiy-ibrahim-portfolio',
        status: 'public'
    }
]