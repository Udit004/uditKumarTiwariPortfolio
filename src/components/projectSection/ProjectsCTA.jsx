import { Code2, ArrowRight } from "lucide-react";

const ProjectsCTA = () => (
  <div className="ios-glass-card mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shrink-0">
        <Code2 className="text-white" size={22} />
      </div>
      <div>
        <h3 className="text-white font-semibold text-lg">Have a project in mind?</h3>
        <p className="text-gray-400 text-sm">
          Let's build something amazing together. I'm always open to discussing new opportunities.
        </p>
      </div>
    </div>
    
      <a
      href="#contact"
      className="ios-glass-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-medium shrink-0"
    >
      Get In Touch <ArrowRight size={16} />
    </a>
  </div>
);

export default ProjectsCTA;
