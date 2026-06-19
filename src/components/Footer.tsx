import React from 'react';
import { GraduationCap, Twitter, Facebook, Linkedin, Instagram, Youtube, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleQuickScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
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
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-8 border-t border-slate-900 text-left relative overflow-hidden">
      
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          {/* Main University profile */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#home"
              onClick={(e) => handleQuickScroll(e, 'home')}
              className="flex items-center gap-2.5"
            >
              <div className="p-2 bg-sky-600 text-white rounded-xl">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="font-display font-extrabold text-white text-lg md:text-xl tracking-tight">
                Sisay Sinidela <span className="text-sky-400">CBE (Konso)</span>
              </span>
            </a>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Sisay Sinidela College of Business and Economics in Konso is an esteemed institution driving regional innovation, educational access, and compassionate leaders. Discover academic rigor within supportive settings and thrive.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: <Facebook className="h-4.5 w-4.5" />, href: '#', label: 'Facebook' },
                { icon: <Twitter className="h-4.5 w-4.5" />, href: '#', label: 'Twitter' },
                { icon: <Linkedin className="h-4.5 w-4.5" />, href: '#', label: 'LinkedIn' },
                { icon: <Instagram className="h-4.5 w-4.5" />, href: '#', label: 'Instagram' },
                { icon: <Youtube className="h-4.5 w-4.5" />, href: '#', label: 'YouTube' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="p-2.5 bg-slate-900 hover:bg-sky-600 text-slate-400 hover:text-white rounded-xl transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links columns */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide">
              Academic Divisions
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleQuickScroll(e, 'departments')}
                  className="hover:text-sky-400 transition"
                >
                  Computer Science
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleQuickScroll(e, 'departments')}
                  className="hover:text-sky-400 transition"
                >
                  Engineering & Robotics
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleQuickScroll(e, 'departments')}
                  className="hover:text-sky-400 transition"
                >
                  Business Administration
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleQuickScroll(e, 'departments')}
                  className="hover:text-sky-400 transition"
                >
                  Health & Sciences
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide">
              Resources
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#admissions"
                  onClick={(e) => handleQuickScroll(e, 'admissions')}
                  className="hover:text-sky-400 transition"
                >
                  Admissions Deadlines
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  onClick={(e) => handleQuickScroll(e, 'events')}
                  className="hover:text-sky-400 transition"
                >
                  Campus Events Board
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleQuickScroll(e, 'contact')}
                  className="hover:text-sky-400 transition"
                >
                  Scholarships & Funding
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleQuickScroll(e, 'about')}
                  className="hover:text-sky-400 transition"
                >
                  Institution History
                </a>
              </li>
            </ul>
          </div>

          {/* Support and Campus Contacts */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide">
              Admissions Support
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-sky-500 shrink-0 mt-0.5" />
                <span>105 University Parkway, Grandview Heights, CO 80112</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sky-500 shrink-0" />
                <a href="tel:+13035550199" className="hover:text-white transition">
                  +1 (303) 555-0199
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sky-500 shrink-0" />
                <a href="mailto:admissions@sisaysinidela-college.edu" className="hover:text-white transition">
                  admissions@sisaysinidela-college.edu
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-600 text-center sm:text-left">
            &copy; {currentYear} Sisay Sinidela College of Business & Economics (Konso). All rights reserved. Registered Accredited 501(c)(3) Institution.
          </p>

          <div className="flex gap-6 text-xs text-slate-600">
            <a href="#" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition">Sitemap</a>
          </div>

          {/* Dynamic Scroll to top */}
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-slate-900 border border-slate-800 hover:border-sky-500 hover:text-white text-slate-400 rounded-xl transition duration-300"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="h-4 w-4 animate-bounce" />
          </button>
        </div>

      </div>
    </footer>
  );
}
