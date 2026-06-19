import React from 'react';
import { ArrowRight, Award, Flame, Library } from 'lucide-react';

interface HeroProps {
  onApplyClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onApplyClick, onExploreClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 pt-16"
    >
      {/* Background Image with heavy parallax overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.38] scale-105 transition-all duration-1000"
        style={{
          backgroundImage: 'url("/src/assets/images/konso_landscape_bg_1781772551272.jpg")',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Decorative gradient light layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-0" />
      <div className="absolute -top-[30%] -left-[10%] w-[50%] h-[60%] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[40%] h-[50%] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 text-center flex flex-col items-center">
        {/* Animated Badge */}
        <div className="animate-fade-in inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-sky-200 text-xs md:text-sm font-semibold px-4 py-2 rounded-full mb-8 hover:bg-white/15 transition-all duration-300">
          <Award className="h-4 w-4 text-sky-400" />
          <span>Ranked #1 Regional College for Innovation 2026</span>
        </div>

        {/* Headline */}
        <h1 
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-white tracking-tight leading-none max-w-5xl"
        >
          Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-200 to-sky-300">Future Leaders</span> <br />
          Through Quality Education
        </h1>

        {/* Subheading */}
        <p className="mt-8 text-slate-300 text-base md:text-xl font-normal max-w-3xl leading-relaxed">
          Welcome to Sisay Sinidela College of Business and Economics in Konso, where academic rigor meets infinite support. Explore your passions, build practical skills under world-renowned faculty, and unleash your potential in an atmosphere of creative discovery.
        </p>

        {/* College Motto Badge */}
        <div className="mt-6 inline-flex flex-col items-center gap-1.5 py-3 px-6 bg-sky-950/65 border border-sky-500/30 rounded-2xl backdrop-blur-sm max-w-xl">
          <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest leading-none">Our Official Motto</span>
          <p className="font-display font-medium text-white italic text-base md:text-lg">
            "To improve our skill and I can do it!"
          </p>
        </div>

        {/* Call to Actions */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onApplyClick}
            className="w-full sm:w-auto px-8 py-4 bg-sky-500 text-slate-950 font-bold tracking-wide rounded-xl shadow-lg hover:bg-sky-400 active:scale-95 hover:scale-[1.02] hover:shadow-sky-500/40 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Apply Now
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-white font-semibold rounded-xl border border-white/20 active:scale-95 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            Explore Courses
          </button>
        </div>

        {/* Core USP Ribbon / Highlights */}
        <div className="mt-20 w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-left hover:bg-white/10 transition-all duration-300 group">
            <div className="p-3 rounded-xl bg-sky-500/10 text-sky-300 group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors duration-300 shrink-0">
              <Library className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-white text-lg">World-Class Facilities</h3>
              <p className="mt-1 text-slate-400 text-sm leading-normal">
                State-of-the-art biological labs, advanced robotics workshops, and a fully stocked modern library resource center.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-left hover:bg-white/10 transition-all duration-300 group">
            <div className="p-3 rounded-xl bg-sky-500/10 text-sky-300 group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors duration-300 shrink-0">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-white text-lg">Accredited Excellence</h3>
              <p className="mt-1 text-slate-400 text-sm leading-normal">
                Recognized internationally for highly praised faculty mentors, professional curricula, and top industry accreditations.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-left hover:bg-white/10 transition-all duration-300 group">
            <div className="p-3 rounded-xl bg-sky-500/10 text-sky-300 group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors duration-300 shrink-0">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-white text-lg">Thriving Campus Life</h3>
              <p className="mt-1 text-slate-400 text-sm leading-normal">
                Over 80+ student-led athletic clubs, technological innovation societies, and diverse artistic ensembles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
