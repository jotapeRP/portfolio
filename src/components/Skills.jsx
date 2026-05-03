const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <h3 className="text-2xl font-semibold mb-6">Skills</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
        <div>
          <p className="font-semibold">Frontend</p>
          <p className="text-zinc-400">React, JavaScript, Tailwind</p>
        </div>

        <div>
          <p className="font-semibold">Tools</p>
          <p className="text-zinc-400">Git, Vercel, Figma</p>
        </div>

        <div>
          <p className="font-semibold">Backend Basics</p>
          <p className="text-zinc-400">Node.js, MongoDB</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
