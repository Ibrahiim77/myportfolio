export const personalInfo = {
  name: "Muhammad Ibrahim Shaikh",
  shortName: "Ibrahim",
  role: "Full-Stack Software Engineer",
  location: "Karachi, Pakistan",
  headline: "I build reliable web and mobile applications, end to end.",
  intro:
    "Final-year Software Engineering student at SZABIST and currently interning at Alliancez. I work across the stack — React, Tailwind and Flutter on the frontend; Node.js, Express and MySQL on the backend — with a focus on secure auth, clean data models and fast queries.",
  stats: [
    { value: "2", label: "Internships" },
    { value: "7", label: "Projects built" },
    { value: "2027", label: "BS SE graduate" }
  ],
  email: "ibrahimjkxd@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammad-ibrahim77/",
  github: "https://github.com/ibrahiim77",
  resumeUrl: "/resume.pdf",
  now: [
    { label: "Working", value: "Intern at Alliancez (Pvt) Ltd" },
    { label: "Studying", value: "BS Software Engineering, SZABIST" },
    { label: "Graduating", value: "2027" },
    { label: "Based in", value: "Karachi, Pakistan" }
  ]
};

export const experienceData = [
  {
    role: "Software Engineering Intern",
    company: "Alliancez (Pvt) Ltd",
    initials: "A",
    period: "Sep 2026 — Dec 2026",
    current: true,
    location: "Karachi",
    points: [
      "Build and maintain interactive user interfaces with JavaScript and React.js.",
      "Implement server-side logic and application features in Node.js.",
      "Model data and run database operations through Sequelize ORM.",
      "Debug and resolve application issues alongside the development team."
    ],
    stack: ["React.js", "JavaScript", "Node.js", "Sequelize"]
  },
  {
    role: "Software Engineering Intern",
    company: "Al-Khidmat Foundation",
    initials: "AK",
    period: "Jul 2025 — Sep 2025",
    current: false,
    location: "Karachi",
    points: [
      "Built a full-stack Board Room & Vehicle Reservation Portal used across departments.",
      "Wrote secure backend APIs and optimised MySQL queries for real-time tracking.",
      "Worked with the IT team to simplify scheduling workflows and the booking experience."
    ],
    stack: ["Node.js", "Express", "MySQL", "JavaScript"],
    link: {
      label: "Certificate",
      href: "https://www.linkedin.com/posts/mohammad-ibrahim77_internship-softwareengineering-experience-activity-7387472709187686402-muIK/"
    }
  }
];

export const projectsData = [
  {
    id: "connecthub",
    title: "ConnectHub",
    kind: "Real-time chat platform",
    featured: true,
    summary:
      "Full-stack messaging app with chat channels, private messages and live online/offline presence over WebSockets.",
    details: [
      "Socket.io for low-latency messaging and presence updates",
      "JWT-based authentication and session handling",
      "REST API on Express with MongoDB persistence"
    ],
    stack: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
    links: [{ label: "Live demo", href: "https://connect-hub-client-theta.vercel.app" }]
  },
  {
    id: "netmanager",
    title: "NetManager",
    kind: "IPAM & network management",
    featured: true,
    summary:
      "Web app for managing IPv4 subnets, VLANs, devices, DHCP and ACL policies — with a custom IPv4 engine underneath.",
    details: [
      "CIDR range maths, subnet-overlap checks and VLSM allocation",
      "Real-time IP conflict detection and utilisation alerts",
      "Interactive SVG network topology and native ping diagnostics",
      "JWT role-based auth and a full audit log"
    ],
    stack: ["Full-stack", "IPv4 / CIDR", "SVG", "JWT", "RBAC"],
    links: [{ label: "Source code", href: "https://github.com/Ibrahiim77/NetManager" }]
  },
  {
    id: "medicare",
    title: "Medicare",
    kind: "Healthcare mobile app",
    featured: false,
    summary:
      "Flutter app with separate patient, doctor and admin portals and appointment booking that validates schedules in real time.",
    details: [
      "Node.js/Express REST API backed by MySQL",
      "JWT sessions with encrypted local token storage",
      "Role-based access control across three portals",
      "Provider for state management and offline caching"
    ],
    stack: ["Flutter", "Dart", "Node.js", "MySQL", "Provider"],
    links: [{ label: "View on LinkedIn", href: "https://lnkd.in/p/dKyr2wg6" }]
  },
  {
    id: "alkhidmat-reservation",
    title: "Board Room & Vehicle Reservations",
    kind: "Internal tool · Al-Khidmat",
    featured: false,
    summary:
      "Booking portal for meeting rooms and vehicles across departments, with conflict detection and approval flows.",
    details: [
      "Clash detection for rooms and vehicles",
      "Department-level authorisation",
      "Indexed MySQL queries for quick lookups"
    ],
    stack: ["Node.js", "Express", "MySQL", "JavaScript"],
    links: []
  },
  {
    id: "crypto-wallet-ui",
    title: "Crypto Wallet",
    kind: "UI/UX prototype",
    featured: false,
    summary:
      "Figma prototype for a mobile crypto wallet: balance dashboard, send/receive flows and transaction history.",
    details: ["Wireframes, user flows and a clickable prototype", "Mobile-first, dark interface"],
    stack: ["Figma", "Prototyping"],
    links: [
      {
        label: "Prototype",
        href: "https://www.figma.com/proto/8mGhiA8bSt7852TmBx8j7M/Cryptooo-1-?node-id=45-23&starting-point-node-id=45%3A23"
      }
    ]
  },
  {
    id: "weather-forecast-app",
    title: "Weather Desktop App",
    kind: "Java Swing + Open-Meteo",
    featured: false,
    summary:
      "Desktop app that pulls live temperature, humidity and wind data from the Open-Meteo API and renders it in a custom Swing UI.",
    details: ["Async HTTP requests and JSON parsing", "Custom Swing components"],
    stack: ["Java", "Swing", "REST API"],
    links: [
      {
        label: "Walkthrough",
        href: "https://www.linkedin.com/posts/mohammad-ibrahim77_excited-to-share-a-java-swing-weather-app-activity-7333535569773309952-ncCC"
      }
    ]
  },
  {
    id: "clothing-ecommerce",
    title: "Clothing Store",
    kind: "Responsive storefront",
    featured: false,
    summary: "Hand-written HTML and CSS storefront with a product catalogue, built with Grid and Flexbox.",
    details: ["Responsive layout without frameworks", "Deployed on GitHub Pages"],
    stack: ["HTML", "CSS"],
    links: [{ label: "Live site", href: "https://ibrahiim77.github.io/Clothing-Web/" }]
  }
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "Tailwind CSS", "Flutter (Dart)", "JavaScript (ES6+)", "HTML & CSS", "Figma"]
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Express", "REST APIs", "MySQL", "MongoDB", "Sequelize ORM"]
  },
  {
    title: "Foundations",
    items: ["Object-oriented programming", "Data structures & algorithms", "Computer networking", "Information security"]
  },
  {
    title: "Also",
    items: ["Java", "C", "C#", "Git & GitHub", "Postman"]
  }
];

export const tailwindNote = {
  title: "Why Tailwind CSS",
  body:
    "Most of my recent UI work is in Tailwind. Utility classes keep styling next to the markup, so components are easy to read and move around, and a small set of design tokens keeps colour, type and spacing consistent. This site itself is built with React and Tailwind CSS v4 — fonts, accent colour and the light/dark theme are all configured through Tailwind, with no separate stylesheets.",
  points: ["Utility-first workflow", "Responsive by default", "Theme tokens with @theme", "Class-based dark mode"]
};

export const education = {
  degree: "BS Software Engineering",
  school: "SZABIST, Karachi",
  period: "2023 — 2027"
};

export const certificates = ["Scrum Fundamentals", "Business Analysis Fundamentals"];
