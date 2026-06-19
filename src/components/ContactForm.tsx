import React, { useState } from 'react';
import { User, Mail, Phone, Tag, MessageSquare, Send, CheckCircle2, MapPin, Building, Clock, Landmark } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: 'MATAYA GENERAL HOTEL',
    email: 'MATAYA2018@GMAIL.COM',
    phone: '+251916711577',
    subject: 'admissions',
    message: 'WELL COME TO MATAYA GENERAL HOTEL,WE ARE READY TO SERVE YOU WITH THE BEST SERVICE IN THE WORLD,WE ARE LOCATED IN KONSO TOWN,NEAR KONSO POLICE STATION,FOR MORE INFORMATION CONTACT US ON +251916711577 OR +251716100264',

  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) {
      tempErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 3) {
      tempErrors.fullName = 'Please enter your full first and last name.';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email Address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Please enter a valid academic/personal email address.';
      }
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone Number is required.';
    } else {
      const phoneRegex = /^[+]?[0-9\s\-()]{7,15}$/;
      if (!phoneRegex.test(formData.phone)) {
        tempErrors.phone = 'Please enter a valid phone number (e.g. +1 555-0199).';
      }
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please input your core question or program inquiry.';
    } else if (formData.message.trim().length < 15) {
      tempErrors.message = 'Inquiry message must be at least 15 characters.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // clear error for that field immediately if valid
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate API submit latency
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        // Clear Form fields
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          subject: 'admissions',
          message: '',
        });
      }, 1200);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-sky-200/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-100/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Subsection Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-sky-600 tracking-wider uppercase">Connect With Us</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 tracking-tight mt-2">
            Get in Touch
          </h2>
          <p className="text-slate-500 mt-4 text-base md:text-lg">
            Whether you are a prospective high school applicant, transfer student, or corporate researcher, our counselors are ready to answer your questions.
          </p>
        </div>

        {/* Form and Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Info Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-sky-950 text-white rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between shadow-xl text-left relative overflow-hidden">
            
            {/* Visual background sparkles */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[60px] pointer-events-none" />
            
            <div className="relative z-10 space-y-10">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/10 rounded-2xl text-sky-300">
                  <Landmark className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display font-medium text-white text-base leading-normal">Sisay Sinidela CBE Campus</h3>
                  <p className="text-xs text-sky-200 uppercase tracking-widest font-bold">Office of Admissions (Konso)</p>
                </div>
              </div>

              {/* Contact Specific details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm tracking-wide text-slate-300 uppercase">Main Location</h4>
                    <p className="text-slate-200 text-sm mt-1 leading-normal">
                      105 University Parkway, Suite A <br />
                      Grandview Heights, CO 80112
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm tracking-wide text-slate-300 uppercase">Phone & Hotlines</h4>
                    <p className="text-slate-200 text-sm mt-1 leading-normal">
                      General Queries: +1 (303) 555-0199 <br />
                      Candidate Hotline: +1 (303) 555-0114
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm tracking-wide text-slate-300 uppercase">Direct Email Contact</h4>
                    <p className="text-sky-300 text-sm mt-1 font-bold">
                      admissions@sisaysinidela-college.edu
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm tracking-wide text-slate-300 uppercase">Business Hours</h4>
                    <p className="text-slate-200 text-sm mt-1 leading-normal">
                      Monday – Friday: 08:30 AM – 05:00 PM CST <br />
                      Saturday Consultation: Closed / Online Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Placeholder Card */}
            <div className="relative z-10 mt-12 p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-sky-500/10 rounded-xl text-sky-300 shrink-0">
                <Building className="h-5 w-5" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-white">Campus Tours Active</p>
                <p className="text-slate-400 mt-1">Book individual weekend guided visits online today!</p>
              </div>
            </div>

          </div>

          {/* Right Input Form Panel */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 md:p-12 shadow-sm relative overflow-hidden flex flex-col justify-center">
            
            {isSubmitted ? (
              /* Success Anim Card Screen */
              <div className="text-center py-10 space-y-6 animate-in fade-in duration-300">
                <div className="flex justify-center">
                  <div className="p-4 bg-emerald-100 text-emerald-600 rounded-full animate-bounce">
                    <CheckCircle2 className="h-16 w-16" />
                  </div>
                </div>
                
                <h3 className="font-display font-bold text-2xl md:text-3xl text-slate-900 tracking-tight">
                  Inquiry Successfully Received!
                </h3>
                
                <div className="max-w-md mx-auto text-slate-600 text-sm md:text-base leading-relaxed space-y-4">
                  <p>
                    Thank you for reaching out to **Sisay Sinidela College of Business and Economics in Konso**. Your counseling inquiry has been routed directly to the appropriate dean or department advisor.
                  </p>
                  <p className="bg-sky-50 text-sky-800 p-4 rounded-xl border border-sky-100 font-medium text-xs md:text-sm">
                    🎓 **Next Action**: A dedicated admissions officer will connect with you via email or phone within **24 to 48 business hours** to guide your applications or answer questions.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-3 bg-slate-950 text-white font-bold rounded-xl text-sm transition hover:bg-sky-600"
                  >
                    Send Another Response
                  </button>
                </div>
              </div>
            ) : (
              /* Interactive Contact Form fields */
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="text-left">
                    <label htmlFor="fullName" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                      <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Eleanor Vance"
                        className={`w-full bg-white border rounded-xl py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                          errors.fullName ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-200'
                        }`}
                      />
                    </div>
                    {errors.fullName && <p className="text-red-500 text-xs font-medium mt-1.5">{errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div className="text-left">
                    <label htmlFor="email" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. eleanor@example.com"
                        className={`w-full bg-white border rounded-xl py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                          errors.email ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-200'
                        }`}
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs font-medium mt-1.5">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="text-left">
                    <label htmlFor="phone" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +1 (303) 555-1234"
                        className={`w-full bg-white border rounded-xl py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                          errors.phone ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-200'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-xs font-medium mt-1.5">{errors.phone}</p>}
                  </div>

                  {/* Subject Dropdown selectors */}
                  <div className="text-left">
                    <label htmlFor="subject" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                      Subject Inquiry
                    </label>
                    <div className="relative">
                      <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                      <select
                        name="subject"
                        id="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all cursor-pointer appearance-none"
                      >
                        <option value="admissions">Undergraduate Admissions</option>
                        <option value="curriculum">Department Courses & Credits</option>
                        <option value="scholarship">Scholarships & Financial Aid</option>
                        <option value="campus-tour">Campus Guided Visit</option>
                        <option value="other">General Administration</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message Box */}
                <div className="text-left">
                  <label htmlFor="message" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                    Inquiry Details / Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-4 h-4.5 w-4.5 text-slate-400" />
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Share details about your background, the major/department you are interested in, and any specific questions you have..."
                      className={`w-full bg-white border rounded-xl py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all ${
                        errors.message ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {errors.message && <p className="text-red-500 text-xs font-medium mt-1.5">{errors.message}</p>}
                </div>

                {/* Submit Action Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-sky-600 text-white font-bold rounded-xl shadow-lg hover:bg-sky-700 hover:shadow-sky-600/30 active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Submitting details...' : 'Submit Inquiry'}</span>
                    <Send className={`h-4 w-4 ${isSubmitting ? 'animate-bounce' : ''}`} />
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
