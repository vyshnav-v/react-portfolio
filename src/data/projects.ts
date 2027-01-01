import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "IDZlink Business",
    href: "/projects",
    tags: ["POS", "HR", "Inventory", "Accounting"],
    image: {
      LIGHT: "/images/projects/idzlink-app.jpg",
      DARK: "/images/projects/idzlink-app.jpg",
    },
  },
  {
    index: 1,
    title: "Near Blocks",
    href: "/projects",
    tags: ["Next.js", "Zustand", "Node.js", "Blockchain"],
    image: {
      LIGHT: "/images/projects/nearblocks1.png",
      DARK: "/images/projects/nearblocks2.png",
    },
  },
  {
    index: 2,
    title: "Crystal Transfer",
    href: "/projects",
    tags: ["React Native", "TypeScript", "Zustand", "Supabase"],
    image: {
      LIGHT: "/images/projects/crystal-transfer.jpg",
      DARK: "/images/projects/crystal-transfer.jpg",
    },
  },
  {
    index: 3,
    title: "Voltron",
    href: "/projects",
    tags: ["React Native", "TypeScript", "Node.js", "EV Charging"],
    image: {
      LIGHT: "/images/projects/project-voltron.png",
      DARK: "/images/projects/project-voltron.png",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "IDZlink Business",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/idzlink-app.jpg",
      "/images/projects/idzlink-web.jpg",
    ],
    description:
      "Company project at FI-ES Systems: an all-in-one business management platform covering POS, HR, inventory, CRM and accounting. The phone and tablet app handles counter sales, kitchen orders, barcode stock checks, receipts and financial reports, and keeps selling offline until the connection returns.",
    liveWebsiteHref: "https://business.idzlink.com/",
    playStoreHref:
      "https://play.google.com/store/apps/details?id=com.idzlink.app",
  },
  {
    name: "HR Nexus",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/hrnexus-1.jpg",
      "/images/projects/hrnexus-2.jpg",
    ],
    description:
      "Company project: an employee app for clocking in and out, applying for leave, sending out-of-office requests and submitting weekly timesheets. Includes approval tracking, notifications, support for multiple organisations and biometric app lock.",
    liveWebsiteHref: "https://hrnexus.com.au/",
    playStoreHref:
      "https://play.google.com/store/apps/details?id=com.appliq.hrnexus",
  },
  {
    name: "Care Nexus",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/carenexus-1.jpg",
      "/images/projects/carenexus-2.jpg",
    ],
    description:
      "Company project: an employee app for care teams to view rosters, clock in and out of shifts with a location check, log activities and travel during a shift, set availability and apply for leave.",
    playStoreHref:
      "https://play.google.com/store/apps/details?id=com.appliq.carenexus",
  },
  {
    name: "Crystal Transfer Vaavu - Ferry Booking",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: ["/images/projects/crystal-transfer.jpg"],
    description:
      "Company project at FI-ES Systems: the official ferry booking app for Vaavu Atoll, Maldives, with real-time seat selection, QR code tickets, schedules and booking history. Designed and developed with React Native, TypeScript and Zustand. Worked on both frontend and backend, including Supabase database design, API integration and the end-to-end booking flow.",
    playStoreHref:
      "https://play.google.com/store/apps/details?id=com.fies.crystaltransfervaavu",
    appStoreHref:
      "https://apps.apple.com/it/app/crystal-transfer-vaavu/id6751880862?l=en-GB",
  },
  {
    name: "Safari Travelmate",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: ["/images/projects/safari-travelmate.jpg"],
    description:
      "Freelance project: a Next.js website for a Kerala-based travel company, presenting tour packages across India by destination and by type of experience, with package browsing, gallery, testimonials and booking enquiries.",
    liveWebsiteHref: "https://safaritravelmate.in/",
  },
  {
    name: "Zuppliers",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: ["/images/projects/zuppliers.jpg"],
    description:
      "Freelance project: a Next.js B2B marketplace connecting businesses with manufacturers in India. Buyers can search suppliers by category and state, shortlist them and post requirements, while manufacturers can list their business.",
    liveWebsiteHref: "https://zuppliers.com/",
  },
  {
    name: "Near Blocks",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/nearblocks1.png",
      "/images/projects/nearblocks2.png",
    ],
    description:
      "Company project at Dot In Technologies: developed the frontend of a blockchain explorer application, NearBlocks, utilizing the latest Next.js App Router for optimized performance and modern features. Implemented state management using Zustand, ensuring efficient and responsive data handling across the application. Collaborated closely with backend developers, who utilized Node.js for building robust APIs, to deliver seamless user experiences and real-time blockchain data visualization.",
    liveWebsiteHref: "https://nearblocks.io/",
  },
  {
    name: "Voltron",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/project-voltron.png",
      "/images/projects/project-voltron.png",
    ],
    description:
      "Developed and maintained the frontend of the Voltron EV Charging mobile app using React Native and TypeScript, enabling users across Indonesia to easily locate and control EV charging stations. Implemented key features such as real-time charging session tracking, payments, and dynamic station search to improve user experience and engagement. Collaborated with backend (Node.js) team to consume APIs and ensure smooth user interactions.",
    playStoreHref:
      "https://play.google.com/store/apps/details?id=id.voltron&pcampaignid=web_share",
  },
  {
    name: "FIES Prize Checker App",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/prize-chker.jpg",
      "/images/projects/prize-chker.jpg",
    ],
    description:
      "Developed a retail barcode price checker app using React Native, enabling instant product price lookup in supermarkets. Integrated barcode scanning and consumed company-provided REST APIs for real-time pricing data. Optimized UI and performance for continuous in-store usage in high-traffic retail environments.",
  },
  {
    name: "Lucky Draw",
    favicon: "/images/projects/logos/project.svg",
    imageUrl: [
      "/images/projects/luckydraw.jpg",
      "/images/projects/luckydraw.jpg",
    ],
    description:
      "Built an end-to-end Lucky Draw web application using React.js and Supabase, including Admin and User modules. Implemented authentication, token-based participation, and automated winner selection. Developed admin features for managing draws, promotions, ads, and users with secure backend integration.",
  },
];
