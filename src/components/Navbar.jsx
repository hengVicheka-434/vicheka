import React, { useState } from 'react';
import { Home, User, Code, Briefcase, X, Menu } from 'lucide-react';

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      setIsMenuOpen(false); // Close mobile menu after clicking
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-16">
          <div className="font-bold font-body text-xl text-normal tracking-tight cursor-pointer" onClick={() => scrollToSection('about')}>MY PORTFOLIO</div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-2 text-sm font-body transition-colors ${
                  active === item.id ? 'text-accent_hover' : 'text-gray-600 hover:text-accent'
                }`}
              >
                {/* {item.icon} */}
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-normal hover:text-accent_hover transition-colors p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`md:hidden bg-white border-t border-accent_border transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-64' : 'max-h-0'}`}>
        <div className="px-4 py-4 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="font-body flex items-center gap-4 w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-accent_hover rounded-sm transition-all"
            >
              {/* {item.icon} */}
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;