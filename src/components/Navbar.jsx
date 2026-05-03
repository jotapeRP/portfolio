const Navbar = () => {
  return (
    <nav className="sticky top-0 backdrop-blur-md bg-zinc-950/70 z-50 py-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto px-6">
        <h1 className="font-bold">João.dev</h1>
        <ul className="flex gap-6 text-sm text-zinc-400">
          <li>
            <a href="projects">Projects</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
