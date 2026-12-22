import SkillsClient from './SkillsClient';
import SectionHeader from './projectSection/SectionHeader';

const coreStack = [
  { name: "Next.js", icon: "/icons/devicons/nextjs-original.svg", role: "Full-Stack React" },
  { name: "React", icon: "/icons/devicons/react-original.svg", role: "UI Architecture" },
  { name: "TypeScript", icon: "/icons/devicons/typescript-original.svg", role: "Type Safety" },
  { name: "Node.js", icon: "/icons/devicons/nodejs-original.svg", role: "Backend Runtime" },
  { name: "MongoDB", icon: "/icons/devicons/mongodb-original.svg", role: "Primary NoSQL" },
  { name: "Docker", icon: "/icons/devicons/docker-original.svg", role: "Containers" },
];

const skillsData = {
  "Frontend Development": {
    icon: "/icons/devicons/react-original.svg",
    color: "from-purple-500 to-blue-500",
    skills: [
      { name: "Next.js", icon: "/icons/devicons/nextjs-original.svg" },
      { name: "React", icon: "/icons/devicons/react-original.svg" },
      { name: "Tailwind CSS", icon: "/icons/devicons/tailwindcss-original.svg" },
      { name: "TanStack Query", icon: "/icons/devicons/graphql-plain.svg" },
      { name: "Zustand", icon: "/icons/devicons/redux-original.svg" },
      { name: "Axios", icon: "/icons/devicons/nodejs-original.svg" },
      { name: "HTML5", icon: "/icons/devicons/html5-original.svg" },
      { name: "CSS3", icon: "/icons/devicons/css3-original.svg" },
    ],
  },
  "Backend & Databases": {
    icon: "/icons/devicons/nodejs-original.svg",
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "Node.js", icon: "/icons/devicons/nodejs-original.svg" },
      { name: "Express", icon: "/icons/devicons/express-original.svg" },
      { name: "FastAPI", icon: "/icons/devicons/python-original.svg" },
      { name: "Flask", icon: "/icons/devicons/python-original.svg" },
      { name: "MongoDB", icon: "/icons/devicons/mongodb-original.svg" },
      { name: "PostgreSQL", icon: "/icons/devicons/postgresql-original.svg" },
      { name: "MySQL", icon: "/icons/devicons/mysql-original.svg" },
      { name: "Firebase", icon: "/icons/devicons/firebase-plain.svg" },
    ],
  },
  "Cloud & DevOps": {
    icon: "/icons/devicons/docker-original.svg",
    color: "from-rose-500 to-pink-500",
    skills: [
      { name: "Vercel", icon: "/icons/devicons/vercel-original.svg" },
      { name: "Docker", icon: "/icons/devicons/docker-original.svg" },
      { name: "Docker Compose", icon: "/icons/devicons/docker-original.svg" },
      { name: "Kubernetes", icon: "/icons/devicons/kubernetes-plain.svg" },
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Git", icon: "/icons/devicons/git-original.svg" },
      { name: "GitHub", icon: "/icons/devicons/github-original.svg" },
      { name: "GitHub Actions", icon: "/icons/devicons/github-original.svg" },
      { name: "Render", icon: "/icons/devicons/heroku-original.svg" },
    ],
  },
  "Programming Languages": {
    icon: "/icons/devicons/python-original.svg",
    color: "from-amber-500 to-orange-500",
    skills: [
      { name: "TypeScript", icon: "/icons/devicons/typescript-original.svg" },
      { name: "JavaScript", icon: "/icons/devicons/javascript-original.svg" },
      { name: "Python", icon: "/icons/devicons/python-original.svg" },
      { name: "C++", icon: "/icons/devicons/cplusplus-original.svg" },
      { name: "C", icon: "/icons/devicons/c-original.svg" },
      { name: "Java", icon: "/icons/devicons/java-original.svg" },
    ],
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="section-perf section-cosmic-bg relative flex items-center justify-center text-white px-4 py-20 sm:py-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <SectionHeader
          eyebrow="Skills & Tools"
          title="Technical"
          highlight="Arsenal"
          subtitle="My daily production stack and supporting tools across frontend, backend, and cloud."
        />

        <SkillsClient coreStack={coreStack} skillsData={skillsData} />
      </div>
    </section>
  );
};

export default Skills;
