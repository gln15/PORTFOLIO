/**
 * =========================================================================
 * KONFIGURASI PROFIL & KONTEN PORTOFOLIO (PERSONAL CONFIGURATION)
 * =========================================================================
 * Anda dapat dengan mudah mengubah teks, tautan, dan data di bawah ini
 * sesuai dengan profil dan portofolio pribadi Anda.
 */

window.PORTFOLIO_CONFIG = {
  // Informasi Utama
  profile: {
    fullName: "Glen Alvianto",
    shortName: "GLEN",
    tagline: "Welcome to my little corner of the internet.",
    motto: "Mastermind. Doer.",
    bioDescription: "Builder. Storyteller. Maker of things. Software engineer, creative developer, designer, and curious thinker.",
    location: "Bandung, Indonesia",
    statusBadge: "Available for new projects",
    cvUrl: "assets/cv-sample.pdf",
    currentYear: 2026,
  },

  // Daftar Karakter & Keahlian (Academic & Technical + Personal & Character)
  traits: {
    academicTechnical: [
      "Analytical",
      "Logical",
      "Innovative",
      "Inquisitive",
      "Tech-savvy",
      "Problem-solving",
      "Research-oriented",
      "Detail-oriented",
      "Computational",
      "Algorithmic",
      "Critical-thinking",
      "Data-driven",
      "Methodical",
      "Adaptable",
      "Collaborative"
    ],
    personalCharacter: [
      "Ambitious",
      "Curious",
      "Persistent",
      "Resilient",
      "Independent",
      "Strategic",
      "Creative",
      "Introspective",
      "Visionary",
      "Determined",
      "Romantic",
      "Thoughtful",
      "Open-minded",
      "Growth-oriented",
      "Passionate"
    ]
  },

  // Gabungan semua kata untuk siluet dan background wordcloud
  get roles() {
    return [...this.traits.academicTechnical, ...this.traits.personalCharacter];
  },

  // Bagian "CURRENTLY" (Aktivitas Terkini)
  currently: {
    lastUpdated: "2026-10-28",
    items: [
      {
        category: "BUILDING",
        title: "Tubes AKA & Algorithmic Benchmarks",
        link: "https://github.com",
        isExternal: true
      },
      {
        category: "CREATING",
        title: "Minimalist Interactive Web Experiences",
        link: "https://instagram.com",
        isExternal: true
      },
      {
        category: "LEARNING",
        title: "Advanced System Architecture & Motion Design",
        link: "https://youtube.com",
        isExternal: true
      }
    ]
  },

  // Bagian "THE MONTHLY UPDATE" (Catatan Bulanan / Artikel Unggulan)
  monthlyUpdate: {
    badge: "The monthly update · October 2026",
    title: "Finally honing my craft & design sensibilities",
    excerpt: "October was the month I stopped just writing code and started curating end-to-end digital experiences. A short memo of what happened and where we are heading next.",
    readMoreLink: "#",
    allArticlesLink: "#",
    coverImage: "assets/images/monthly-update.jpg",
    fullStory: `
      <h3>Finding Beauty in the Details</h3>
      <p>Over the last few months, my focus has shifted from purely making things work to making things feel intuitive, elegant, and memorable.</p>
      <p>Good software is not just about clean algorithms; it is about empathy, craftsmanship, and leaving the user with a feeling of delight. When typography, spacing, and subtle micro-interactions align seamlessly, software turns into art.</p>
      <blockquote>"Design is not just what it looks like and feels like. Design is how it works."</blockquote>
      <p>I spent this month redesigning my digital sanctuary, studying modern editorial web architecture, and building tools that bring joy to everyday workflows.</p>
    `
  },

  // Bagian "EXPLORE ANOTHER SIDE OF ME" (3 Rooms)
  rooms: [
    {
      id: "engineer",
      number: "01",
      title: "ENGINEER",
      tagline: "Code, Architecture & Systems",
      description: "Me behind the laptop: the apps, tools, algorithms, and research I've shipped, and why.",
      image: "assets/images/room-engineer.jpg",
      buttonText: "See what I've built",
      content: {
        heading: "Engineering & Architecture",
        intro: "Crafting robust, high-performance web applications, scalable backends, and algorithmic solutions with precision.",
        highlights: [
          {
            title: "Interactive Web Platforms",
            tag: "Next.js / Vanilla JS",
            description: "High-speed, responsive, and aesthetically refined user interfaces with dynamic state management."
          },
          {
            title: "Algorithmic Analysis & Optimization",
            tag: "Algorithms / Benchmarking",
            description: "Deep benchmarking of computational complexity, dynamic programming, and data structures."
          },
          {
            title: "API Design & Microservices",
            tag: "Node.js / Go / Python",
            description: "Clean RESTful and GraphQL service endpoints with sub-50ms latency and high reliability."
          }
        ]
      }
    },
    {
      id: "hire",
      number: "02",
      title: "HIRE ME",
      tagline: "Ventures, Master CV & Collaboration",
      description: "Ventures, master CV, consulting, and how we can work together to bring bold ideas to life.",
      image: "assets/images/room-hire.jpg",
      buttonText: "Let's work together",
      content: {
        heading: "Work Together",
        intro: "Available for select freelance projects, technical consulting, and high-impact engineering roles.",
        highlights: [
          {
            title: "Full-Stack Web Development",
            tag: "Contract / Project",
            description: "End-to-end design and delivery of high-converting, blazing fast web apps and landing pages."
          },
          {
            title: "Design System & UI Engineering",
            tag: "Consulting",
            description: "Establishing cohesive typography, color tokens, and reusable component libraries."
          },
          {
            title: "Code Review & Performance Audit",
            tag: "Audit",
            description: "Lighthouse optimization, memory leak profiling, and modern web best practices."
          }
        ]
      }
    },
    {
      id: "creative",
      number: "03",
      title: "CREATIVE",
      tagline: "Visuals, Motion & Storytelling",
      description: "Photography, film, editorial aesthetics, and motion design. Tell me the idea; I'll bring the camera.",
      image: "assets/images/room-creative.jpg",
      buttonText: "Step inside",
      content: {
        heading: "Creative Direction & Media",
        intro: "Capturing visual poetry through cinematic composition, editorial color grading, and thoughtful storytelling.",
        highlights: [
          {
            title: "Editorial & Architecture Photography",
            tag: "35mm & Digital",
            description: "Documenting spatial atmosphere, clean lines, and candid human moments."
          },
          {
            title: "Motion & Interface Aesthetics",
            tag: "Interaction Design",
            description: "Fluid micro-animations that make digital interfaces feel responsive, tactile, and alive."
          },
          {
            title: "Brand Identity & Typography",
            tag: "Design Direction",
            description: "Distinct visual systems rooted in strong typography, grid balance, and bespoke styling."
          }
        ]
      }
    }
  ],

  // Tautan Sosial & Footer
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    email: "glenalvianto@example.com",
    rooms: [
      { name: "Engineer", href: "#engineer" },
      { name: "Creative", href: "#creative" },
      { name: "Hire me", href: "#hire" },
      { name: "Everything", href: "#rooms" }
    ],
    read: [
      { name: "Essays & letters", href: "#monthly" },
      { name: "Commission me", href: "#contact" }
    ]
  }
};
