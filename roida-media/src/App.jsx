import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Cpu, 
  Globe, 
  Play, 
  MessageSquare, 
  ChevronRight, 
  Send,
  Shield,
  Briefcase,
  Mail,
  MapPin,
  Activity,
  Video,
  Layout,
  Zap,
  User,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

// --- CUSTOM HOOK FOR SCROLL REVEALS ---
const useReveal = () => {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isRevealed];
};

// --- ANIMATED COMPONENTS ---

const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, isRevealed] = useReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out transform ${
        isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// --- STYLES ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&family=Open+Sans:wght@300;400;600&display=swap');
    
    :root {
      --color-bg: #202020;
      --color-accent: #71CAC2;
      --color-text: #ffffff;
    }

    body {
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: 'Open Sans', sans-serif;
      overflow-x: hidden;
      scroll-behavior: smooth;
    }

    h1, h2, h3, h4, h5, h6 { font-family: 'Montserrat', sans-serif; }

    .glass-panel {
      background: rgba(32, 32, 32, 0.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    /* Marquee Animation */
    .marquee-container {
      overflow: hidden;
      white-space: nowrap;
      position: relative;
    }
    .marquee-content {
      display: inline-flex;
      animation: marquee 30s linear infinite;
    }
    .marquee-content:hover {
      animation-play-state: paused;
    }
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* Hover Effects */
    .hover-zoom-img {
      transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    .group:hover .hover-zoom-img {
      transform: scale(1.05);
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #1a1a1a; }
    ::-webkit-scrollbar-thumb { background: #71CAC2; border-radius: 4px; }
  `}</style>
);

// --- MAIN APP ---
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage navigate={setCurrentPage} />;
      case 'about': return <AboutPage />;
      case 'story': return <StoryPage />;
      case 'work': return <WorkPage />;
      case 'clients': return <ClientsPage />;
      case 'roida-ai': return <AiChatPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage navigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#202020] text-white">
      <GlobalStyles />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full glass-panel transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-white group-hover:bg-[#71CAC2] transition-colors rounded-sm flex items-center justify-center text-[#202020] font-bold font-montserrat text-xl shadow-lg duration-300">R</div>
            <span className="font-montserrat font-bold text-2xl tracking-tight group-hover:tracking-widest transition-all duration-500">ROIDA<span className="text-[#71CAC2]">MEDIA</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {['Home', 'About', 'Story', 'Work', 'Clients', 'ROIDA AI'].map((item) => (
              <button
                key={item}
                onClick={() => setCurrentPage(item.toLowerCase().replace(' ', '-'))}
                className={`text-xs font-bold uppercase tracking-widest hover:text-[#71CAC2] transition-colors relative group ${
                  currentPage === item.toLowerCase().replace(' ', '-') ? 'text-[#71CAC2]' : 'text-gray-300'
                }`}
              >
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#71CAC2] transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-[#71CAC2] text-[#202020] px-6 py-3 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-lg shadow-[#71CAC2]/20 hover:shadow-white/20 transform hover:-translate-y-1"
            >
              Start Growth
            </button>
          </div>

          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#202020] flex flex-col p-8 animate-in slide-in-from-right duration-500">
          <div className="flex justify-between items-center mb-12">
             <span className="font-montserrat font-bold text-2xl text-[#71CAC2]">MENU</span>
             <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} className="text-white hover:text-[#71CAC2] transition-colors" /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Home', 'About', 'Story', 'Work', 'Clients', 'ROIDA AI', 'Contact'].map((item, idx) => (
              <button
                key={item}
                onClick={() => setCurrentPage(item.toLowerCase().replace(' ', '-'))}
                className="text-3xl font-montserrat font-bold text-left hover:text-[#71CAC2] transition-all transform hover:translate-x-4"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="flex-grow">
        {renderPage()}
      </main>

      <footer className="bg-[#151515] border-t border-white/10 pt-20 pb-10">
        <Reveal>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <span className="font-montserrat font-bold text-2xl">ROIDA<span className="text-[#71CAC2]">MEDIA</span></span>
                </div>
                <p className="text-gray-400 leading-relaxed max-w-md mb-6">
                  Inspired by luxury, driven by purpose. We help brands grow with honesty, quality, and long-term partnership.
                </p>
                <div className="flex gap-4">
                  <div className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all cursor-pointer"><Briefcase size={18} /></div>
                  <div className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all cursor-pointer"><Globe size={18} /></div>
                  <div className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all cursor-pointer"><Mail size={18} /></div>
                </div>
              </div>
              <div>
                <h4 className="font-montserrat font-bold text-white mb-6">Company</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                  <li onClick={() => setCurrentPage('about')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Our Leadership</li>
                  <li onClick={() => setCurrentPage('story')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Our Story</li>
                  <li onClick={() => setCurrentPage('clients')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Partners</li>
                </ul>
              </div>
              <div>
                <h4 className="font-montserrat font-bold text-white mb-6">Services</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                  <li onClick={() => setCurrentPage('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Advanced Growth Systems</li>
                  <li onClick={() => setCurrentPage('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">AI Automation</li>
                  <li onClick={() => setCurrentPage('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Media Production</li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-montserrat">
              <p>&copy; 2025 Roida Media. All Rights Reserved.</p>
              <p className="mt-2 md:mt-0">Designed & Engineered in Pune, India.</p>
            </div>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}

// --- PAGES ---

function HomePage({ navigate }) {
  return (
    <>
      {/* Hero Section */}
      <header className="relative py-24 md:py-36 px-6 overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Gradient Background */}
        <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[#71CAC2] rounded-full blur-[150px] opacity-5 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#2a2a2a] border border-white/10 text-[#71CAC2] text-xs font-bold uppercase tracking-widest mb-8 hover:bg-[#71CAC2]/10 transition-colors cursor-default">
              <Zap size={14} /> Where Creativity Meets Purpose
            </div>
          </Reveal>
          
          <Reveal delay={200}>
            <h1 className="font-montserrat font-extrabold text-5xl md:text-8xl leading-[1.1] mb-8 max-w-5xl tracking-tight">
              ROIDA Media <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#71CAC2] to-white">Growing Together.</span>
            </h1>
          </Reveal>
          
          <Reveal delay={400}>
            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed mb-12 font-light border-l-2 border-[#71CAC2] pl-6">
              <strong className="text-white">ROI</strong> (Return on Investment) + <strong className="text-white">DA</strong> (To Give/Serve). <br/>
              We blend strategy and service to create meaningful impact. We don't just deliver marketing; we deliver trust, value, and long-term collaboration.
            </p>
          </Reveal>
          
          <Reveal delay={600}>
            <div className="flex flex-col sm:flex-row gap-6">
              <button onClick={() => navigate('contact')} className="bg-[#71CAC2] text-[#202020] px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(113,202,194,0.3)] transform hover:-translate-y-1">
                Start Your Growth Journey
              </button>
              <button onClick={() => navigate('work')} className="group flex items-center gap-2 px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest text-white hover:text-[#71CAC2] transition-colors">
                Explore Services <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Marquee Clients (Infinite Scroll) */}
      <section className="py-10 bg-[#1a1a1a] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-6 px-6">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Trusted By Industry Leaders</span>
        </div>
        <div className="marquee-container">
          <div className="marquee-content gap-16 px-6">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {["TechFlow", "GlobalEdge", "Stree Aarogyam", "SGF Fab", "Solaris", "Venture", "Apex", "CoreLogic", "LifeTree", "E-Cranes", "Rotex"].map((client, j) => (
                  <span key={j} className="text-2xl font-montserrat font-bold text-gray-600 uppercase hover:text-[#71CAC2] transition-colors cursor-default whitespace-nowrap">
                    {client}
                  </span>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-32 bg-[#202020]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <Reveal>
              <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-8">Who We Serve</h2>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Our audience is wide and inclusive. Whether you are a solo professional or a large industrial enterprise, if you need growth, Roida is for you.
              </p>
              <ul className="space-y-6">
                {['Healthcare Sector', 'Industrial & Manufacturing', 'Small & Large Businesses', 'Professionals & Consultants'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-white font-medium hover:translate-x-2 transition-transform duration-300 cursor-default">
                    <CheckCircle className="text-[#71CAC2]" size={24} /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            
            <Reveal delay={300}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#71CAC2] to-blue-600 opacity-20 blur-3xl rounded-full group-hover:opacity-30 transition-opacity duration-700"></div>
                <div className="relative bg-[#1a1a1a] p-12 rounded border border-white/5 hover:border-[#71CAC2]/50 transition-colors duration-500 shadow-2xl">
                  <h3 className="text-3xl font-montserrat font-bold mb-6">Our Promise</h3>
                  <p className="text-gray-300 italic mb-10 text-lg leading-relaxed">"We don't just work for brands—we grow with them."</p>
                  <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 bg-[#252525] rounded text-center hover:bg-[#2a2a2a] transition-colors">
                        <Shield className="mx-auto text-[#71CAC2] mb-4 w-8 h-8" />
                        <span className="text-sm uppercase font-bold tracking-wider">Honesty</span>
                      </div>
                      <div className="p-6 bg-[#252525] rounded text-center hover:bg-[#2a2a2a] transition-colors">
                        <User className="mx-auto text-[#71CAC2] mb-4 w-8 h-8" />
                        <span className="text-sm uppercase font-bold tracking-wider">Partnership</span>
                      </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Preview - Staggered Grid */}
      <section className="py-32 px-6 bg-[#181818]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <h2 className="font-montserrat font-bold text-3xl md:text-5xl mb-6">Comprehensive Capabilities</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">From traditional branding to AI-driven automation. We build the entire ecosystem.</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Reveal delay={100} className="h-full">
                <ServiceCard 
                  icon={<Video size={40} className="text-[#71CAC2]" />}
                  title="Media Production"
                  desc="High-end video production, product shoots, motion graphics, and AI video generation."
                />
              </Reveal>
              <Reveal delay={300} className="h-full">
                <ServiceCard 
                  icon={<Cpu size={40} className="text-[#71CAC2]" />}
                  title="AI & Automation"
                  desc="Custom chatbots, CRM automation, and predictive analytics to streamline your business."
                />
              </Reveal>
              <Reveal delay={500} className="h-full">
                <ServiceCard 
                  icon={<Layout size={40} className="text-[#71CAC2]" />}
                  title="Branding & Design"
                  desc="Logo design, identity systems, and UI/UX design that reflects modern luxury."
                />
              </Reveal>
          </div>
          
          <Reveal delay={600}>
            <div className="mt-16 text-center">
                <button onClick={() => navigate('work')} className="text-white border-b border-[#71CAC2] pb-1 hover:text-[#71CAC2] hover:border-white transition-colors uppercase tracking-widest text-sm font-bold">View All Services</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-8">Meet The Leadership</h1>
            <p className="text-xl text-gray-300 font-light">
              Combining creative flair with analytical rigor. We believe in "Growing Together."
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { name: "Neha Sawant", role: "Founder & CEO", desc: "Visionary leader with deep experience in marketing strategy and brand building." },
            { name: "Rohant Pawar", role: "Co-Founder", desc: "Drives technological operations and performance marketing strategies." },
            { name: "Aishwarya Joshi", role: "Senior Graphic Designer", desc: "Crafts visual storytelling that aligns with modern luxury and authenticity." },
            { name: "Sakshi Sakure", role: "Senior UI/UX Designer", desc: "Ensures every digital touchpoint is intuitive, modern, and user-centric." }
          ].map((member, i) => (
            <Reveal key={i} delay={i * 200}>
               <TeamCard {...member} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="bg-[#1a1a1a] p-12 rounded-lg border border-white/5 flex flex-col md:flex-row gap-16 items-center shadow-2xl hover:shadow-[0_0_40px_rgba(113,202,194,0.1)] transition-shadow duration-500">
             <div className="md:w-1/2">
               <h2 className="font-montserrat font-bold text-3xl mb-8">Our Philosophy</h2>
               <div className="space-y-8">
                 {[
                   { title: "Honesty & Integrity", desc: "We serve with transparency in every interaction." },
                   { title: "Value Beyond Contract", desc: "We always aim to deliver more than what is expected." },
                   { title: "Long-Term Collaboration", desc: "We approach each client as a partner, not a transaction." }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-6 group">
                     <div className="w-12 h-12 bg-[#2a2a2a] rounded-full flex items-center justify-center text-[#71CAC2] font-bold text-xl group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors duration-300">{i+1}</div>
                     <div>
                       <h4 className="font-bold text-lg text-white group-hover:text-[#71CAC2] transition-colors">{item.title}</h4>
                       <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
             <div className="md:w-1/2 relative h-80 w-full bg-[#202020] rounded flex items-center justify-center border border-[#71CAC2]/30 overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700"></div>
                <h3 className="relative font-montserrat font-bold text-5xl text-white mix-blend-overlay">ROI + DA</h3>
             </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function StoryPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl text-center mb-8">From Freelance to Powerhouse</h1>
          <p className="text-center text-gray-400 mb-24 max-w-2xl mx-auto text-lg">
            Every brand has a beginning. Ours started in 2021 with a simple goal: deliver honest results and build trust.
          </p>
        </Reveal>
        
        <div className="relative border-l border-[#71CAC2]/30 ml-6 md:ml-12 space-y-24 pl-8 md:pl-16 pb-24">
          <TimelineItem 
            year="2021"
            title="The Beginning"
            desc="ROIDA Media began as a small freelancing initiative, helping local businesses with traditional marketing and offline promotion."
          />
          <TimelineItem 
            year="2022-23"
            title="The Digital Shift"
            desc="We stepped into the world of digital media—social campaigns, ads, and email strategies. As our clients grew, so did we."
          />
          <TimelineItem 
            year="2024"
            title="The Evolution"
            desc="With experience came evolution. We transformed into a full-scale media and performance-driven growth company."
          />
          <TimelineItem 
            year="2025"
            title="The System Era"
            desc="Today, we specialize in AI-driven personalization, automation systems, and media production. We don't just make designs; we build growth engines."
          />
        </div>
      </div>
    </div>
  );
}

function WorkPage() {
  const services = [
    {
      category: "Media Production",
      items: ["Video Production", "AI Video Generation", "Product Shoots", "Promo Films", "Motion Graphics"]
    },
    {
      category: "Marketing & Ads",
      items: ["Social Media Marketing", "Paid Ads (Meta/Google)", "Email Campaigns", "Media Buying", "Creative Strategy"]
    },
    {
      category: "Branding & Design",
      items: ["Logo Design", "Brand Identity Systems", "Packaging", "Print Collaterals", "AI Concepts"]
    },
    {
      category: "Web & App Dev",
      items: ["Frontend/Backend", "E-Commerce Sites", "Landing Pages", "API Integration", "Full Deployment"]
    },
    {
      category: "Business Automation",
      items: ["CRM Automation", "WhatsApp/Email Bots", "Lead Nurture Sequences", "Chatbot Automation", "Sales Pipeline"]
    },
    {
      category: "Content Creation",
      items: ["Ads Content", "Script Writing", "Blogs & Articles", "Social Media Content", "AI-Assisted Content"]
    }
  ];

  const advancedSystems = [
    "Revenue Recovery Systems", "Activation & Onboarding", "Conversion Psychology", 
    "Winback & Reactivation", "Pricing Optimization", "Customer Success Auto", 
    "Data-Driven Funnel Opt", "Upgrade & Upsell Auto", "Product Marketing Systems", 
    "Retention-as-a-Service", "CLV Engineering", "AI-Based Personalization"
  ];

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-8">Our Work & Capabilities</h1>
          <p className="text-gray-400 mb-20 max-w-2xl text-lg">
            ROIDA Media delivers creative, strategic, and AI-powered systems that help businesses grow.
          </p>
        </Reveal>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="bg-[#2a2a2a] p-10 rounded border border-white/5 hover:border-[#71CAC2] transition-all duration-500 group h-full hover:-translate-y-2 hover:shadow-xl">
                <h3 className="font-montserrat font-bold text-2xl text-white mb-6 border-b border-white/10 pb-4 group-hover:text-[#71CAC2] transition-colors">{service.category}</h3>
                <ul className="space-y-3">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="text-gray-400 text-sm flex items-center gap-3 group-hover:text-white transition-colors">
                      <div className="w-1.5 h-1.5 bg-[#71CAC2] rounded-full opacity-50 group-hover:opacity-100"></div> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Advanced Systems Section */}
        <Reveal>
          <div className="bg-gradient-to-br from-[#202020] to-[#101010] border border-[#71CAC2]/30 rounded-xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 bg-[#71CAC2] text-[#202020] text-xs font-bold px-6 py-3 rounded-bl-xl uppercase tracking-widest z-10">Premium Growth</div>
            
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#71CAC2]/10 via-transparent to-transparent pointer-events-none"></div>

            <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-white mb-4 relative z-10">Advanced Growth & Revenue Systems</h2>
            <p className="text-gray-400 mb-12 relative z-10">High-value systems used for performance marketing and long-term business scale.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {advancedSystems.map((sys, i) => (
                <div key={i} className="bg-[#2a2a2a]/40 p-5 rounded border border-white/5 hover:border-[#71CAC2] hover:bg-[#2a2a2a] transition-all duration-300 flex items-start gap-3 group cursor-default">
                  <TrendingUp size={20} className="text-[#71CAC2] mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-white group-hover:text-[#71CAC2] transition-colors">{sys}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center relative z-10">
              <button className="bg-[#71CAC2] text-[#202020] px-10 py-5 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-all hover:scale-105 transform duration-300 shadow-[0_0_30px_rgba(113,202,194,0.3)]">
                Book A Strategy Call
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function ClientsPage() {
  const techPartners = ["IXO Labs Pvt. Ltd.", "INE Infotech"];
  const industrialPartners = ["SGF Fab Industries", "E-Cranes / Excellent Handling", "Rotex Engineers"];
  const medicalPartners = [
    "Stree Aarogyam Clinic", "Cradle Maternity", "Life Tree Hospital", "Dr. Ishaan Shevate", 
    "Plasma Skin & Hair", "Dr. Prajakta Sabale", "Venus Women's Clinic", 
    "Dr. Tejaswini SKINNIVERSE", "Dr. Swatee Gaggare", "Thorat Hospital"
  ];

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h1 className="font-montserrat font-bold text-4xl md:text-6xl text-center mb-24">Our Partners</h1>
        </Reveal>
        
        {/* Technology Section */}
        <div className="mb-24">
          <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Technology Partners</h3>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {techPartners.map((partner, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-[#2a2a2a] h-32 flex items-center justify-center p-6 text-center rounded border border-white/5 font-bold text-gray-500 hover:text-white hover:border-[#71CAC2] hover:bg-[#303030] transition-all duration-300 cursor-default group">
                  <span className="group-hover:scale-105 transition-transform block">{partner}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Industrial Section */}
        <div className="mb-24">
          <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Industrial Partners</h3>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industrialPartners.map((partner, i) => (
              <Reveal key={i} delay={i * 100}>
                  <div className="bg-[#2a2a2a] h-32 flex items-center justify-center p-6 text-center rounded border border-white/5 font-bold text-gray-500 hover:text-white hover:border-[#71CAC2] hover:bg-[#303030] transition-all duration-300 cursor-default group">
                  <span className="group-hover:scale-105 transition-transform block">{partner}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Medical Section */}
        <div className="mb-24">
           <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Medical & Healthcare Partners</h3>
           </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {medicalPartners.map((partner, i) => (
              <Reveal key={i} delay={i * 50}>
                  <div className="bg-[#2a2a2a] h-32 flex items-center justify-center p-6 text-center rounded border border-white/5 font-bold text-gray-500 hover:text-white hover:border-[#71CAC2] hover:bg-[#303030] transition-all duration-300 cursor-default group">
                  <span className="group-hover:scale-105 transition-transform block">{partner}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AiChatPage() {
  const [input, setInput] = useState('');
  const [chat, setChat] = useState([
    { type: 'bot', text: 'Hello. I am ROIDA AI, your intelligent branding and growth assistant. How can I help you scale today?' }
  ]);

  const handleSend = () => {
    if(!input.trim()) return;
    const userMsg = { type: 'user', text: input };
    setChat([...chat, userMsg]);
    setInput('');
    
    setTimeout(() => {
      setChat(prev => [...prev, { type: 'bot', text: "I can analyze your current brand strategy, suggest ad copy, or outline a funnel optimization plan. (Demo Mode: This would connect to the Perplexity API for real-time insights.)" }]);
    }, 1000);
  };

  return (
    <div className="py-10 px-6 h-[calc(100vh-100px)] flex flex-col animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto w-full flex-grow flex flex-col">
        <div className="text-center mb-8">
          <h1 className="font-montserrat font-bold text-3xl md:text-5xl mb-2">ROIDA AI</h1>
          <p className="text-gray-400 text-sm tracking-wide">Powered by Perplexity API & Proprietary Growth Systems.</p>
        </div>

        {/* Chat Container */}
        <div className="flex-grow bg-[#252525] rounded-t-xl border border-white/10 p-8 overflow-y-auto flex flex-col gap-6 shadow-2xl">
           {chat.map((msg, i) => (
             <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
               <div className={`max-w-[85%] p-5 rounded-2xl text-sm leading-relaxed shadow-md ${
                 msg.type === 'user' 
                 ? 'bg-[#71CAC2] text-[#202020] font-medium rounded-tr-none' 
                 : 'bg-[#333] text-white border border-white/10 rounded-tl-none'
               }`}>
                 {msg.text}
               </div>
             </div>
           ))}
        </div>

        {/* Input Area */}
        <div className="bg-[#1a1a1a] p-6 border border-t-0 border-white/10 rounded-b-xl flex gap-4 shadow-lg">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about branding, funnels, or automation..." 
            className="flex-grow bg-[#2a2a2a] text-white px-6 py-4 rounded outline-none focus:ring-2 focus:ring-[#71CAC2] transition-shadow"
          />
          <button onClick={handleSend} className="bg-[#71CAC2] text-[#202020] p-4 rounded hover:bg-white transition-colors shadow-lg hover:shadow-[#71CAC2]/50">
            <Send size={24} />
          </button>
        </div>

        {/* Feature Pills */}
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          {['Brand Strategy', 'Ad Copy Gen', 'Funnel Diagnosis', 'Market Trends'].map((tag, i) => (
            <span key={i} className="text-xs text-gray-500 bg-[#1a1a1a] px-4 py-2 rounded-full border border-white/5 hover:border-[#71CAC2] hover:text-[#71CAC2] transition-colors cursor-pointer">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <Reveal>
          <div>
            <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-8">Let's Grow Together</h1>
            <p className="text-xl text-gray-300 mb-16 leading-relaxed">
              Whether you're looking for branding, media production, or AI-driven growth systems—we're here to help.
            </p>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded bg-[#2a2a2a] flex items-center justify-center flex-shrink-0 text-[#71CAC2] group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-montserrat text-xl mb-1">Location</h4>
                  <p className="text-gray-400">Pune, Maharashtra, India</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded bg-[#2a2a2a] flex items-center justify-center flex-shrink-0 text-[#71CAC2] group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-montserrat text-xl mb-1">Email</h4>
                  <p className="text-gray-400">contact@roidamedia.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded bg-[#2a2a2a] flex items-center justify-center flex-shrink-0 text-[#71CAC2] group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors duration-300">
                  <Activity size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-montserrat text-xl mb-1">Business Hours</h4>
                  <p className="text-gray-400">Mon - Sat: 10:00 AM - 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="bg-[#2a2a2a] p-10 md:p-16 rounded border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#71CAC2] to-blue-500"></div>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">Full Name</label>
                <input type="text" className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">Phone</label>
                  <input type="text" className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">Service Type</label>
                  <select className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors appearance-none">
                    <option>Media Production</option>
                    <option>Marketing & Ads</option>
                    <option>Business Automation</option>
                    <option>Advanced Growth Systems</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">Email Address</label>
                <input type="email" className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">Message</label>
                <textarea rows={4} className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors resize-none"></textarea>
              </div>
              <button className="w-full bg-[#71CAC2] text-[#202020] font-bold text-sm uppercase tracking-widest py-5 rounded hover:bg-white transition-all shadow-[0_0_20px_rgba(113,202,194,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Send Message
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function ServiceCard({ icon, title, desc }) {
  return (
    <div className="bg-[#2a2a2a] p-10 rounded border border-white/5 hover:border-[#71CAC2]/50 transition-all group h-full hover:-translate-y-3 duration-500 shadow-lg hover:shadow-2xl flex flex-col justify-between">
      <div>
        <div className="mb-8 p-5 bg-[#202020] rounded inline-flex group-hover:text-[#71CAC2] transition-colors duration-300 shadow-inner">
          {icon}
        </div>
        <h3 className="text-2xl font-montserrat font-bold mb-4 text-white">{title}</h3>
        <p className="text-gray-400 leading-relaxed text-base">
          {desc}
        </p>
      </div>
      <div className="mt-8 flex items-center text-[#71CAC2] font-bold text-xs tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
        LEARN MORE <ChevronRight size={16} className="ml-2" />
      </div>
    </div>
  );
}

function TeamCard({ name, role, desc }) {
  return (
    <div className="bg-[#2a2a2a] p-8 rounded border border-white/5 text-center hover:border-[#71CAC2] transition-all duration-500 group hover:-translate-y-2 hover:shadow-xl">
      <div className="w-28 h-28 bg-[#202020] rounded-full mx-auto mb-6 flex items-center justify-center text-gray-600 group-hover:text-[#71CAC2] transition-colors duration-300 border border-white/5 group-hover:border-[#71CAC2]/30">
        <User size={48} />
      </div>
      <h3 className="font-montserrat font-bold text-xl text-white mb-1">{name}</h3>
      <p className="text-[#71CAC2] text-xs uppercase font-bold mb-5 tracking-wider">{role}</p>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function TimelineItem({ year, title, desc }) {
  return (
    <Reveal className="relative">
      <div className="hidden md:block absolute left-[-65px] top-1 w-5 h-5 bg-[#71CAC2] rounded-full border-4 border-[#202020] z-10 hover:scale-150 transition-transform duration-300 shadow-[0_0_15px_rgba(113,202,194,0.5)]"></div>
      <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-10">
        <span className="text-[#71CAC2] font-montserrat font-bold text-2xl w-32 flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity">{year}</span>
        <div className="group">
          <h3 className="text-white font-bold text-xl mb-3 group-hover:text-[#71CAC2] transition-colors">{title}</h3>
          <p className="text-gray-400 leading-relaxed text-lg">{desc}</p>
        </div>
      </div>
    </Reveal>
  );
}