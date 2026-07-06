import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  intizarmart,
  curtains,
  lms,
  pos,
  carrent,
  jobit,
  tripguide,
  threejs,
  ayesha,
  ahmed,
  zainab,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Founder & Full Stack Developer",
    company_name: "Intizar Mart",
    icon: intizarmart,
    iconBg: "#383E56",
    date: "2025 - Present",
    points: [
      "Developed and currently maintain a complete full-stack grocery eCommerce platform for my own business.",
      "Built responsive front-end interfaces, secure back-end systems, and admin dashboard.",
      "Implemented product management, inventory management, order processing, and customer management.",
      "Utilized HTML, CSS, JavaScript, PHP, and MySQL for robust and secure operations.",
    ],
  },
  {
    title: "Freelance Full Stack Web Developer",
    company_name: "Royal Dubai Curtains",
    icon: curtains,
    iconBg: "#E6DEDD",
    date: "2026",
    points: [
      "Designed and developed a custom full-stack website tailored to the client's business requirements.",
      "Built a responsive front-end, secure admin dashboard, and product management system.",
      "Developed custom back-end functionality to optimize user interaction and order booking.",
      "Ensured secure operations, smooth UI transitions, and cross-browser compatibility.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "Learning Management System",
    icon: lms,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Built a custom Learning Management System (LMS) for organizing and managing online courses.",
      "Developed user authentication, course management, and admin dashboard features.",
      "Designed and optimized the database architecture for scaling user progress tracking.",
      "Implemented clean layouts and responsive user flows using HTML, CSS, JavaScript, PHP, and MySQL.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "POS & Inventory System",
    icon: pos,
    iconBg: "#E6DEDD",
    date: "2025",
    points: [
      "Developed a Point of Sale (POS) and Inventory Management System for a grocery business.",
      "Implemented a secure dashboard to manage products, real-time stock levels, and store reporting.",
      "Designed database queries and transactions for accurate logging of sales and stock adjustments.",
      "Built intuitive interfaces to simplify day-to-day business operations and administration.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Ayesha Khan",
    designation: "",
    company: "",
    image: ayesha,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Ahmed Raza",
    designation: "",
    company: "",
    image: ahmed,
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Zainab Sheikh",
    designation: "",
    company: "",
    image: zainab,
  },
];

const projects = [
  {
    name: "Intizar Mart",
    description:
      "A modern full-stack grocery eCommerce platform developed for my own business. It includes a responsive customer interface, secure authentication, product catalog, shopping cart, order management, inventory management, and a powerful admin dashboard built using HTML, CSS, JavaScript, PHP, and MySQL.",
    image: carrent,
    source_code_link: "https://github.com/",
    project_link: "https://intizarmart.com/",
  },
  {
    name: "Royal Dubai Curtains",
    description:
      "A custom full-stack business website developed for Royal Dubai Curtains. The project includes a responsive front-end, secure admin dashboard, product management system, inquiry handling, and complete back-end functionality tailored to the client's business requirements.",
    image: jobit,
    source_code_link: "https://github.com/",
    project_link: "https://royaldubaicurtains.com/",
  },
  {
    name: "50Task",
    description:
      "An online earning platform where users can complete various digital tasks and earn rewards. The website provides a simple, responsive, and user-friendly experience for task browsing, account management, and online earnings.",
    image: tripguide,
    source_code_link: "https://github.com/",
    project_link: "https://50task.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };