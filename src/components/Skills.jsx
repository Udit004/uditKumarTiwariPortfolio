import SkillsClient from './SkillsClient';

// Server Component - No animations, just data
const Skills = () => {
  // Static skills data - no state needed
  const skillsData = {
    "Frontend Development": {
      icon: "/icons/devicons/react-original.svg",
      color: "from-purple-500 to-blue-500",
      skills: [
        { 
          name: "HTML5", 
          icon: "/icons/devicons/html5-original.svg", 
          description: "Semantic markup" 
        },
        { 
          name: "CSS3", 
          icon: "/icons/devicons/css3-original.svg", 
          description: "Advanced styling" 
        },
        { 
          name: "JavaScript", 
          icon: "/icons/devicons/javascript-original.svg", 
          description: "ES6+ features" 
        },
        { 
          name: "React", 
          icon: "/icons/devicons/react-original.svg", 
          description: "Component-based" 
        },
        { 
          name: "TanStack Query", 
          icon: "/icons/devicons/graphql-plain.svg", 
          description: "Server state management" 
        },
        { 
          name: "Zustand", 
          icon: "/icons/devicons/redux-original.svg", 
          description: "State management" 
        },
        { 
          name: "Axios", 
          icon: "/icons/devicons/nodejs-original.svg", 
          description: "HTTP client" 
        },
        { 
          name: "TypeScript", 
          icon: "/icons/devicons/typescript-original.svg", 
          description: "Type safety" 
        },
        { 
          name: "Tailwind CSS", 
          icon: "/icons/devicons/tailwindcss-original.svg", 
          description: "Utility-first" 
        },
        { 
          name: "Next.js", 
          icon: "/icons/devicons/nextjs-original.svg", 
          description: "React framework" 
        }
      ]
    },
    "Backend & Databases": {
      icon: "/icons/devicons/nodejs-original.svg",
      color: "from-emerald-500 to-teal-500",
      skills: [
        { 
          name: "Node.js", 
          icon: "/icons/devicons/nodejs-original.svg", 
          description: "JavaScript runtime" 
        },
        { 
          name: "Express", 
          icon: "/icons/devicons/express-original.svg", 
          description: "Web framework" 
        },
        { 
          name: "MongoDB", 
          icon: "/icons/devicons/mongodb-original.svg", 
          description: "NoSQL database" 
        },
        { 
          name: "MySQL", 
          icon: "/icons/devicons/mysql-original.svg", 
          description: "Relational DB" 
        },
        { 
          name: "Firebase", 
          icon: "/icons/devicons/firebase-plain.svg", 
          description: "Backend service" 
        },
        { 
          name: "PostgreSQL", 
          icon: "/icons/devicons/postgresql-original.svg", 
          description: "SQL database" 
        },
        { 
          name: "FastAPI", 
          icon: "/icons/devicons/python-original.svg", 
          description: "Modern Python API" 
        },
        { 
          name: "Flask", 
          icon: "/icons/devicons/python-original.svg", 
          description: "Python web framework" 
        }
      ]
    },
    "Cloud & DevOps": {
      icon: "/icons/devicons/docker-original.svg",
      color: "from-rose-500 to-pink-500",
      skills: [
        { 
          name: "Vercel", 
          icon: "/icons/devicons/vercel-original.svg", 
          description: "Deployment" 
        },
        { 
          name: "Docker", 
          icon: "/icons/devicons/docker-original.svg", 
          description: "Containerization" 
        },
        { 
          name: "Git", 
          icon: "/icons/devicons/git-original.svg", 
          description: "Version control" 
        },
        { 
          name: "GitHub", 
          icon: "/icons/devicons/github-original.svg", 
          description: "Code hosting" 
        },
        { 
          name: "GitHub Actions", 
          icon: "/icons/devicons/github-original.svg", 
          description: "CI/CD automation" 
        },
        { 
          name: "AWS", 
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", 
          description: "Cloud services" 
        },
        { 
          name: "Render", 
          icon: "/icons/devicons/heroku-original.svg", 
          description: "Cloud platform" 
        },
        { 
          name: "Docker Compose", 
          icon: "/icons/devicons/docker-original.svg", 
          description: "Multi-container" 
        },
        { 
          name: "Kubernetes", 
          icon: "/icons/devicons/kubernetes-plain.svg", 
          description: "Orchestration" 
        }
      ]
    },
    "Programming Languages": {
      icon: "/icons/devicons/python-original.svg",
      color: "from-amber-500 to-orange-500",
      skills: [
        { 
          name: "JavaScript", 
          icon: "/icons/devicons/javascript-original.svg", 
          description: "Dynamic language" 
        },
        { 
          name: "TypeScript", 
          icon: "/icons/devicons/typescript-original.svg", 
          description: "Type safety" 
        },
        { 
          name: "Python", 
          icon: "/icons/devicons/python-original.svg", 
          description: "Versatile" 
        },
        { 
          name: "C", 
          icon: "/icons/devicons/c-original.svg", 
          description: "System programming" 
        },
        { 
          name: "C++", 
          icon: "/icons/devicons/cplusplus-original.svg", 
          description: "OOP language" 
        },
        { 
          name: "Java", 
          icon: "/icons/devicons/java-original.svg", 
          description: "Enterprise" 
        }
      ]
    }
  };

  return (
    <section
      id="skills"
      className="section-perf relative min-h-screen flex items-center justify-center text-white px-4 py-20 overflow-hidden"
    >
      {/* Background Video - Same as About - COMMENTED OUT
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-20"
        >
          <source src="/assets/purpleBackgroundAnimation.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-purple-900/40 to-slate-900/60" />
      </div>
      */}

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        <div className="p-6 sm:p-8 md:p-12">
          {/* Static Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent mb-6">
              Technical Arsenal
            </h2>
            <div className="w-24 sm:w-32 h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto rounded-full mb-8" />
            <p className="text-base sm:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Crafting exceptional digital experiences with cutting-edge technologies and creative innovation
            </p>
          </div>

          {/* Client Component for interactive parts */}
          <SkillsClient skillsData={skillsData} />
        </div>
      </div>
    </section>
  );
};

export default Skills;