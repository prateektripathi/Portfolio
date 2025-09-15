import { 
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaGitAlt, 
  FaGithub, FaPython, FaLinkedin, FaWhatsapp 
} from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiExpress, SiFirebase } from 'react-icons/si';

const portfolioData = {
  name: "Prateek Tripathi",
  role: "Full Stack Developer",
  titles: [
    "Full Stack Developer",
    "Node.js Engineer",
    "Problem Solver",
  ],

  // 🔹 About Section
  about: {
    description:
      "Highly motivated and technically proficient full-stack developer with a B.Tech in Computer Science Engineering. Skilled in front-end and back-end technologies, including React, Node.js, and MongoDB. Strong problem-solving skills, a quick learner, and passionate about writing clean, efficient code. Eager to contribute to innovative projects and grow in a dynamic development environment.",
    photoUrl: "/profile.jpg", // 👈 image public/ folder me rakho
    resumeUrl: "/resume.pdf", // 👈 resume public/ folder me rakho
  },

  // 🔹 Contact Info
  contact: {
    email: "tripathiprateek99@gmail.com",
    phone: "+91-8737958675",
    socialLinks: [
      { name: "GitHub", icon: <FaGithub />, url: "https://github.com/prateektripathi" },
      { name: "LinkedIn", icon: <FaLinkedin />, url: "https://www.linkedin.com/in/prateek-tripathi-816915230" },
      { name: "WhatsApp", icon: <FaWhatsapp />, url: "https://wa.me/918737958685" },
    ],
  },

  // 🔹 Skills Section
  skills: [
    {
      category: "Frontend Development",
      technologies: [
        { name: "React.js", level: 90, icon: <FaReact /> },
        { name: "JavaScript (ES6+)", level: 90, icon: <FaJsSquare /> },
        { name: "HTML5", level: 95, icon: <FaHtml5 /> },
        { name: "CSS3 / TailwindCSS", level: 90, icon: <FaCss3Alt /> },
      ],
    },
    {
      category: "Backend & Database",
      technologies: [
        { name: "Node.js", level: 85, icon: <FaNodeJs /> },
        { name: "Express.js", level: 80, icon: <SiExpress /> },
        { name: "MongoDB", level: 85, icon: <SiMongodb /> },
        { name: "Firebase", level: 75, icon: <SiFirebase /> },
        { name: "Python", level: 70, icon: <FaPython /> },
      ],
    },
    {
      category: "Tools & Other",
      technologies: [
        { name: "Git & GitHub", level: 90, icon: <FaGitAlt /> },
        { name: "RESTful APIs", level: 95, icon: "🌐" },
        { name: "Context API", level: 85, icon: <FaReact /> },
        { name: "Artificial Intelligence", level: 65, icon: "🤖" },
        { name: "Team Collaboration", level: 95, icon: "🤝" },
      ],
    },
  ],

  // 🔹 Projects
  projects: [
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio website showcasing my skills, projects, and experience with animations and responsive design.",
      technologies: ["React.js", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/prateektripathi/portfolio",
      liveUrl: "https://your-portfolio.vercel.app",
      highlight: true, // ⭐ Featured project
    },
    {
      title: "E-commerce Web Application",
      description:
        "Developed a full-stack e-commerce site demonstrating expertise in API integration, database management, and responsive UI design. Passionate about building scalable, user-friendly web apps.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "RESTful APIs"],
      githubUrl: "https://github.com/your-repo/ecommerce",
      liveUrl: "https://your-live-site.com",
      highlight: true, // ⭐ Featured project
    },
  ],

  // 🔹 Experience
  experience: [
    {
      company: "Sahind Technology",
      role: "Full Stack Developer Intern",
      duration: "3 Months",
      location: "Lucknow, Uttar Pradesh, India",
      description: [
        "Worked on a live project – Admin Panel with role-based access (Admin, Staff, User).",
        "Developed frontend using React.js, Tailwind CSS, and implemented responsive UI.",
        "Built backend with Node.js, Express.js and integrated MongoDB for database management.",
        "Implemented authentication & authorization (JWT-based secure login system).",
        "Collaborated with senior developers using Git & GitHub for version control.",
      ],
    },
    {
      role: "Internship: Full Stack Web Developer",
      company: "Hanumant Technology",
      duration: "Jan 2024 - Aug 2024",
      location: "Lucknow, Uttar Pradesh, India",
      description: [
        "Skilled in full-stack development using React and Node.js to build modern web applications.",
        "Built a complete e-commerce website from scratch, implementing both front-end and back-end features.",
        "Passionate about creating scalable, user-friendly web applications with a focus on clean code.",
        "Collaborated with the team, utilized Git for version control, and debugged issues effectively.",
      ],
    },
  ],

  // 🔹 Education
  education: [
    {
      degree: "B.Tech. Lateral - Artificial Intelligence",
      institution: "Parul University",
      duration: "2021 - 2025",
      details: "GPA: 7.13 / 10",
    },
    {
      degree: "Diploma - Mechanic Engineering (Automobile)",
      institution: "Ambalika Institute of Management Technology",
      duration: "2018 - 2020",
      details: "Percentage: 73 / 100",
    },
    {
      degree: "10th Standard",
      institution: "Baba Gurukul Academy, Barabanki",
      duration: "2016",
      details: "GPA: 9.8 / 10",
    },
  ],

  // 🔹 Training
  training: [
    { course: "Data Science & Analytics", provider: "HP LIFE" },
    { course: "Python DSA", provider: "Great Learning" },
    { course: "Full Stack Developer", provider: "Simplilearn" },
  ],
};

export { portfolioData };

// ✅ Yeh string version AI ke liye zaruri hai
export const portfolioDataString = JSON.stringify(portfolioData, null, 2);
