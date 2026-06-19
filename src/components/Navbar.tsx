import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

interface NavbarProps {
  onApplyClick: () => void;
}

export default function Navbar({ onApplyClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'departments', label: 'Departments' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'events', label: 'Events' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background shading on scroll
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md py-3 border-b border-sky-100'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & University Name */}
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, 'home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className={`p-2 rounded-xl transition-all duration-300 ${
              isScrolled ? 'bg-sky-600 text-white' : 'bg-white/20 text-white group-hover:bg-white group-hover:text-blue-900 border border-white/20'
            }`}>
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className={`font-display font-bold text-sm md:text-base lg:text-lg tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-slate-900' : 'text-white'
            }`}>
              Sisay Sinidela <span className={isScrolled ? 'text-sky-600' : 'text-sky-300'}>College of Business & Economics (Konso)</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleSmoothScroll(e, item.id)}
                  className={`font-sans text-sm font-medium transition-all duration-300 relative py-1 hover:text-sky-500 ${
                    activeSection === item.id
                      ? isScrolled ? 'text-sky-600' : 'text-white font-semibold'
                      : isScrolled ? 'text-slate-600' : 'text-slate-200'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span 
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                        isScrolled ? 'bg-sky-600' : 'bg-white'
                      }`}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Apply Action Button */}
            <button
              onClick={onApplyClick}
              id="nav-apply-btn"
              className={`font-sans text-sm font-semibold tracking-wide leading-none py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md ${
                isScrolled
                  ? 'bg-sky-600 text-white hover:bg-sky-700 shadow-sky-200/50'
                  : 'bg-white text-slate-900 hover:bg-slate-100'
              }`}
            >
              Apply Now
            </button>
          </div>

          {/* Hamburger toggle button for Mobile */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown overlay */}
      <div
        className={`lg:hidden fixed inset-x-0 bg-white/95 backdrop-blur-lg border-b border-sky-100 shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'top-[60px] opacity-100 pointer-events-auto' : '-top-[400px] opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-6 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleSmoothScroll(e, item.id)}
              className={`px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                activeSection === item.id
                  ? 'bg-sky-50 text-sky-600 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onApplyClick();
            }}
            className="mt-2 w-full py-3.5 bg-sky-600 text-white font-semibold rounded-xl text-center shadow-lg hover:bg-sky-700 active:scale-[0.98] transition-all"
          >
            Apply Now
          </button>
        </div>
      </div>
    </nav>
  );
}
