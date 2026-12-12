// Portfolio projects data, aligned with the CVs.
// - Existing ids are unchanged; PlugNPretty is the new id 10.
// - Array order = display order (strongest projects first).
// - New optional fields: role, highlights, results (ignored by the UI until you use them).
// - Search this file for "TODO" before publishing.

export const categories = [
  { id: 'all', name: 'All Projects', icon: 'LayoutGrid' },
  { id: 'ecommerce', name: 'E-Commerce', icon: 'ShoppingCart' },
  { id: 'enterprise', name: 'Enterprise', icon: 'Building2' },
  { id: 'tools', name: 'Developer Tools', icon: 'Wrench' },
  { id: 'fullstack', name: 'Full Stack', icon: 'Code2' },
  { id: 'landing', name: 'Websites', icon: 'Globe' }
];

export const projectsData = [
  {
    id: 6,
    title: "Paradise Game DZ",
    description: "Paradise Game DZ is a digital commerce platform specializing in gaming products and digital services. It provides a complete shopping experience with an integrated real-time chat system, personalized customer support, and order tracking. The platform also features a comprehensive administration dashboard for managing products, orders, customers, and staff, alongside detailed sales statistics and performance analytics.",
    role: "Full Stack Developer",
    highlights: [
      "Real-time support and order-fulfillment chat on Supabase Realtime with staff assignment, unread tracking and quick-reply templates",
      "Hierarchical catalog with multi-level variations and per-variant pricing, discounts and availability, plus multi-currency pricing",
      "Email OTP, email/password and Google and Facebook OAuth 2.0 authentication, plus Web Push notifications",
      "Cloudflare R2 media storage and RBAC for Clients, Moderators and Administrators, aligned with Algerian Law 18-07"
    ],
    results: "About 7.5K weekly active users (Google Analytics 4)", // TODO: replace with the 28/90-day figure once checked
    thumbnail: "/assets/images/projects/Paradise Game Dz/Paradise Game DZ Neon Gaming Showcase.png",
    images: [
      "/assets/images/projects/Paradise Game Dz/Paradise Game DZ Neon Gaming Showcase.png"
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Supabase Realtime", "Cloudflare R2", "Tailwind CSS", "Vercel"],
    category: "ecommerce",
    githubUrl: "",
    liveUrl: "https://paradisegamedz.com/",
    featured: true,
    year: "2024",
    isPrivate: false
  },
  {
    id: 10,
    title: "PlugNPretty",
    description: "PlugNPretty is an online beauty and cosmetics store designed to provide a seamless shopping experience, allowing customers to discover, explore, and purchase their favorite beauty products through a modern, elegant, and user-friendly platform.",
    role: "Full Stack Developer",
    highlights: [
      "Product catalog with categories, variants, pricing, promotions, images, search and filtering",
      "Complete ordering workflow for guest and authenticated customers: cart, delivery details, order confirmation and order history",
      "Admin back office for products, categories, banners, variants, promotions and order status management",
      "Email/password and Google OAuth authentication on Supabase, with full Arabic RTL support and SEO-optimized localized pages"
    ],
    // TODO: add a results line (orders, traffic or Lighthouse score) when you have one
    thumbnail: "/assets/images/projects/plugNpretty/00-PlugNpretty-thumbnail.png",
    images: [
      "/assets/images/projects/plugNpretty/00-PlugNpretty-thumbnail.png"
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Google OAuth", "Vercel"],
    category: "ecommerce",
    githubUrl: "",
    liveUrl: "https://plugnpretty.com/",
    featured: true,
    year: "2026",
    isPrivate: false
  },
  
  {
    id: 5,
    title: "LazyQuery",
    description: "Developer tool that converts SQL, JSON and Prisma schemas into interactive ERD diagrams with automatic layout. Supports search and filtering for tables and relations, and export.",
    role: "Creator and developer",
    highlights: [
      "Schema parsing with @prisma/internals and custom SQL-to-Prisma converters",
      "Interactive graph visualization with React Flow and automatic layout powered by Dagre"
    ],
    // TODO: add a screenshot and a short GIF of an ERD being generated
    thumbnail: "/assets/images/projects/placeholder-preview.svg",
    images: [
      "/assets/images/projects/placeholder-preview.svg"
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Flow", "Dagre"],
    category: "tools",
    githubUrl: "", // TODO: add the public repo URL (the CV calls it open-source), or remove that claim from the CV
    liveUrl: "https://www.lazy-query.online/",
    featured: true,
    year: "2025",
    isPrivate: false
  },
  {
    id: 11,
    title: "AwaniShop Retail Management System",
    description: "AwaniShop Retail is a comprehensive retail management platform designed to streamline daily store operations. It centralizes point-of-sale transactions, inventory management, supplier and customer management, purchases, expenses, and cash register operations. It also provides detailed sales statistics and financial insights, enabling business owners to monitor performance and make informed decisions.",
    role: "Full Stack Developer",
    highlights: [
      "Calculated stock model — on-hand quantity is derived from accepted receptions minus sales minus adjustments, grouped by product, lot and supplier with no quantity stored on the product itself",
      "Multi-ticket POS supporting up to four simultaneous open tickets (F1–F4), product search by name or barcode, lot selection when multiple supplier piles have stock, and receipt printing",
      "Cash drawer with shift management: sales refused while drawer is closed, expected cash calculated from opening float plus shift totals, closing records counted vs expected cash and the difference",
      "Role-based access for Admin (suppliers, receptions, expenses, settings, statistics) and Cashier (POS, stock adjustments, clients, sales report), with JWT authentication and bcrypt"
    ],
    thumbnail: "/assets/images/projects/AwaniShop Retail/AwaniShop Retail Management Dashboard.png",
    images: [
      "/assets/images/projects/AwaniShop Retail/AwaniShop Retail Management Dashboard.png",
    ],
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Table", "Recharts", "React Router", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    category: "fullstack",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    year: "2026",
    isPrivate: false
  },
  {
    id: 1,
    title: "Fikrat Tech",
    description: "Fikrat DZ Tech is a digital agency specializing in custom digital commerce platforms and business solutions tailored to the Algerian market. It helps businesses digitalize their operations, automate sales processes, integrate local payment methods, and efficiently manage orders, customers, and performance through centralized management platforms. Its website showcases its services, service packages, and real-world case studies while connecting potential clients with tailored digital solutions",
    role: "Developer",
    // TODO: use one agency name and URL everywhere (here it is Fikrat Tech / fikrat.tech; the CV says Fikrat DZ Tech / fikratdz.tech)
    thumbnail: "/assets/images/projects/Fikrat Tech/Fikrat DZ Tech Digital Commerce Showcase.png",
    images: [
      "/assets/images/projects/Fikrat Tech/Fikrat DZ Tech Digital Commerce Showcase.png"
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    category: "landing",
    githubUrl: "https://github.com/sarimAbdelbari/Fikrat-Agency",
    liveUrl: "https://www.fikrat.tech/",
    featured: false,
    year: "2024",
    isPrivate: false
  },
  {
    id: 2,
    title: "VitaLife Medical Centre",
    description: "Vitalife Medical Centre is a professional showcase website designed to present medical products, equipment, and healthcare solutions. It provides visitors with an accessible and informative experience while highlighting the company's offerings, expertise, and commitment to healthcare quality.",
    role: "Developer",
    thumbnail: "/assets/images/projects/Vitalife/Vitalife Medical Dz Website Showcase.png",
    images: [
      "/assets/images/projects/Vitalife/Vitalife Medical Dz Website Showcase.png"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    category: "landing",
    githubUrl: "https://github.com/sarimAbdelbari/VitaLife-Project-Freelance",
    liveUrl: "https://www.vitalife-medical.dz/",
    featured: false,
    year: "2023",
    isPrivate: false
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "Personal portfolio with a custom loading system, lazy loading, custom motion primitives, dark/light mode and a responsive design.",
    thumbnail: "/assets/images/projects/SarimPortfolio/Sarim Abdelbari Portfolio Showcase.png",
    images: [
      "/assets/images/projects/SarimPortfolio/Sarim Abdelbari Portfolio Showcase.png",
    ],
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    category: "landing",
    githubUrl: "https://github.com/sarimAbdelbari/sarim-portfolio-",
    liveUrl: "https://sarimabdelbari.vercel.app/",
    featured: false,
    year: "2024",
    isPrivate: false
  },
  {
    id: 7,
    title: "SamFix Repair Shop",
    description: "SamFix is a modern business showcase website designed for a store specializing in smartphone and smartwatch repairs and high-tech accessories. The website highlights its services, products, and expertise, while providing customers with easy access to direct communication channels, social media, and nationwide delivery services across Algeria.",
    thumbnail: "/assets/images/projects/samfix/SamFix Store Neon Portfolio Showcase.png",
    images: [
      "/assets/images/projects/samfix/SamFix Store Neon Portfolio Showcase.png"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    category: "landing",
    githubUrl: "",
    liveUrl: "https://samfix.netlify.app/",
    featured: false,
    year: "2024",
    isPrivate: false
  },
  {
    id: 9,
    title: "GPAO Production Management System",
    description: "Production management platform built from scratch for Groupe Chiali's manufacturing operations, tracking workflows, production orders and operational metrics, and integrated with an existing Laboratory Management System.",
    role: "Full Stack Developer",
    highlights: [
      "Relational schema with Prisma and MySQL modeling production orders, components and operational data",
      "RESTful APIs with JWT authentication (Node.js, Express) and role-based UI for operational teams",
      "Operational dashboards and data visualizations with React, shadcn/ui, Tailwind CSS and Recharts",
      "Shared MySQL layer connecting production and quality-control workflows; deployed with multi-container Docker on a Linux server"
    ],
    // TODO: add an anonymized dashboard screenshot or an architecture diagram
    thumbnail: "/assets/images/projects/placeholder-gpao.svg",
    images: [
      "/assets/images/projects/placeholder-gpao.svg"
    ],
    technologies: ["React", "shadcn/ui", "Tailwind CSS", "Node.js", "Express", "Prisma", "MySQL", "Recharts", "JWT", "Docker"],
    category: "enterprise",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    year: "2025",
    isPrivate: true
  },
  {
    id: 8,
    title: "Enterprise Document Management System",
    description: "Internal document management platform for Groupe Chiali organizing documents across departments, with hierarchical storage, metadata tagging, version control, secure uploads, audit logging and group-level role-based access control.",
    role: "Full Stack Developer",
    highlights: [
      "Hierarchical storage with metadata tagging and document version control",
      "Complete RBAC system with group-level permissions for structured, secure access",
      "Secure uploads and audit logging",
      "Full stack on Node.js, Express and MongoDB with a React and Material UI frontend, containerized with Docker"
    ],
    // TODO: add an anonymized screenshot or an architecture diagram
    thumbnail: "/assets/images/projects/placeholder-enterprise.svg",
    images: [
      "/assets/images/projects/placeholder-enterprise.svg"
    ],
    technologies: ["React", "Material UI", "Node.js", "Express", "MongoDB", "RBAC", "Docker"],
    category: "enterprise",
    githubUrl: "",
    liveUrl: "",
    featured: true,
    year: "2024",
    isPrivate: true
  },
  {
    id: 3,
    title: "Feather Journalism Platform",
    description: "Full-stack platform for journalists to publish articles and for readers to discover and engage with content. Features article management, user authentication and content discovery.",
    role: "Full Stack Developer",
    thumbnail: "/assets/images/projects/Feather/Feather1.jpg",
    images: [
      "/assets/images/projects/Feather/Feather1.jpg",
      "/assets/images/projects/Feather/Feather2.png",
      "/assets/images/projects/Feather/Feather3.png"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    category: "fullstack",
    githubUrl: "https://github.com/sarimAbdelbari/Feather-Journalism-Platform",
    liveUrl: "https://feather-journalism-platform.vercel.app/",
    featured: false,
    year: "2023",
    isPrivate: true
  }
];