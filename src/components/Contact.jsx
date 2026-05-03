const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <h3 className="text-2xl font-semibold mb-4">Contact</h3>
      <p className="text-zinc-400">
        Fell free to reach out for opportunities or collaborations
      </p>
      <div className="mt-4 flex gap-6 mb-4">
        <a
          href="https://www.linkedin.com/in/jo%C3%A3o-paulo-prestes-b87304245/"
          target="_blank"
        >
          LinkedIn
        </a>
        <a href="https://github.com/jotapeRP" target="_blank">
          GitHub
        </a>
        <a href="mailto:jotaperp98@gmail.com" target="_blank">
          Email
        </a>
      </div>
      <p className="text-zinc-400">
        I'm currently open to new opportunities and collaborations. Feel free to
        reach out.
      </p>
    </section>
  );
};

export default Contact;
