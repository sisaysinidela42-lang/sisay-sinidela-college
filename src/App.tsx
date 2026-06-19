import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Departments from './components/Departments';
import AdmissionsAndEvents from './components/AdmissionsAndEvents';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { ArrowUp, Sparkles, GraduationCap, X, Check, ArrowRight } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showPrequalifyModal, setShowPrequalifyModal] = useState(false);
  const [prequalifyStep, setPrequalifyStep] = useState(1);
  const [prequalifyData, setPrequalifyData] = useState({
    program: '',
    educationLevel: '',
    gpa: '',
  });
  const [prequalifyCompleted, setPrequalifyCompleted] = useState(false);

  // Scroll to Top float visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleApplyClick = () => {
    // Open the modern interactive prequalifier assistant modal
    setPrequalifyStep(1);
    setPrequalifyCompleted(false);
    setShowPrequalifyModal(true);
  };

  const handleExploreClick = () => {
    scrollToSection('departments');
  };

  const submitPrequalifier = () => {
    setPrequalifyCompleted(true);
    // After summary, safely close and scroll candidate directly down to Admissions / Contact Form
    setTimeout(() => {
      setShowPrequalifyModal(false);
      scrollToSection('contact');
    }, 3800);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between">
      
      {/* 1. Header/Navigation Bar */}
      <Navbar onApplyClick={handleApplyClick} />

      {/* 2. Main Sections */}
      <main className="flex-1">
        {/* Full-width Hero Banner with background image overlays */}
        <Hero 
          onApplyClick={handleApplyClick} 
          onExploreClick={handleExploreClick} 
        />

        {/* Institution Highlights, Mission, Vision, and live Stats */}
        <About />

        {/* Responsive Departments grid with interactive Curriculum Modals */}
        <Departments />

        {/* Admissions Steps and dynamic Category-filterable Upcoming Events */}
        <AdmissionsAndEvents onApplyClick={handleApplyClick} />

        {/* Premium feedback-driven Inquiry Apply Contact forms */}
        <ContactForm />
      </main>

      {/* 3. Footer Links, Address, & Social integration */}
      <Footer />

      {/* 4. Floating Action: Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-sky-600/90 hover:bg-sky-600 text-white p-3.5 rounded-full shadow-lg hover:shadow-sky-500/30 font-bold transition-all duration-300 hover:scale-110 active:scale-95 border border-sky-500/20 backdrop-blur-sm flex items-center justify-center animate-fade-in"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* 5. Smart Admission Prequalifier Interactive Assistant Modal */}
      {showPrequalifyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md cursor-pointer"
            onClick={() => setShowPrequalifyModal(false)}
          />

          <div className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl p-6 md:p-8 z-10 text-left overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowPrequalifyModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">Admission Assistant</span>
                <p className="font-display font-bold text-lg text-slate-950">Pre-Qualification Program Selector</p>
              </div>
            </div>

            {prequalifyCompleted ? (
              /* Success screen state */
              <div className="text-center py-6 space-y-4 animate-in fade-in duration-300">
                <div className="flex justify-center">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
                    <Check className="h-10 w-10" />
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900">Pre-Qualification Check Complete!</h3>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600 space-y-1.5 text-left max-w-sm mx-auto">
                  <p>✔ **Eligible Program**: {prequalifyData.program}</p>
                  <p>✔ **Education Base**: {prequalifyData.educationLevel}</p>
                  <p>✔ **Estimated Merit**: GPA {prequalifyData.gpa}</p>
                </div>
                <p className="text-slate-400 text-xs italic">
                  Redirecting custom inquiry details to admissions counselors now...
                </p>
              </div>
            ) : (
              /* Questionnaire flow state */
              <div className="space-y-6">
                
                {/* Step indicator */}
                <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
                  <span>Step {prequalifyStep} of 3</span>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((step) => (
                      <span 
                        key={step} 
                        className={`h-1.5 w-6 rounded-full transition-colors ${
                          prequalifyStep >= step ? 'bg-sky-600' : 'bg-slate-100'
                        }`} 
                      />
                    ))}
                  </div>
                </div>

                {/* Step 1: Program of Interest */}
                {prequalifyStep === 1 && (
                  <div className="space-y-4">
                    <h4 className="font-display font-semibold text-base text-slate-900">
                      Which academic program are you considering enrolling in for Fall 2026?
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {[
                        'Computer Science & Artificial Intelligence',
                        'Engineering & Robotics Hardware',
                        'Business Strategy & Entrepreneurship',
                        'Health Sciences & Pre-Nursing Studies',
                        'Education & Applied Class Development'
                      ].map((pgm) => (
                        <button
                          key={pgm}
                          onClick={() => setPrequalifyData({ ...prequalifyData, program: pgm })}
                          className={`w-full py-3.5 px-4 rounded-xl border text-left text-sm font-medium transition ${
                            prequalifyData.program === pgm
                              ? 'border-sky-600 bg-sky-50 text-sky-700 font-semibold'
                              : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          {pgm}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Education Base */}
                {prequalifyStep === 2 && (
                  <div className="space-y-4">
                    <h4 className="font-display font-semibold text-base text-slate-900">
                      What is your highest completed educational background?
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {[
                        'Current High School Student / Graduating senior',
                        'Secondary / High School Graduate',
                        'Assoc / Technical Trade Degree holder',
                        'Transfer undergraduate applicant from other institutions',
                        'Graduate student applicant seeking Master qualifications'
                      ].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setPrequalifyData({ ...prequalifyData, educationLevel: lvl })}
                          className={`w-full py-3.5 px-4 rounded-xl border text-left text-sm font-medium transition ${
                            prequalifyData.educationLevel === lvl
                              ? 'border-sky-600 bg-sky-50 text-sky-700 font-semibold'
                              : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: GPA Range for Scholarships */}
                {prequalifyStep === 3 && (
                  <div className="space-y-4">
                    <h4 className="font-display font-semibold text-base text-slate-900">
                      What is your approximate cumulative GPA? (Helps estimate academic scholarships)
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {[
                        'GPA 3.8 – 4.0 (Dean Merit Scholarship Potential)',
                        'GPA 3.5 – 3.7 (Honors Recognition Scholarship Potential)',
                        'GPA 3.0 – 3.4 (Standard Achievement Scholarship)',
                        'GPA 2.5 – 2.9 (Traditional General Admission Program)',
                        'Prefer not to disclose / Other qualification systems'
                      ].map((range) => (
                        <button
                          key={range}
                          onClick={() => setPrequalifyData({ ...prequalifyData, gpa: range })}
                          className={`w-full py-3.5 px-4 rounded-xl border text-left text-sm font-medium transition ${
                            prequalifyData.gpa === range
                              ? 'border-sky-600 bg-sky-50 text-sky-700 font-semibold'
                              : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step Actions footer */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setPrequalifyStep(prequalifyStep - 1)}
                    disabled={prequalifyStep === 1}
                    className="px-4 py-2 border border-slate-200 text-slate-500 rounded-xl text-sm font-semibold hover:bg-slate-50 active:scale-95 transition disabled:opacity-0"
                  >
                    Back
                  </button>

                  {prequalifyStep < 3 ? (
                    <button
                      onClick={() => setPrequalifyStep(prequalifyStep + 1)}
                      disabled={
                        (prequalifyStep === 1 && !prequalifyData.program) ||
                        (prequalifyStep === 2 && !prequalifyData.educationLevel)
                      }
                      className="px-5 py-2.5 bg-sky-600 text-white rounded-xl text-sm font-semibold hover:bg-sky-700 active:scale-95 transition flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      Next Step <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={submitPrequalifier}
                      disabled={!prequalifyData.gpa}
                      className="px-6 py-3 bg-sky-600 text-white rounded-xl text-sm font-bold hover:bg-sky-700 active:scale-95 transition-all shadow-md shadow-sky-100 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      Complete Assistant Assessment &rarr;
                    </button>
                  )}
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
