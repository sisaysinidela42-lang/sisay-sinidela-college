import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Compass, Eye, Heart, Milestone, ShieldCheck, Users, GraduationCap, School, Mail, Award, Quote, Upload, RotateCcw, Camera } from 'lucide-react';
import { Stat, CoreValue } from '../types';

export default function About() {
  const [portrait, setPortrait] = useState<string>("/src/assets/images/college_dean_sisay_1781773537482.jpg");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedPortrait = localStorage.getItem("dean_portrait");
    if (savedPortrait) {
      setPortrait(savedPortrait);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError("Please upload a valid image file (.jpg, .png, etc.)");
      return;
    }
    // Limit file size to 3MB for localStorage base64 storage limits
    if (file.size > 3 * 1024 * 1024) {
      setUploadError("Image size should be less than 3MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = event.target?.result as string;
      if (base64String) {
        setPortrait(base64String);
        localStorage.setItem("dean_portrait", base64String);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleReset = () => {
    localStorage.removeItem("dean_portrait");
    setPortrait("/src/assets/images/college_dean_sisay_1781773537482.jpg");
    setUploadError(null);
  };

  const stats: Stat[] = [
    { label: 'Active Students', value: '12,500', suffix: '+', iconName: 'Users' },
    { label: 'Academic Programs', value: '48', suffix: '+', iconName: 'School' },
    { label: 'Faculty Members', value: '350', suffix: '+', iconName: 'GraduationCap' },
    { label: 'Graduation Rate', value: '94', suffix: '%', iconName: 'TrendingUp' },
  ];

  const coreValues: CoreValue[] = [
    {
      title: 'Academic Excellence',
      description: 'We are committed to delivering deep rigour in theoretical understanding and practical hands-on experience.',
      iconName: 'BookOpen',
    },
    {
      title: 'Innovation & Research',
      description: 'Pioneering custom technology applications, scientific inquiry, and innovative solutions for our generation.',
      iconName: 'Compass',
    },
    {
      title: 'Inclusivity & Growth',
      description: 'Fostering a welcoming atmosphere representing all walks of life, supporting tailored academic advising.',
      iconName: 'Heart',
    },
    {
      title: 'Ethical Integrity',
      description: 'Nurturing open transparency, scientific honesty, personal accountability, and community leadership.',
      iconName: 'ShieldCheck',
    },
  ];

  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case 'Users': return <Users className={className} />;
      case 'School': return <School className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Heart': return <Heart className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      default: return <Milestone className={className} />;
    }
  };

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* About Introduction Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Images Layout or Illustration */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-sky-100 rounded-2xl z-0" />
            <div className="absolute -bottom-6 -right-6 w-44 h-44 bg-sky-50 rounded-3xl z-0" />
            
            <div className="relative z-10 transition-transform duration-500 hover:scale-[1.02]">
              <img
                src="/src/assets/images/konso_students_1781771804653.jpg"
                alt="Students studying on campus wearing school uniforms and traditional Konso Kanta dress"
                className="rounded-3xl shadow-xl w-full object-cover object-center aspect-[4/3] border-4 border-white"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Embedded Mini-Badge */}
            <div className="absolute -bottom-4 left-6 z-20 bg-sky-600 text-white p-4 rounded-2xl shadow-lg flex items-center gap-3">
              <Milestone className="h-8 w-8 text-sky-200" />
              <div>
                <p className="text-xl font-bold font-display leading-none">Est. 1984</p>
                <p className="text-xs text-sky-200 mt-1 leading-none">Over 40 Years of Excellence</p>
              </div>
            </div>
          </div>

          {/* History, Mission, and Vision textual section */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase block">About Sisay Sinidela College</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 tracking-tight mt-2">
                A Legacy of Quality, Academic Courage, and Community Empowerment
              </h2>
            </div>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Founded over four decades ago, Sisay Sinidela College of Business and Economics in Konso has evolved from a small regional institute into a premier hub for world-class learning and applied research. Guided by a steadfast dedication to accessible educational excellence, we provide rigorous instruction and hands-on preparation to thrive in today’s complex digital, physical, and global economies.
            </p>

            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-sky-600 shadow-sm transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-sky-100 text-sky-700 rounded-lg">
                      <Compass className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900">Our Mission</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    To provide transformative education through rigorous scholarship, hands-on learning, and a supportive ecosystem that nurtures proactive problem solvers and compassionate community leaders.
                  </p>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-amber-500 shadow-sm transition-all duration-300 hover:shadow-md">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
                      <Eye className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900">Our Vision</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    To stand as a leading beacon of affordable higher education, recognized globally for cross-disciplinary research, deep integrity, diverse campus collaboration, and creative societal contributions.
                  </p>
                </div>
              </div>

              {/* College Motto Statement */}
              <div className="p-6 bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl border-l-4 border-emerald-500 shadow-sm transition-all duration-300 hover:shadow-md flex items-center gap-4">
                <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl shrink-0">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block">Inspirational College Motto</span>
                  <p className="text-slate-800 font-semibold italic mt-1 text-sm md:text-base leading-normal">
                    "To improve our skill and I can do it!"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Statistics Block */}
        <div className="my-20 bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-900/40 via-transparent to-transparent z-0" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            {stats.map((stat, idx) => (
              <div key={stat.label} className={`pt-6 lg:pt-0 ${idx > 1 ? 'border-t md:border-t-0' : ''}`}>
                <div className="flex justify-center mb-3">
                  <div className="p-3 bg-white/10 rounded-xl text-sky-300">
                    {renderIcon(stat.iconName, 'h-6 w-6')}
                  </div>
                </div>
                <p className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight shrink-0">
                  {stat.value}
                  <span className="text-sky-400">{stat.suffix}</span>
                </p>
                <p className="text-slate-400 text-sm md:text-base font-medium mt-1 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* College Leadership Section */}
        <div id="leadership" className="my-24 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase block">College Leadership</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 tracking-tight mt-2">
              Meet Our Dean & General Manager
            </h2>
            <p className="text-slate-500 mt-3 text-sm md:text-base">
              A visionary leader steering the institution toward academic transformation, regional development, and global competitive standing.
            </p>
          </div>

          <div className="bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Picture column */}
              <div 
                className={`lg:col-span-5 relative bg-gradient-to-br transition-all duration-300 flex flex-col items-center justify-center p-8 lg:p-12 ${
                  isDragging ? 'from-sky-200 to-indigo-200 border-2 border-dashed border-sky-400' : 'from-sky-100 to-indigo-100'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur-sm rounded-xl text-sky-600 shadow-sm z-20">
                  <Award className="h-6 w-6" />
                </div>

                <div className="relative aspect-[3/4] w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border-4 border-white transition-transform duration-500 hover:scale-[1.01] group">
                  <img
                    src={portrait}
                    alt="Dean Sisay Sinidela - College Dean & General Manager"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Dynamic Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-90 transition-opacity" />
                  
                  {/* Hover/Drag state Overlay */}
                  {isDragging ? (
                    <div className="absolute inset-0 bg-sky-950/80 backdrop-blur-xs flex flex-col items-center justify-center text-white p-4 text-center select-none animate-fade-in">
                      <Upload className="h-12 w-12 text-sky-400 animate-bounce mb-2" />
                      <p className="font-bold text-sm">Drop your photo here!</p>
                      <p className="text-xs text-sky-300 mt-1">To use your official unedited portrait</p>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white gap-2 p-4 text-center">
                      <Camera className="h-8 w-8 text-sky-400" />
                      <p className="font-bold text-xs md:text-sm">Direct Portrait Upload</p>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all shadow-md"
                      >
                        Select Image file
                      </button>
                      <p className="text-[10px] text-slate-300">or Drag & Drop photo here</p>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 text-white text-left pointer-events-none group-hover:opacity-20 transition-opacity">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-sky-300 leading-none">Official Portrait</p>
                    <p className="text-sm font-bold mt-1 leading-tight">Sisay Sinidela CBE (Konso)</p>
                  </div>
                </div>

                {/* Upload Action buttons under the portrait */}
                <div className="mt-4 flex flex-col items-center gap-2 w-full max-w-sm">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    className="hidden" 
                  />
                  
                  <div className="flex gap-2 w-full">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 py-2 px-3 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 shadow-sm transition flex items-center justify-center gap-1.5"
                    >
                      <Upload className="h-3.5 w-3.5 text-sky-600" />
                      Upload Portrait Image
                    </button>

                    {portrait !== "/src/assets/images/college_dean_sisay_1781773537482.jpg" && (
                      <button
                        onClick={handleReset}
                        title="Reset to original placeholder"
                        className="py-2 px-3 bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-700 text-xs font-bold rounded-xl border border-red-100 transition flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    )}
                  </div>

                  {uploadError && (
                    <div className="p-2.5 bg-red-50 text-red-800 rounded-xl border border-red-100 text-[11px] font-semibold text-center w-full shadow-sm animate-shake">
                      ⚠️ {uploadError}
                    </div>
                  )}

                  <p className="text-[10px] text-slate-500 text-center leading-normal">
                    Supports JPG, PNG, WEBP. Convert, crop or drop your original photograph directly.
                  </p>
                </div>
              </div>

              {/* Message / Bio column */}
              <div className="lg:col-span-7 p-8 md:p-12 lg:p-14 flex flex-col justify-center text-left">
                <div className="flex items-start gap-4 mb-6">
                  <Quote className="h-10 w-10 text-sky-500/30 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
                      Dean Sisay Sinidela
                    </h3>
                    <p className="text-sky-600 font-semibold text-sm md:text-base mt-0.5">
                      College Dean & General Manager
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                  <p>
                    "Welcome to <strong className="text-slate-950">Sisay Sinidela College of Business and Economics in Konso</strong>! Our primary objective is to forge a path of high academic caliber, research prominence, and profound socio-economic progress in the region and throughout Ethiopia."
                  </p>
                  <p>
                    "By closely aligning our actions with our foundational college motto, <strong className="text-emerald-700 font-semibold italic">‘To improve our skill and I can do it!’</strong>, we ensure our students acquire practical business-building, economical reasoning, and tech-driven leadership. We invite you to explore our campus, study hard, and unleash your boundless talents."
                  </p>
                </div>

                {/* Dean particulars */}
                <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap gap-6 items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contact Administration</p>
                    <div className="flex items-center gap-2 mt-1 text-slate-700 hover:text-sky-600 transition">
                      <Mail className="h-4 w-4 text-sky-500" />
                      <a href="mailto:dean@sisaysinidela-college.edu" className="text-sm font-bold">
                        dean@sisaysinidela-college.edu
                      </a>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100/50 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold font-display uppercase tracking-wider">Dean’s Office Active</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Our Core Values Sub-Grid */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase">Our Foundations</span>
            <h2 className="font-display font-bold text-3xl text-slate-950 mt-2">Core Values</h2>
            <p className="text-slate-500 mt-3 text-base">
              At the heart of every class, academic endeavor, research publication, and policy stand our founding guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => (
              <div 
                key={value.title}
                className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 transition-all duration-300 hover:bg-white hover:shadow-xl hover:border-sky-100 hover:-translate-y-1 text-left"
              >
                <div className="p-3 w-fit rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300 mb-6">
                  {renderIcon(value.iconName, 'h-6 w-6')}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-sky-600 transition-colors duration-300 mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
