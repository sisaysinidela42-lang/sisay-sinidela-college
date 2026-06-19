import React, { useState } from 'react';
import { Search, Calendar, MapPin, Clock, Sparkles, Filter, CheckCircle2, UserCheck } from 'lucide-react';
import { CollegeEvent } from '../types';

interface AdmissionsAndEventsProps {
  onApplyClick: () => void;
}

export default function AdmissionsAndEvents({ onApplyClick }: AdmissionsAndEventsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'academic' | 'sports' | 'seminar' | 'arts'>('all');
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [registrationMessage, setRegistrationMessage] = useState<string | null>(null);

  const admissionSteps = [
    {
      step: '01',
      title: 'Choose Program & Major',
      description: 'Explore our six premier departments to identify your perfect academic specialty and matching career outcomes.',
    },
    {
      step: '02',
      title: 'Submit Academic Credentials',
      description: 'Fill out our secure online registration portal and safely upload secondary transcripts, letters, and portfolios.',
    },
    {
      step: '03',
      title: 'Virtual Consultation & Interview',
      description: 'Engage in a 1-on-1 strategic dialogue with a faculty mentor to discover our unique research initiatives.',
    },
    {
      step: '04',
      title: 'Accept Offer & Onboarding',
      description: 'Receive your official academic letter, secure financial scholarships, and register for student housing programs.',
    },
  ];

  const initialEvents: CollegeEvent[] = [
    {
      id: 'evt-1',
      title: 'Summer AI Robotics Summit 2026',
      date: 'July 14, 2026',
      time: '09:00 AM - 04:00 PM',
      location: 'Main Auditorium & Innovation Lab',
      category: 'academic',
      description: 'A collection of student-led panels demonstrating autonomous neural-navigation robots, under the mentorship of our Computer Science chairs.',
      speaker: 'Dr. Michael Chen',
    },
    {
      id: 'evt-2',
      title: 'Sisay Sinidela CBE Varsity Soccer Cup',
      date: 'July 28, 2026',
      time: '05:30 PM - 08:30 PM',
      location: 'Central Campus Athletic Field',
      category: 'sports',
      description: 'Cheer for the Southern Stars soccer team as they tackle territorial rivals in the annual regional collegiate championship finals.',
    },
    {
      id: 'evt-3',
      title: 'Collegiate Chamber Orchestra Concert',
      date: 'August 06, 2026',
      time: '07:00 PM - 09:30 PM',
      location: 'Vanguard Hall for Performing Arts',
      category: 'arts',
      description: 'A stellar evening showcasing neo-classical symphonies, woodwinds ensembles, and classical literature readings.',
    },
    {
      id: 'evt-4',
      title: 'Strategic Venture Building Workshop',
      date: 'August 19, 2026',
      time: '02:00 PM - 05:00 PM',
      location: 'Corporate Suite, School of Business',
      category: 'seminar',
      description: 'Acquire real-market knowledge on startup funding, cap table structures, and building investment proposals.',
      speaker: 'Venture Capitalist Jane Sterling',
    },
    {
      id: 'evt-5',
      title: 'Biomedical Innovation Seminar',
      date: 'September 02, 2026',
      time: '10:00 AM - 12:30 PM',
      location: 'Hall B, Health Sciences Research Complex',
      category: 'seminar',
      description: 'Deep analytical discussion evaluating modern CRISPR therapeutics, advanced clinical nursing ethics, and bio-tech growth.',
      speaker: 'Prof. Arthur Sterling',
    }
  ];

  const handleRegisterEvent = (eventId: string, eventTitle: string) => {
    if (registeredEventIds.includes(eventId)) {
      setRegistrationMessage(`You are already signed up for ${eventTitle}!`);
    } else {
      setRegisteredEventIds([...registeredEventIds, eventId]);
      setRegistrationMessage(`Successfully registered! We have sent a confirmation pass for ${eventTitle} to your email address.`);
    }
    // Auto clear registration success message
    setTimeout(() => {
      setRegistrationMessage(null);
    }, 4500);
  };

  const filteredEvents = initialEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || event.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="relative overflow-hidden divide-y divide-slate-100">
      
      {/* 1. Admissions Subsection */}
      <div id="admissions" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left intro text & CTA banner */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase">Future Candidates</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 tracking-tight">
                Your Academic Journey Begins Here
              </h2>
              <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                We are actively accepting applications for the Fall 2026 Academic Term. Our admissions process is designed to celebrate diverse backgrounds, academic passions, and motivated community drivers.
              </p>

              <div className="p-6 bg-sky-50 rounded-2xl border border-sky-100 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-500 text-white rounded-lg animate-pulse">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-base">Key Admission Deadlines</h4>
                </div>
                
                <div className="space-y-2 text-sm text-slate-700">
                  <p className="flex justify-between border-b border-sky-100/60 pb-1">
                    <span className="font-medium text-slate-500">Early Decision:</span>
                    <span className="font-bold text-sky-700">October 15, 2026</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="font-medium text-slate-500">Regular Undergraduate:</span>
                    <span className="font-bold text-sky-700">January 10, 2027</span>
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onApplyClick}
                  className="px-8 py-4 bg-sky-600 text-white font-bold rounded-xl shadow-lg hover:bg-sky-700 hover:shadow-sky-600/30 active:scale-95 transition-all"
                >
                  Start Your Application Now
                </button>
              </div>
            </div>

            {/* Right steps card grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              {admissionSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 hover:bg-white hover:shadow-md hover:-translate-y-1"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-display font-black text-3xl text-sky-100 group-hover:text-sky-200">
                      {item.step}
                    </span>
                    <div className="h-1.5 w-10 bg-sky-500/20 rounded-full" />
                  </div>
                  
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* 2. Events Subsection */}
      <div id="events" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Subsection Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 text-left">
            <div>
              <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase">What’s Happening</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2">
                Upcoming College Events
              </h2>
              <p className="text-slate-500 mt-2 text-sm md:text-base max-w-xl">
                Stay updated on public seminars, cultural artistic assemblies, athletic challenges, and collaborative tech summits.
              </p>
            </div>

            {/* Inputs & Filters */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-xs font-sans text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Mobile Filter toggle selection */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                {(['all', 'academic', 'sports', 'seminar', 'arts'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize tracking-wide transition-all ${
                      activeCategory === cat
                        ? 'bg-white text-sky-600 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive feedback alert */}
          {registrationMessage && (
            <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-sm justify-between shadow-sm animate-bounce">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>{registrationMessage}</span>
              </div>
              <button onClick={() => setRegistrationMessage(null)} className="font-bold hover:text-emerald-900 transition">
                &times;
              </button>
            </div>
          )}

          {/* Events Listings Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
              {filteredEvents.map((evt) => {
                const isRegistered = registeredEventIds.includes(evt.id);
                return (
                  <div
                    key={evt.id}
                    className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6"
                  >
                    {/* Event Calendar visual badge */}
                    <div className="md:w-32 shrink-0 py-6 px-4 bg-sky-50 rounded-2xl text-center flex flex-col justify-center items-center h-fit border border-sky-100">
                      <Calendar className="h-6 w-6 text-sky-600 mb-2" />
                      <span className="font-display font-bold text-sky-900 text-sm md:text-base leading-none">
                        {evt.date.split(',')[0]}
                      </span>
                      <span className="text-slate-500 text-[11px] font-semibold uppercase mt-1">
                        {evt.date.split(',')[1]?.trim()}
                      </span>
                    </div>

                    {/* Event Detailed Fields */}
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        {/* Event Category Tag */}
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-3 ${
                          evt.category === 'academic' ? 'bg-sky-100 text-sky-700' :
                          evt.category === 'sports' ? 'bg-indigo-100 text-indigo-700' :
                          evt.category === 'seminar' ? 'bg-amber-100 text-amber-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {evt.category}
                        </span>

                        <h3 className="font-display font-bold text-lg md:text-xl text-slate-900 tracking-tight leading-snug">
                          {evt.title}
                        </h3>

                        <p className="mt-2.5 text-slate-500 text-xs md:text-sm leading-relaxed line-clamp-3">
                          {evt.description}
                        </p>

                        <div className="mt-4 space-y-1.5 text-xs text-slate-500 font-medium">
                          <p className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                            <span>{evt.time}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                            <span>{evt.location}</span>
                          </p>
                          {evt.speaker && (
                            <p className="flex items-center gap-1.5 pt-1 text-slate-700 italic">
                              <UserCheck className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                              <span>Led by: {evt.speaker}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Register CTA Button */}
                      <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end">
                        <button
                          onClick={() => handleRegisterEvent(evt.id, evt.title)}
                          className={`px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 ${
                            isRegistered
                              ? 'bg-emerald-100 text-emerald-800 cursor-not-allowed flex items-center gap-1.5'
                              : 'bg-slate-900 text-white hover:bg-sky-600 active:scale-95'
                          }`}
                          disabled={isRegistered}
                        >
                          {isRegistered ? 'Registered Check' : 'Register Free Pass'}
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl text-center max-w-xl mx-auto border border-slate-100 shadow-sm">
              <p className="text-slate-400 text-lg font-medium mb-3">No upcoming events matched or search queries.</p>
              <button
                onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
                className="py-2.5 px-5 bg-sky-50 text-sky-600 rounded-xl font-semibold text-xs capitalize hover:bg-sky-100 transition"
              >
                Clear all filters
              </button>
            </div>
          )}

        </div>
      </div>

    </section>
  );
}
