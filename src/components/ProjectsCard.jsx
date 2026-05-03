import { motion } from "framer-motion";

const ProjectsCard = ({ title, description, live, github, image }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl transition"
    >
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-zinc-400 mt-2">{description}</p>
      <div className="mt-4 flex gap-4 text-sm">
        <a href={live} target="_blank" className="underline">
          Live
        </a>
        <a href={github} target="_blank" className="underline">
          GitHub
        </a>
      </div>
      <div className="relative mb-4">
        <a href={live} target="_blank">
          <img src={image} className="rounded-xl" />
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition rounded-xl flex items-center justify-center">
            <span className="text-sm">View Project</span>
          </div>
        </a>
      </div>
    </motion.div>
  );
};

export default ProjectsCard;
