import React from 'react';
import { Github, ExternalLink } from 'lucide-react'; 
import acheivify_logo from '../img/acheivify_logo.png';
import govconnect_logo from '../img/govconnect_logo.png';

const Projects = () => {
  const projects = [
    { 
      title: 'Avheivify', 
      img_src: acheivify_logo, 
      desc: 'A comprehensive business management solution designed to streamline retail operations. Achievify integrates real-time sales tracking with automated inventory updates, providing business owners with instant insights into stock levels and revenue trends through a clean, intuitive dashboard.', 
      tags: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/hengVicheka-434/acheivify', 
      demo: 'https://vheng.infprojects.fhsu.edu/acheivify/index.html' 
    },
    { 
      title: 'GovConnect', 
      img_src: govconnect_logo, 
      desc: 'A civic-tech platform designed to enhance communication between citizens and local government. GovConnect streamlines access to public services, allowing users to report local issues, track community projects, and receive official updates through a centralized, user-friendly digital interface.', 
      tags: ['REACT', 'TAILWIND', 'Node.js', 'API']
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-heading font-bold mb-12 text-center text-accent">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group border rounded-xl overflow-hidden hover:border-gray-300 transition-all shadow-sm hover:shadow-md bg-white">
              <img src={p.img_src} alt={p.title} className={`w-full h-48 object-cover bg-gray-100 group-hover:opacity-90 transition-opacity ${p.demo ? "cursor-pointer" : ""}`}  onClick={()=>p.demo ? window.location.href = p.demo : null}/>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-xl">{p.title}</h3>
                  {/* GitHub Link Icon */}
                  <div className="flex gap-3">
                    {p.github && (
                      <a 
                        href={p.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-500 hover:text-black transition-colors"
                        title="View Source Code"
                      >
                        <Github size={20} /> 
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4">{p.desc}</p>
                
                <div className="flex flex-wrap gap-2">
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

export default Projects;