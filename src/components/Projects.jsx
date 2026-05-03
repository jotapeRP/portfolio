import ProjectsCard from "./ProjectsCard";
import manager from "../assets/manager.png";
import acError from "../assets/ac-error.png";

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <h3 className="text-2xl font-semibold mb-10"> Projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <ProjectsCard
          title="Management System"
          description="System to manage internal processes and workflows."
          image={manager}
          live="https://management-system-mauve.vercel.app/"
          github="https://github.com/jotapeRP/management-system"
        />
        <ProjectsCard
          title="AC-Error"
          description="A simple error handling application for AC systems."
          image={acError}
          live="https://erros-ar-condicionado.vercel.app/"
          github="https://github.com/jotapeRP/erros-ar-condicionado"
        />
      </div>
    </section>
  );
};

export default Projects;
