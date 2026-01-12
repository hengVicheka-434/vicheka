import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';

const myLinkedIn = "https://www.linkedin.com/in/heng-vicheka-126668284";
const myGit = "https://github.com/hengVicheka-434";
const myEmail = "h.h.vicheka@gmail.com";

export default function App() {
  return (
    <div className="text-gray-900 bg-background_light">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <footer className="bg-footer text-gray-400 py-12 px-4 text-center font-body">
        <div className="flex justify-center space-x-6 mb-6">
          <Github size={24} className="hover:text-white cursor-pointer" onClick={()=>window.location.href = myGit} />
          <Linkedin size={24} className="hover:text-white cursor-pointer" onClick={()=>window.location.href = myLinkedIn} />
          <Mail size={24} className="hover:text-white cursor-pointer" onClick={()=>window.location.href = `mailto:${myEmail}`}/>
        </div>
        <p>© 2026 Vicheka's Portfolio. Built with React.</p>
      </footer>
    </div>
  );
}