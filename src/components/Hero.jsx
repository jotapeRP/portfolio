import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 -z-10 blur-3xl opacity-30"
      >
        <div className="w-[500px] h-[500px] bg-purple-600 rounded-full mx-auto" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold"
      >
        <span className="bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
          Frontend Developer
        </span>{" "}
        <br />
        building modern web apps
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-zinc-400 max-w-xl"
      >
        I create responsive and scalable applications using React, Tailwind and
        modern technologies.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex gap-4 ="
      >
        <a
          href="#projects"
          className="bg-white text-black px-6 py-3 rounded-xl font-medium"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="border border-zinc-700 px-6 py-3 rounded-xl"
        >
          Contact
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
