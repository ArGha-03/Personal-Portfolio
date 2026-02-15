const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  // {
  //   name: "Experience",
  //   link: "#experience",
  // },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Contact Me",
    link: "#contact",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1000, suffix: "+", label: "DSA Problems Solved" },
  { value: 15, suffix: "+", label: "Academic & Personal Projects" },
  { value: 2000, suffix: "+", label: "Leetcode Contest Rating" },
  { value: 4, suffix: "+", label: "Years of Experience" },
];

const abilities = [
  {
    icon: "Puzzle",
    title: "Problem Solving",
    desc: "Strong foundation in data structures and algorithms with a focus on efficient solutions.",
  },
  {
    icon: "Server",
    title: "System Design",
    desc: "Designing scalable backend systems with clean APIs and real time communication.",
  },
  {
    icon: "Zap",
    title: "Performance Focus",
    desc: "Optimizing applications for speed, scalability, and reliable real world usage.",
  },
];

const techStackImgs = [
  { name: "Next.js", imgPath: "/images/logos/nextdotjs.svg" },
  { name: "C++", imgPath: "/images/logos/cplusplus-color.svg" },
  { name: "TypeScript", imgPath: "/images/logos/typescript.svg" },
  { name: "Tailwind CSS", imgPath: "/images/logos/tailwindcss.svg" },


  { name: "MongoDB", imgPath: "/images/logos/mongodb.svg" },
  { name: "PostgreSQL", imgPath: "/images/logos/postgresql.svg" },
  { name: "Prisma ORM", imgPath: "/images/logos/prisma.svg" },
  { name: "GitHub", imgPath: "/images/logos/git.svg" },
];

const techStackIcons = [
  {
    name: "Node.js",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "React.js",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
];

const expCards = [
  {
    review: "Adrian brought creativity and technical expertise to the team, significantly improving our frontend performance. His work has been invaluable in delivering faster experiences.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Frontend Developer",
    date: "January 2023 - Present",
    responsibilities: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
  {
    review: "Adrian’s contributions to Docker's web applications have been outstanding. He approaches challenges with a problem-solving mindset.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Full Stack Developer",
    date: "June 2020 - December 2023",
    responsibilities: [
      "Led the development of Docker's web applications, focusing on scalability.",
      "Worked with backend engineers to integrate APIs seamlessly with the frontend.",
      "Contributed to open-source projects that were used with the Docker ecosystem.",
    ],
  },
  {
    review: "Adrian’s work on Appwrite’s mobile app brought a high level of quality and efficiency. He delivered solutions that enhanced our mobile experience & meet our product goals.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "React Native Developer",
    date: "March 2019 - May 2020",
    responsibilities: [
      "Built cross-platform mobile apps using React Native, integrating with Appwrite's backend services.",
      "Improved app performance and user experience through code optimization and testing.",
      "Coordinated with the product team to implement features based on feedback.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const socialImgs = [
  {
    name: "leetcode",
    imgPath: "/images/lc.png",
    site: "https://leetcode.com/u/ARGHA_BATABYAL/",
    invert: true
  },
  {
    name: "github",
    imgPath: "/images/github.png",
    site: "https://github.com/ArGha-03",
    invert: true
  },
  {
    name: "x",
    imgPath: "/images/x.png",
    invert: false
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
    site: "https://www.linkedin.com/in/argha-batabyal/",
    invert: false
  },
  {
    name: "gmail",
    imgPath: "/images/gmail.png",
    site: "mailto:arghabatabyal2003@email.com",
    invert: true
  },
];

export {
  words,
  abilities,
  counterItems,
  expCards,
  expLogos,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};