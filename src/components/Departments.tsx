import React, { useState } from 'react';
import { Cpu, Code, BarChart3, HeartPulse, BookOpenCheck, BrainCircuit, X, Check, Target, GraduationCap } from 'lucide-react';
import { Department } from '../types';

export default function Departments() {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  const departments: Department[] = [
    {
      id: 'cs',
      name: 'Computer Science & AI',
      shortDesc: 'Pioneer the future of computing, machine learning, decentralized networks, and smart systems architecture.',
      longDesc: 'The Department of Computer Science & Artificial Intelligence delivers peerless training in algorithms, artificial intelligence, software design, cybersecurity, and cloud platforms. Under student-centered faculty guides, you will construct modern mobile systems, evaluate complex cryptographic algorithms and train neural net paradigms in elite innovation labs.',
      iconName: 'Code',
      curriculum: [
        'Introduction to Neural Networks & AI',
        'Data Structures & Advanced Algorithms',
        'Advanced Software Architecture',
        'Database Engines & Big Data Analytics',
        'Cryptographic Principles & Network Security',
      ],
      careers: [
        'Senior Software Engineer / Architect',
        'AI Research Scientist / Engineer',
        'Full-Stack Developer',
        'Cybersecurity Specialist',
        'Data Scientist & Analytics Lead',
      ],
    },
    {
      id: 'eng',
      name: 'Engineering & Robotics',
      shortDesc: 'Build resilient solutions in electrical networks, modern civil structural safety, and high-fidelity robotics systems.',
      longDesc: 'Our award-winning Engineering divisions prepare students to design tomorrow’s hardware, sustainable urban development projects, and sensory-guided robotics. With heavy emphasis on physical prototyping and 3D simulation tools, you’ll learn the foundations of thermodynamics, electrical circuits, and mechatronic design.',
      iconName: 'Cpu',
      curriculum: [
        'Robotics & Autonomous Control Systems',
        'Fluid Dynamics & Heat Transfer',
        'Microcontroller & Embedded Systems',
        'Structural Design & Civil Mechanics',
        'Materials Science & Renewable Testing',
      ],
      careers: [
        'Robotics Engineer',
        'Aerospace / Systems Integrator',
        'Civil Project Planner',
        'Automation Tech Consultant',
        'Renewable Power Grid Designer',
      ],
    },
    {
      id: 'biz',
      name: 'Business Administration',
      shortDesc: 'Drive high-impact entrepreneurial endeavors, global investment strategies, and strategic marketing models.',
      longDesc: 'The School of Business prepares agile leaders ready to navigate digital finance, corporate resource planning, human capital stewardship, and fast-paced venture creation. Case-study methodologies and virtual trading room competitions anchor a modern business environment.',
      iconName: 'BarChart3',
      curriculum: [
        'Quantitative Market Analytics',
        'Entrepreneurial Finance & Venture Capital',
        'Strategic Human Resource Management',
        'Digital Consumer Branding & Ads',
        'Operations Strategy & Supply Networks',
      ],
      careers: [
        'Financial Analyst / Investment Manager',
        'Operations Director',
        'Chief Marketing Strategist',
        'Startup Founder / Venture Builder',
        'Management Consultant',
      ],
    },
    {
      id: 'health',
      name: 'Health & Nursing Sciences',
      shortDesc: 'Practice outstanding clinical care, preventative public health programs, and biological research.',
      longDesc: 'Our Health Sciences track combines intense molecular biology education with simulated emergency clinical scenarios. You will gain actual clinical confidence inside physical simulation hospital settings and regional healthcare clinics.',
      iconName: 'HeartPulse',
      curriculum: [
        'Human Anatomy & Pathophysiology',
        'Advanced Clinical Nursing Practice',
        'Pharmacology & Safe Dosage Calculation',
        'Epidemiology & Global Public Health',
        'Medical Bioethics & Policy Governance',
      ],
      careers: [
        'Registered Nurse (RN) / Clinical Specialist',
        'Healthcare System Administrator',
        'Public Health Analyst',
        'Biomedical Lab Technologist',
        'Clinical Research Coordinator',
      ],
    },
    {
      id: 'edu',
      name: 'Education & Psychology',
      shortDesc: 'Shape minds of next generations with cognitive psychology tools and curriculum design strategies.',
      longDesc: 'The Department of Education prepares responsive educators and school administrators. We merge research on childhood behavioral psychology with modern electronic teaching aids, emphasizing special needs support and multi-modal instructional design.',
      iconName: 'BookOpenCheck',
      curriculum: [
        'Cognitive Development & Learning Psychology',
        'Curriculum Design & Dynamic Assessment',
        'Educational Equity & Inclusive Classrooms',
        'Digital Integration in Modern Schools',
        'Special Education Foundations',
      ],
      careers: [
        'K-12 Lead Educator',
        'Educational Software designer',
        'School Counselor / Psychologist',
        'Instructional Design Expert',
        'Curriculum Specialist',
      ],
    },
    {
      id: 'arts',
      name: 'Arts & Humanities',
      shortDesc: 'Explore creative literature, history, design languages, philosophy, and interactive digital graphics.',
      longDesc: 'Diving deep into core human questions, history, art, and philosophy, students cultivate profound critical thinking and creative expression. Graduates excel in creative writing, media arts, public relations, and editorial roles.',
      iconName: 'BrainCircuit',
      curriculum: [
        'Narrative Construction & Graphic Design',
        'Global History & Contemporary Thought',
        'Critical Philosophy & Epistemology',
        'Creative Writing and Public Speaking',
        'Digital Media Production & Video',
      ],
      careers: [
        'Creative Director / Graphic Lead',
        'Public Relations Director',
        'Editorial Director / Journalist',
        'Cultural Advisor / Museum Curator',
        'Communication Specialist',
      ],
    },
  ];

  const getIcon = (name: string) => {
    const props = { className: "h-7 w-7" };
    switch (name) {
      case 'Code': return <Code {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'BarChart3': return <BarChart3 {...props} />;
      case 'HeartPulse': return <HeartPulse {...props} />;
      case 'BookOpenCheck': return <BookOpenCheck {...props} />;
      case 'BrainCircuit': return <BrainCircuit {...props} />;
      default: return <GraduationCap {...props} />;
    }
  };

  return (
    <section id="departments" className="py-24 bg-slate-50 relative">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-200/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase">Our Academic Units</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 tracking-tight mt-2">
            Explore Our World-Class Departments
          </h2>
          <p className="text-slate-500 mt-4 text-base md:text-lg">
            Choose from six specialized pathways designed to match modern intellectual curiosity with high-demand professional outcomes.
          </p>
        </div>

        {/* Departments Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                {/* Department Icon Box */}
                <div className="p-4 w-fit rounded-2xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all duration-500 mb-6">
                  {getIcon(dept.iconName)}
                </div>

                <h3 className="font-display font-bold text-xl text-slate-925 group-hover:text-sky-600 transition-colors duration-300">
                  {dept.name}
                </h3>

                <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-3">
                  {dept.shortDesc}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50">
                <button
                  onClick={() => setSelectedDept(dept)}
                  className="font-sans text-xs md:text-sm font-bold text-sky-600 hover:text-sky-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  Explore Curriculum & Careers &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Modal */}
        {selectedDept && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Overlay backdrop */}
            <div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
              onClick={() => setSelectedDept(null)}
            />

            {/* Modal Body card */}
            <div className="relative bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl p-6 md:p-10 z-10 overflow-y-auto max-h-[90vh] text-left animate-in fade-in zoom-in-95 duration-200">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedDept(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-sky-50 text-sky-600 shrink-0">
                  {getIcon(selectedDept.iconName)}
                </div>
                <div>
                  <span className="text-xs font-semibold text-sky-600 tracking-wider uppercase">Academic Unit Profile</span>
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-slate-950 mt-1">
                    {selectedDept.name}
                  </h3>
                </div>
              </div>

              {/* Modal Overview */}
              <div className="mb-8">
                <h4 className="font-display font-semibold text-sm text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Target className="h-4 w-4" /> Overview & Philosophy
                </h4>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {selectedDept.longDesc}
                </p>
              </div>

              {/* Two Column Grid: Curriculum & Career Paths */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
                {/* Sample Curriculum */}
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide mb-4">
                    Sample Undergraduate Curriculum
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedDept.curriculum.map((course) => (
                      <li key={course} className="flex items-start gap-2.5 text-slate-600 text-sm">
                        <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prominent Career Paths */}
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide mb-4">
                    Target Professional Career Paths
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedDept.careers.map((career) => (
                      <li key={career} className="flex items-start gap-2.5 text-slate-600 text-sm">
                        <span className="font-mono text-sky-600 font-bold tracking-widest shrink-0 text-xs">GO_</span>
                        <span className="font-semibold">{career}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Modal Action */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedDept(null);
                    // scroll to contact form / admissions
                    const admissionEl = document.getElementById('admissions');
                    if (admissionEl) {
                      const offsetPosition = admissionEl.getBoundingClientRect().top + window.scrollY - 80;
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-3 bg-sky-600 text-white font-bold text-sm rounded-xl hover:bg-sky-700 active:scale-95 hover:scale-[1.01] transition-all"
                >
                  Inquire For Admissions &rarr;
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
