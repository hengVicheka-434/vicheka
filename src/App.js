import React, { useState, useEffect } from 'react';
import { Home, User, Code, Briefcase, ChevronRight, Github, ExternalLink, Mail } from 'lucide-react';

/**
 * COMPONENT: Navbar
 * Handles the smooth scrolling logic and active state
 */
const Navbar = () => {
  const [active, setActive] = useState('home');

  const navItems = [
    { name: 'Home', icon: <Home size={18} />, id: 'home' },
    { name: 'About', icon: <User size={18} />, id: 'about' },
    { name: 'Skills', icon: <Code size={18} />, id: 'skills' },
    { name: 'Projects', icon: <Briefcase size={18} />, id: 'projects' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
      setActive(id);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="font-bold text-xl text-blue-600">MY PORTFOLIO</div>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  active === item.id ? 'text-blue-600' : 'text-gray-600 hover:text-blue-500'
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

/**
 * COMPONENT: Hero Section (Home)
 */
const Hero = () => (
  <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 px-4">
    <div className="text-center">
      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
        Hi, I'm <span className="text-blue-600">Alex</span>.
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
        A passionate developer building modern web experiences. Welcome to my personal showcase.
      </p>
      <button 
        onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
        className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
      >
        View My Work
      </button>
    </div>
  </section>
);

/**
 * COMPONENT: About Section
 */
const About = () => (
  <section id="about" className="py-24 bg-white px-4">
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-48 h-48 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
           <User size={80} className="text-blue-500" />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">About Me</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            I specialize in React development and modern frontend architecture. With a background in design and a heart for clean code, I bridge the gap between aesthetics and functionality.
          </p>
          <p className="text-gray-600 leading-relaxed">
            I am currently focusing on building scalable web applications and exploring the possibilities of AI integration in the developer workflow.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/**
 * COMPONENT: Skills Section
 */
const Skills = () => {
  const skills = [
    { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Firebase'] },
    { category: 'Tools', items: ['Git', 'Docker', 'Figma', 'Vite'] }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">Technical Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((group) => (
            <div key={group.category} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-blue-600 mb-4">{group.category}</h3>
              <ul className="space-y-2">
                {group.items.map(skill => (
                  <li key={skill} className="flex items-center text-gray-700">
                    <ChevronRight size={14} className="text-blue-400 mr-2" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * COMPONENT: Project Showcase
 */
const Projects = () => {
  const projects = [
    { title: 'E-Commerce Dashboard', desc: 'Real-time sales tracking and inventory management.', tags: ['React', 'Chart.js'] },
    { title: 'Social Media App', desc: 'A minimalist social platform with real-time updates.', tags: ['Firebase', 'React'] },
    { title: 'Weather Tracker', desc: 'Detailed weather forecasts with dynamic backgrounds.', tags: ['API', 'CSS Grid'] },
  ];

  return (
    <section id="projects" className="py-24 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group border rounded-2xl overflow-hidden hover:border-blue-500 transition-colors shadow-sm">
              <div className="h-48 bg-gray-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                <Briefcase size={40} className="text-gray-300 group-hover:text-blue-300" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{p.desc}</p>
                <div className="flex gap-2">
                  {p.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold px-2 py-1 bg-gray-100 rounded text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * MAIN APP COMPONENT
 */
export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 text-center">
        <div className="flex justify-center space-x-6 mb-6">
          <Github size={24} className="hover:text-white cursor-pointer" />
          <Mail size={24} className="hover:text-white cursor-pointer" />
        </div>
        <p>© 2026 My Portfolio. Built with React.</p>
      </footer>
    </div>
  );
}