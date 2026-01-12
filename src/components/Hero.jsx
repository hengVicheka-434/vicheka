import React from 'react';

const Hero = () => (
  <section id="home" className="min-h-screen flex items-center justify-center bg-background_dark from-blue-50 to-indigo-50 px-4">
    <div className="text-center">
      <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-gray-900 mb-6">
        Hi, I'm <span className="text-accent">Vicheka</span>.
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 font-body">
        Full-Stack Developer | JS/TS Specialist & UI/UX Enthusiast
      </p>
      <button 
        onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
        className="bg-accent text-white px-8 py-3 rounded-[4px] font-semibold hover:bg-accent_hover transition-all shadow-lg hover:shadow-xl"
      >
        View My Work
      </button>
    </div>
  </section>
);


export default Hero;