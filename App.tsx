
import React, { useState } from 'react';
import { JUNAID_DATA, SOCIAL_LINKS, MADRASA_DATA, FOUNDATION_DATA } from './constants';
import AboutModal from './components/AboutModal';
import AIAssistant from './components/AIAssistant';
import { ExternalLink, Mail, MessageCircle, Send, Phone, BookOpen, MapPin, Heart, Users, ChevronRight, User, GraduationCap, CheckCircle2, School, LibraryBig, Crown, PhoneCall } from 'lucide-react';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Helper to format phone for links
  const formatPhone = (phone: string) => {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    // If it starts with 0 and has 11 digits, assume Bangladesh and prepend 88
    if (digits.length === 11 && digits.startsWith('0')) {
      return `88${digits}`;
    }
    return digits;
  };

  return (
    <div className="min-h-screen font-sans selection:bg-white selection:text-black">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_#1e293b,_#0b1220)] -z-10" />

      {/* Header / Hero Section */}
      <header className="pt-20 pb-12 px-4 flex justify-center">
        <div className="w-full max-w-[500px] bg-gradient-to-br from-[#0b1220] to-[#0b1220] rounded-[30px] p-8 md:p-12 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-white/5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6 animate-in slide-in-from-bottom duration-500">
            {JUNAID_DATA.name}
          </h1>

          <div className="inline-flex gap-3 p-2 px-4 border-2 border-white rounded-full bg-white/5 backdrop-blur-md mb-8">
            {SOCIAL_LINKS.slice(0, 5).map((link) => (
              <a 
                key={link.name}
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                title={link.name}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white hover:bg-white hover:text-black transition-all duration-300"
              >
                {link.isCustom ? (
                  <span className="text-[10px] font-bold">imo</span>
                ) : (
                  <i className={`fa-brands ${link.icon} text-sm`}></i>
                )}
              </a>
            ))}
          </div>

          <p className="text-xs md:text-sm font-medium tracking-[0.2em] text-white/70 mb-8 uppercase leading-relaxed">
            {JUNAID_DATA.titles.join(' • ')}
          </p>

          <button 
            onClick={() => window.open('https://whatsapp.com/channel/0029VbBZUMb7YSd58Z5E0J1F', '_blank')}
            className="bg-white text-black px-8 py-4 rounded-full text-sm font-bold shadow-xl hover:scale-105 active:scale-95 transition-all uppercase"
          >
            VISIT MY CHANNEL
          </button>

          <div className="mt-8 text-[10px] font-medium text-white/40 uppercase tracking-widest border-t border-white/5 pt-6">
            Verified Official Profile — Identity Secured & Permanent
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 pb-20">
        <div className="flex flex-col items-center gap-12">
          {/* Junaid Profile "Education Logo" Card */}
          <div 
            onClick={() => setIsModalOpen(true)}
            className="group relative w-full max-w-[420px] bg-gradient-to-br from-[#111827] to-[#0b0f19] rounded-[40px] p-10 shadow-2xl cursor-pointer hover:-translate-y-2 transition-all duration-500 border border-white/5 overflow-hidden"
          >
            {/* Decorative background glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="relative mb-8">
                {/* Outer decorative ring */}
                <div className="absolute inset-0 bg-white/10 rounded-full scale-110 blur-md group-hover:bg-white/20 transition-all duration-500" />
                
                {/* The "Education Logo" container */}
                <div className="relative w-32 h-32 rounded-full bg-white flex flex-col items-center justify-center shadow-2xl border-4 border-white/10 overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                  <div className="flex flex-col items-center text-black">
                    <LibraryBig className="w-12 h-12 mb-1" />
                    <GraduationCap className="w-10 h-10 -mt-2 opacity-80" />
                    <div className="mt-1 text-[8px] font-black uppercase tracking-tighter bg-black text-white px-2 py-0.5 rounded">EDU LOGO</div>
                  </div>
                  {/* Verified badge style element */}
                  <div className="absolute bottom-1 right-1 bg-blue-500 text-white rounded-full p-1 border-2 border-[#111827]">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-black mb-3 tracking-tight text-white group-hover:text-white/90 transition-colors uppercase">
                {JUNAID_DATA.name}
              </h3>
              
              <div className="w-12 h-1 bg-white/20 mb-4 rounded-full" />
              
              <p className="text-sm text-white/50 leading-relaxed font-medium italic max-w-[280px]">
                "{JUNAID_DATA.shortBio}"
              </p>

              <div className="mt-8 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-black text-white/40 tracking-[0.3em] uppercase group-hover:bg-white group-hover:text-black transition-all">
                VIEW FULL IDENTITY
              </div>
            </div>
          </div>

          {/* Education Organization Card */}
          <section className="w-full max-w-[650px] bg-gradient-to-br from-[#111827] to-[#0b1220] rounded-[40px] border border-white/10 overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-black" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight">Our Education Organization Details:</h2>
              </div>

              {/* English Content */}
              <div className="mb-10 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-white/10 text-[10px] font-bold uppercase rounded">English</span>
                  <p className="text-sm font-bold text-white/80">Humble request for help</p>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-white/60 font-light">
                  <p className="font-bold text-white">{MADRASA_DATA.name}</p>
                  <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /> Address: {MADRASA_DATA.address}</p>
                  <p>Our beloved institution {MADRASA_DATA.name} provides religious and general education to numerous poor, helpless and orphaned girls of the area. 70% of the students studying in this madrasa are poor and orphans, and out of the remaining 30%, about 25% of the families are unable to pay their salaries properly.</p>
                  <p className="text-white font-medium italic">Currently, this madrasa is in extreme financial crisis. It has become very difficult for us to continue operating the madrasa without the necessary help. If the madrasa is closed, many girls in this area will be deprived of the light of education and will be deprived of a beautiful future.</p>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />

              {/* Bengali Content */}
              <div className="mb-10 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-white/10 text-[10px] font-bold uppercase rounded">Bangla</span>
                  <p className="text-sm font-bold text-white/80">বিনীত সাহায্যের আবেদন</p>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-white/60 font-light">
                  <p className="font-bold text-white tracking-wide">দারুল ইহসান মহিলা মাদ্রাসা</p>
                  <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /> ঠিকানা: জনাব হাজী মোহাম্মদ লাল্যা মোল্লা বাড়ি, উত্তর কান্দি, মাথাভাঙ্গা, হোমনা, কুমিল্লা।</p>
                  <p>আমাদের প্রিয় দারুল ইহসান মহিলাদ্রাসা-প্রতিষ্ঠানে অসংখ্য মাগরিব, অসহায় ওম এত মেয়েরা দ্বীনি ও সাধারণ শিক্ষা গ্রহণ করছে। এই মাদ্রাসায় অধ্যয়নরত ছাত্র ৭০% গরিব ওম, বাকি ৩০% এর মধ্যেও প্রায় ২৫% পরিবার সঠিকভাবে বেতন পরিশোধে অক্ষম।</p>
                  <p className="text-white font-medium italic">বর্তমানে এই মাদ্রাসাটি তথ্য তথ্যে রয়েছে। সমস্যা ছাড়া মাদ্রাসা পছন্দ করা আমাদের জন্য অত্যন্ত কষ্টকর হয়েছে। যদি মাদ্রাসাটি বন্ধ হয়ে যায়, তাহলে এই অনেক মেয়ে শিক্ষার আলো থেকে বঞ্চিত হবে এবং একটি সুন্দর ভবিষ্যত থেকে চিটকে যাবে। আপনার সাহায্যই হতে পারে এই দ্বীনী প্রতিষ্ঠানের সংস্থা থাকার ব্যবস্থা।</p>
                </div>
              </div>

              {/* Donation & Contact Block */}
              <div className="bg-white/5 rounded-3xl p-6 md:p-8 space-y-6 border border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-[#d81b60] flex items-center justify-center font-bold text-[10px]">bKash</div>
                    <div>
                      <p className="text-[10px] uppercase text-white/40 font-bold tracking-widest">bKash Send Money</p>
                      <p className="text-sm font-mono font-bold">{MADRASA_DATA.bkash}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-black/40 rounded-2xl border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-[#f44336] flex items-center justify-center font-bold text-[10px]">Nagad</div>
                    <div>
                      <p className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Nagad Number</p>
                      <p className="text-sm font-mono font-bold">{MADRASA_DATA.nagad}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-xs text-white/60">
                    <Mail className="w-4 h-4" />
                    <span>Content Email: <a href={`mailto:${MADRASA_DATA.email}`} className="text-white font-medium underline">{MADRASA_DATA.email}</a></span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-white/60">
                    <Phone className="w-4 h-4" />
                    <span>Content WhatsApp: <a href={`https://wa.me/${MADRASA_DATA.whatsapp.replace(/\D/g,'')}`} target="_blank" className="text-white font-medium underline">{MADRASA_DATA.whatsapp}</a></span>
                  </div>
                </div>

                <button 
                  onClick={() => window.open(MADRASA_DATA.facebookLink, '_blank')}
                  className="w-full py-5 bg-white text-black font-black text-sm uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-2 hover:bg-white/90 transition-all transform active:scale-[0.98] shadow-2xl"
                >
                  VISIT <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-8 text-center text-[10px] text-white/30 uppercase tracking-[0.2em] px-4">
                May Allah accept your donation and reward you with good. Amen.
              </p>
            </div>
          </section>

          {/* VP Ibrahim Foundation Card */}
          <section className="w-full max-w-[650px] bg-gradient-to-br from-[#0f172a] to-[#020617] rounded-[40px] border border-white/10 overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-black" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold tracking-tight uppercase">Human aid organization</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">{FOUNDATION_DATA.name}</h3>
                  <div className="flex items-start gap-2 text-white/60 text-sm">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white" />
                    <span>Office: {FOUNDATION_DATA.office}</span>
                  </div>
                </div>

                <p className="text-white/80 text-sm leading-relaxed font-light italic bg-white/5 p-6 rounded-3xl border border-white/5">
                  "{FOUNDATION_DATA.mission}"
                </p>

                {/* Executive Members */}
                <div className="pt-4">
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                    <span className="w-6 h-px bg-white/10" /> Executive Committee Members <span className="w-6 h-px bg-white/10" />
                  </h4>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {FOUNDATION_DATA.members.map((member, idx) => (
                      <div key={idx} className="group p-5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:border-white/20">
                              <User className="w-6 h-6 text-white/60 group-hover:text-white" />
                            </div>
                            <div>
                              <p className="font-bold text-white text-base">{member.name}</p>
                              <p className="text-xs font-bold text-white/40 uppercase tracking-widest">{member.role}</p>
                            </div>
                          </div>
                          
                          <div className="flex flex-col md:items-end gap-3">
                            <div className="text-[10px] text-white/60 space-y-1 text-right">
                              <span className="flex items-center justify-end gap-1"><MapPin className="w-3 h-3" /> {member.address}</span>
                              <span className="flex items-center justify-end gap-1 font-mono"><Phone className="w-3 h-3" /> {member.phone}</span>
                            </div>
                            
                            {/* Member Action Buttons */}
                            <div className="flex items-center gap-2">
                              <a 
                                href={`https://wa.me/${formatPhone(member.phone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-3 py-1.5 bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/20 rounded-lg text-[10px] font-bold transition-all uppercase"
                              >
                                <MessageCircle className="w-3 h-3" /> WhatsApp
                              </a>
                              <a 
                                href={`tel:${formatPhone(member.phone)}`}
                                className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 rounded-lg text-[10px] font-bold transition-all uppercase"
                              >
                                <PhoneCall className="w-3 h-3" /> Call
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FOUNDER SECTION */}
                <div className="mt-12 pt-10 border-t border-white/10">
                   <div className="bg-gradient-to-br from-white/10 to-transparent p-8 rounded-[35px] border border-white/10 relative overflow-hidden group/founder">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Crown className="w-20 h-20 text-white" />
                      </div>
                      
                      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                        {/* Founder Logo/Icon */}
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-2xl border-4 border-white/20 shrink-0">
                          <div className="flex flex-col items-center">
                            <User className="w-10 h-10 text-black" />
                            <span className="text-[8px] font-black text-black">FOUNDER</span>
                          </div>
                        </div>

                        <div className="text-center md:text-left space-y-2">
                          <p className="text-[10px] font-black text-white/40 tracking-[0.4em] uppercase">Organization Founder</p>
                          <h3 className="text-4xl font-black text-white tracking-tighter">{FOUNDATION_DATA.founder.name}</h3>
                          <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">
                            <span className="px-4 py-1.5 bg-white/10 rounded-full text-xs font-bold border border-white/10">
                              {FOUNDATION_DATA.founder.status}
                            </span>
                            <div className="flex items-center gap-4 ml-2">
                              <a 
                                href={`https://wa.me/${formatPhone(FOUNDATION_DATA.founder.whatsapp)}`}
                                target="_blank"
                                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-mono"
                              >
                                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                                {FOUNDATION_DATA.founder.whatsapp}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mt-8">
                        <button 
                          onClick={() => window.open(`https://wa.me/${formatPhone(FOUNDATION_DATA.founder.whatsapp)}`, '_blank')}
                          className="py-4 bg-[#25D366] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-[#25D366]/90 transition-all active:scale-[0.98]"
                        >
                          WHATSAPP <MessageCircle className="w-5 h-5" />
                        </button>
                        <a 
                          href={`tel:${formatPhone(FOUNDATION_DATA.founder.whatsapp)}`}
                          className="py-4 bg-white text-black font-black text-xs uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-white/90 transition-all active:scale-[0.98]"
                        >
                          CALL FOUNDER <PhoneCall className="w-5 h-5" />
                        </a>
                      </div>
                   </div>
                </div>
              </div>

              <div className="mt-12 text-center text-[10px] text-white/20 uppercase tracking-[0.3em]">
                Working together for humanity • {FOUNDATION_DATA.name}
              </div>
            </div>
          </section>
        </div>

        {/* Platforms Grid */}
        <section className="mt-28">
          <h2 className="text-center text-2xl font-bold mb-10 text-white/90 tracking-tight">Digital Presence</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {SOCIAL_LINKS.map((link) => (
              <a 
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-8 bg-white/5 border border-white/5 rounded-[25px] hover:bg-white hover:text-black transition-all group duration-300 shadow-lg"
              >
                {link.isCustom ? (
                  <span className="bg-black text-white px-3 py-1 rounded-md font-bold text-lg group-hover:bg-black group-hover:text-white transition-colors">imo</span>
                ) : (
                  <i className={`fa-brands ${link.icon} text-3xl transition-transform group-hover:scale-110`}></i>
                )}
                <span className="text-xs font-bold tracking-widest uppercase">{link.name}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-white/30 uppercase mb-8">Get In Touch</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:junaid0668478@gmail.com" className="group flex items-center gap-3 px-6 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">Email Content</span>
            </a>
            <a href="https://whatsapp.com/channel/0029VbBZUMb7YSd58Z5E0J1F" target="_blank" className="flex items-center gap-3 px-6 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-medium">WhatsApp</span>
            </a>
            <a href="https://t.me/junaid06684" target="_blank" className="flex items-center gap-3 px-6 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
              <Send className="w-4 h-4" />
              <span className="text-sm font-medium">Telegram</span>
            </a>
          </div>
          <div className="mt-12 h-px w-20 bg-white/10 mx-auto" />
          <p className="mt-12 text-[10px] text-white/20 tracking-widest font-light leading-relaxed">
            © {new Date().getFullYear()} MOHAMMAD JUNAID AHMAD • ALL RIGHTS RESERVED<br/>
            DEDICATED TO SOCIAL SERVICE & MODERN EDUCATION
          </p>
        </div>
      </footer>

      {/* AI Assistant Floating UI */}
      <AIAssistant />

      {/* About Modal */}
      <AboutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* FontAwesome script for icons */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
    </div>
  );
};

export default App;
