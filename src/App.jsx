import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ProjectsCard from "./components/ProjectsCard";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <div className=" min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </div>
  );
}

export default App;
