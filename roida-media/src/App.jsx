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
  ChevronLeft,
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
  CheckCircle,
  Phone,
  Loader,
  Film,
  Layers,
  Image as ImageIcon,
  ExternalLink, 
  Palette,
  Smartphone,
  Map,
  Bike,
  Calendar,
  Heart,
  Armchair,
  Scan,
  Database, 
  MessageCircle,
  Camera,
  Mic,
  PenTool,
  FileText,
  Share2,
  Linkedin
} from 'lucide-react';

import { FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";

// --- IMAGE IMPORTS ---
import logoImg from './assets/RoidaPrimarylogo.png';
import asjDesignerImg from './assets/ASJdesigner.png';

// --- CONFIG ---
const API_KEY = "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";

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
      className={`transition-all duration-1000 ease-out transform ${isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'} ${className}`}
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
    
    /* Utility Animations for App Mockups */
    @keyframes ride {
      0% { transform: translateX(-20px); }
      100% { transform: translateX(120px); }
    }
    .animate-ride {
      animation: ride 4s linear infinite;
    }
    
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .animate-spin-slow {
      animation: spin-slow 10s linear infinite;
    }

    @keyframes float-ar {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-5px) scale(1.05); }
    }
    .animate-float-ar {
      animation: float-ar 3s ease-in-out infinite;
    }

    /* Automation Flow Animation */
    @keyframes flow-line {
      0% { width: 0; opacity: 0; left: 0; }
      50% { opacity: 1; }
      100% { width: 100%; opacity: 0; left: 0; }
    }
    .animate-flow {
      animation: flow-line 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    
    @keyframes ping-delay {
      0% { transform: scale(1); opacity: 0.5; }
      100% { transform: scale(1.5); opacity: 0; }
    }
    .animate-ping-slow {
      animation: ping-delay 2s cubic-bezier(0, 0, 0.2, 1) infinite;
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
  const [selectedService, setSelectedService] = useState(null); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [currentPage]);

  // Helper to open the hidden service details page
  const viewService = (serviceData) => {
    setSelectedService(serviceData);
    setCurrentPage('service-details');
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage navigate={setCurrentPage} viewService={viewService} />;
      case 'about': return <AboutPage />;
      case 'story': return <StoryPage />;
      case 'work': return <WorkPage viewService={viewService} navigate={setCurrentPage} />;
      case 'clients': return <ClientsPage />;
      case 'roida-ai': return <AiChatPage />;
      case 'contact': return <ContactPage />;
      case 'service-details': return <ServiceDetailsPage service={selectedService} onBack={() => setCurrentPage('work')} navigate={setCurrentPage} />;
      default: return <HomePage navigate={setCurrentPage} viewService={viewService} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#202020] text-white">
      <GlobalStyles />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full glass-panel transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setCurrentPage('home')}
          >
            <img 
              src={logoImg} 
              alt="Roida Media Logo" 
              className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {['Home', 'About', 'Story', 'Work', 'Clients', 'ROIDA AI'].map((item) => (
              <button
                key={item}
                onClick={() => setCurrentPage(item.toLowerCase().replace(' ', '-'))}
                className={`text-xs font-bold uppercase tracking-widest hover:text-[#71CAC2] transition-colors relative group ${currentPage === item.toLowerCase().replace(' ', '-') ? 'text-[#71CAC2]' : 'text-gray-300'}`}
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
                onClick={() => {
                    setCurrentPage(item.toLowerCase().replace(' ', '-'));
                    setIsMobileMenuOpen(false);
                }}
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

      {/* Footer (Visible on all pages except AI Chat) */}
      {currentPage !== 'roida-ai' && (
        <footer className="bg-[#151515] border-t border-white/10 pt-20 pb-10">
          <Reveal>
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                
                {/* Logo & About */}
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                    <img 
                      src={logoImg}
                      alt="Roida Media Logo"
                      className="h-12 w-auto object-contain"
                    />
                  </div>

                  <p className="text-gray-400 leading-relaxed max-w-md mb-6">
                    Inspired by luxury, driven by purpose. We help brands grow with honesty,
                    quality, and long-term partnership.
                  </p>

                  {/* SOCIAL ICONS */}
                  <div className="flex gap-4 mt-4">

                    {/* LinkedIn */}
                    <a 
                      href="https://linkedin.com/company/roida-media"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <FaLinkedinIn size={18}/>
                    </a>

                    {/* Instagram */}
                    <a 
                      href="https://www.instagram.com/roidamedia/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <FaInstagram size={18}/>
                    </a>

                    {/* Whatsapp */}
                    <a 
                      href="https://wa.me/918080261608?text=Hi,%20can%20you%20provide%20more%20details?"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <FaWhatsapp size={18}/>
                    </a>

                    {/* Email */}
                    <a 
                      href="mailto:enquiry@roida.in"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <Mail size={18}/>
                    </a>

                  </div>
                </div>

                {/* Company Links */}
                <div>
                  <h4 className="font-montserrat font-bold text-white mb-6">Company</h4>
                  <ul className="space-y-3 text-gray-400 text-sm">
                    <li onClick={() => setCurrentPage('about')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Our Leadership</li>
                    <li onClick={() => setCurrentPage('story')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Our Story</li>
                    <li onClick={() => setCurrentPage('clients')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Partners</li>
                  </ul>
                </div>

                {/* Services */}
                <div>
                  <h4 className="font-montserrat font-bold text-white mb-6">Services</h4>
                  <ul className="space-y-3 text-gray-400 text-sm">
                    <li onClick={() => setCurrentPage('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Advanced Growth Systems</li>
                    <li onClick={() => setCurrentPage('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">AI Automation</li>
                    <li onClick={() => setCurrentPage('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Media Production</li>
                  </ul>
                </div>

              </div>

              {/* Bottom Credits */}
              <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-montserrat">
                <p>&copy; 2025 Roida Media. All Rights Reserved.</p>
                <p className="mt-2 md:mt-0">Designed & Engineered in Pune, India.</p>
              </div>

            </div>
          </Reveal>
        </footer>
      )}
    </div>
  );
}

// --- SERVICE DETAILS PAGE ---
function ServiceDetailsPage({ service, onBack, navigate }) {
  if (!service) return null;

  const isMarketing = service.title === "Marketing & Ads";
  const isBranding = service.title === "Branding & Design";
  const isAppDev = service.title === "Web & App Dev";
  const isAutomation = service.title === "Business Automation"; 
  const isMedia = service.title === "Media Production";
  const isContent = service.title === "Content Creation";

  // --- DYNAMIC CONTENT DATA ---
  const marketingCampaigns = [
    { title: "Email Drip Campaign", img: "https://placehold.co/600x400/202020/ffffff?text=High-Converting+Email+Sequence" },
    { title: "Social Media Creative", img: "https://placehold.co/600x400/71CAC2/202020?text=Vertical+Video+Ad+Creative" },
    { title: "Lead Generation Funnel", img: "https://placehold.co/600x400/333333/71CAC2?text=Landing+Page+Design" },
    { title: "Performance Analytics", img: "https://placehold.co/600x400/1a1a1a/ffffff?text=Monthly+Growth+Report" }
  ];

  const mediaProjects = [
    { title: "Corporate Film", img: "https://placehold.co/600x400/1a1a1a/71CAC2?text=Corporate+Film" },
    { title: "Product Commercial", img: "https://placehold.co/600x400/2a2a2a/ffffff?text=Product+Ad" },
    { title: "Event Coverage", img: "https://placehold.co/600x400/333333/71CAC2?text=Event+Highlight" },
    { title: "Drone Cinematography", img: "https://placehold.co/600x400/000000/ffffff?text=Drone+Shot" }
  ];

  const contentPosts = [
    { type: "instagram", title: "Viral Reel", likes: "12.5K", icon: <Camera size={20} /> },
    { type: "linkedin", title: "Thought Leadership", likes: "450", icon: <Briefcase size={20} /> },
    { type: "twitter", title: "Thread Strategy", likes: "890", icon: <MessageCircle size={20} /> },
    { type: "instagram", title: "Product Carousel", likes: "5.2K", icon: <ImageIcon size={20} /> }
  ];

  const behanceLink = "https://www.behance.net/aishwaryajoshi1";

  let featuresList = [
    "Comprehensive Strategy Session",
    "High-Fidelity Design & Assets",
    "Development & Implementation",
    "Quality Assurance & Testing",
    "Launch Support & Optimization",
    "Monthly Performance Reporting"
  ];

  if (isMedia) {
    featuresList = ["Scriptwriting & Storyboarding", "4K Cinematography", "Drone & Aerial Footage", "Professional Video Editing", "Color Grading & Sound Design", "Multi-Format Delivery"];
  } else if (isContent) {
    featuresList = ["Content Strategy & Calendar", "Reels & Short-Form Video", "Copywriting for Blogs/Social", "Graphic Design for Posts", "Community Management", "Trend Analysis"];
  } else if (isMarketing) {
    featuresList = ["Audience Research & Targeting", "Ad Creative & Copy", "Campaign Setup & Management", "A/B Testing", "Conversion Rate Optimization", "Detailed ROI Reporting"];
  } else if (isAutomation) {
    featuresList = ["Workflow Audit", "CRM Integration", "Email Sequence Setup", "Chatbot Configuration", "Zapier/Make Automation", "System Maintenance"];
  } else if (isAppDev) {
    featuresList = ["UI/UX Design", "Frontend Development", "Backend Architecture", "API Integration", "Cross-Platform Testing", "App Store Deployment"];
  } else if (isBranding) {
    featuresList = ["Logo Design & Variations", "Color Palette & Typography", "Brand Guidelines Book", "Stationery Design", "Social Media Kit", "Brand Voice Strategy"];
  }

  return (
    <div className="min-h-screen bg-[#202020] py-24 px-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-400 hover:text-[#71CAC2] transition-colors mb-12 font-bold text-sm tracking-widest uppercase"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Services
        </button>

        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#2a2a2a] border border-white/10 text-[#71CAC2] text-xs font-bold uppercase tracking-widest mb-6">
              <Zap size={14} /> Service Detail
            </div>
            <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-6 text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8 border-l-4 border-[#71CAC2] pl-6">
              {service.desc}
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => navigate('contact')}
                className="bg-[#71CAC2] text-[#202020] px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-all shadow-lg hover:-translate-y-1"
              >
                Get Started
              </button>
            </div>
          </div>
          
          {/* CONDITIONAL MEDIA DISPLAY */}
          {isBranding ? (
/* --------- Branding / Designer Card (responsive, no-crop) --------- */
<div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#151515] p-6 md:p-8">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
    {/* LEFT: image area — keeps full image visible */}
    <div className="flex items-center justify-center bg-[#202020] rounded-lg overflow-hidden">
      <img
        src={asjDesignerImg}
        alt="Aishwarya Joshi – Senior Designer"
        className="w-full h-auto object-contain max-h-[280px] md:max-h-[420px] transition-all duration-500 opacity-95"
      />
    </div>

    {/* RIGHT: card content */}
    <div className="flex flex-col justify-center">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full border border-white/20 overflow-hidden bg-[#333] flex-shrink-0">
          <img
            src={asjDesignerImg}
            alt="Aishwarya Joshi avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-[10px] text-gray-300 uppercase tracking-[0.15em]">Lead Designer</p>
          <p className="text-sm font-semibold text-white">Aishwarya Joshi</p>
        </div>
      </div>

      <h3 className="text-2xl font-montserrat font-bold text-white mb-3">Explore Our Design Work</h3>

      <p className="text-gray-400 mb-6">
        Browse Aishwarya&apos;s curated Behance portfolio featuring brand identities, logos,
        and print media crafted for Roida clients.
      </p>

      <div className="flex items-center gap-4">
        <a
          href={behanceLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#202020] px-5 py-3 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-[#71CAC2] transition-colors"
        >
          View Full Portfolio <ExternalLink size={14} />
        </a>
      </div>
    </div>
  </div>
</div>

          ) : isMedia ? (
            // MEDIA PRODUCTION GALLERY
            <div className="grid grid-cols-2 gap-4 h-full">
              {mediaProjects.map((project, idx) => (
                <div key={idx} className="relative rounded-xl overflow-hidden border border-white/10 group shadow-lg aspect-video bg-[#1a1a1a]">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={16} className="text-white fill-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/50 px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wide">{project.title}</div>
                </div>
              ))}
            </div>
          ) : isContent ? (
            // CONTENT CREATION GRID
            <div className="grid grid-cols-2 gap-4 h-full content-center">
              {contentPosts.map((post, idx) => (
                <div key={idx} className="bg-[#2a2a2a] p-4 rounded-xl border border-white/5 hover:border-[#71CAC2]/50 transition-all group hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2 bg-[#333] rounded-full text-[#71CAC2]">{post.icon}</div>
                    <Share2 size={14} className="text-gray-500" />
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">{post.title}</h4>
                  <div className="text-xs text-gray-400">{post.likes} Engagements</div>
                  <div className="mt-3 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-[#71CAC2] w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : isMarketing ? (
            <div className="grid grid-cols-2 gap-4 h-full">
              {marketingCampaigns.map((campaign, idx) => (
                <div key={idx} className="relative rounded-xl overflow-hidden border border-white/10 group shadow-lg aspect-video bg-[#1a1a1a]">
                  <img 
                    src={campaign.img} 
                    alt={campaign.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items=end justify-center p-4">
                    <span className="text-white font-bold text-center text-xs md:text-sm uppercase tracking-widest border-b border-[#71CAC2] pb-1">{campaign.title}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : isAppDev ? (
            // APP DEV MOCKUPS
            <div className="grid grid-cols-3 gap-2 sm:gap-4 h-full items-center">
              <div className="relative group flex flex-col items-center">
                <div className="relative w-full aspect-[9/19] border-[4px] border-gray-800 rounded-2xl overflow-hidden bg-[#f0f0f0] shadow-2xl transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="bg-white p-2 flex items-center justify-between shadow-sm">
                    <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                    <span className="text-[6px] font-bold text-gray-600">TASTY EATS</span>
                  </div>
                  <div className="relative w-full h-3/4 bg-gray-200 overflow-hidden">
                    <div className="absolute top-1/4 left-0 w-full h-1 bg-white"></div>
                    <div className="absolute top-2/4 left-0 w-full h-1 bg-white"></div>
                    <div className="absolute top-0 left-1/3 h-full w-1 bg-white"></div>
                    <div className="absolute top-0 left-2/3 h-full w-1 bg-white"></div>
                    <div className="absolute top-[22%] left-0 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center animate-ride z-10">
                      <Bike size={10} className="text-white" />
                    </div>
                    <div className="absolute top-1/2 left-2/3 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center z-0">
                      <MapPin size={10} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 w-full bg-white p-2 rounded-t-xl shadow-lg">
                    <div className="h-1 w-8 bg-gray-300 rounded mx-auto mb-2"></div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                      <div className="space-y-1">
                        <div className="h-1 w-12 bg-gray-800 rounded"></div>
                        <div className="h-1 w-8 bg-gray-400 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="mt-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#71CAC2] text-center">Food Delivery</span>
              </div>

              <div className="relative group flex flex-col items-center">
                <div className="relative w-full aspect-[9/19] border-[4px] border-gray-800 rounded-2xl overflow-hidden bg-pink-50 shadow-2xl transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="bg-white/50 p-2 flex justify-center shadow-sm">
                    <span className="text-[6px] font-bold text-pink-400">FLOW TRACKER</span>
                  </div>
                  <div className="flex flex-col items-center justify-center h-3/4">
                    <div className="w-16 h-16 rounded-full border-4 border-pink-200 flex items-center justify-center relative animate-spin-slow">
                      <div className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-white text-[8px] font-bold shadow-lg animate-pulse">Day 14</div>
                      <div className="absolute -top-1 left-1/2 w-2 h-2 bg-pink-600 rounded-full"></div>
                    </div>
                    <div className="mt-4 flex gap-1">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-4 h-4 bg-white rounded-full shadow flex items-center justify-center">
                          <Heart size={6} className="text-pink-300"/>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-0 w-full p-2">
                    <div className="w-full h-6 bg-pink-200 rounded-lg flex items-center justify-center text-[6px] text-pink-600 font-bold">Log Symptoms</div>
                  </div>
                </div>
                <span className="mt-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#71CAC2] text-center">Period Tracker</span>
              </div>

              <div className="relative group flex flex-col items-center">
                <div className="relative w-full aspect-[9/19] border-[4px] border-gray-800 rounded-2xl overflow-hidden bg-gray-900 shadow-2xl transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80')] bg-cover bg-center relative">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(113,202,194,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(113,202,194,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 animate-float-ar">
                      <Armchair size={32} className="text-white drop-shadow-2xl fill-[#71CAC2]/50" />
                    </div>
                    <div className="absolute inset-4 border-2 border-dashed border-white/50 rounded-lg flex items-center justify-center">
                      <Scan size={16} className="text-white animate-pulse" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-0 w-full flex justify-center gap-2 px-2">
                    <div className="w-6 h-6 bg-white rounded-full shadow-lg"></div>
                    <div className="w-6 h-6 bg-[#71CAC2] rounded-full shadow-lg border-2 border-white"></div>
                    <div className="w-6 h-6 bg-gray-800 rounded-full shadow-lg border-2 border-white/20"></div>
                  </div>
                </div>
                <span className="mt-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#71CAC2] text-center">Interior AR</span>
              </div>
            </div>
          ) : isAutomation ? (
            // AUTOMATION VISUALIZATION
            <div className="relative rounded-xl overflow-hidden border border-white/10 group shadow-2xl aspect-video bg-[#151515] flex flex-col items-center justify-center p-8">
              <div className="w-full max-w-lg flex items-center justify-between relative z-10">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#2a2a2a] border border-white/10 flex items-center justify-center text-white shadow-lg relative z-10">
                    <User size={24} />
                    <div className="absolute inset-0 rounded-full bg-[#71CAC2] opacity-20 animate-ping-slow"></div>
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">New Lead</span>
                </div>
                <div className="flex-1 h-1 bg-[#333] relative mx-2 rounded overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-[#71CAC2] animate-flow"></div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#2a2a2a] border border-white/10 flex items-center justify-center text-white shadow-lg relative z-10">
                    <Mail size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Sent</span>
                </div>
                <div className="flex-1 h-1 bg-[#333] relative mx-2 rounded overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-[#71CAC2] animate-flow" style={{ animationDelay: '0.5s' }}></div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#2a2a2a] border border-white/10 flex items-center justify-center text-white shadow-lg relative z-10">
                    <Activity size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">CRM Sync</span>
                </div>
                <div className="flex-1 h-1 bg-[#333] relative mx-2 rounded overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-[#71CAC2] animate-flow" style={{ animationDelay: '1s' }}></div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#2a2a2a] border border-white/10 flex items-center justify-center text-white shadow-lg relative z-10">
                    <Database size={24} />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Data Stored</span>
                </div>
              </div>
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#71CAC2]/10 border border-[#71CAC2]/20 text-[#71CAC2] text-xs font-bold uppercase">
                  <div className="w-2 h-2 rounded-full bg-[#71CAC2] animate-pulse"></div>
                  System Active
                </div>
                <p className="text-gray-500 text-sm mt-4 max-w-md mx-auto">
                  Visualizing your automated workflow: capturing leads, nurturing prospects, and organizing data 24/7 without manual input.
                </p>
              </div>
            </div>
          ) : (
            // DEFAULT VIDEO
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl group bg-black aspect-video flex items-center justify-center">
              <video 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                autoPlay 
                muted 
                loop 
                playsInline
                poster="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80"
              >
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-[0_0_30px_rgba(113,202,194,0.3)]">
                  <Play size={32} className="text-white fill-white ml-1" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-[#252525] p-8 rounded border border-white/5">
            <div className="w-12 h-12 bg-[#2a2a2a] rounded flex items-center justify-center text-[#71CAC2] mb-6">
              <CheckCircle size={24} />
            </div>
            <h3 className="font-bold text-xl mb-4 font-montserrat">Strategic Approach</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We don't just execute; we plan. Every project starts with a deep dive into your brand goals and audience psychology.
            </p>
          </div>
          <div className="bg-[#252525] p-8 rounded border border-white/5">
            <div className="w-12 h-12 bg-[#2a2a2a] rounded flex items-center justify-center text-[#71CAC2] mb-6">
              {isMarketing ? <ImageIcon size={24} /> : isBranding ? <Palette size={24} /> : isAppDev ? <Smartphone size={24} /> : isAutomation ? <Cpu size={24} /> : isMedia ? <Video size={24} /> : isContent ? <PenTool size={24} /> : <Film size={24} />}
            </div>
            <h3 className="font-bold text-xl mb-4 font-montserrat">
              {isMarketing ? "High-Converting Assets" : isBranding ? "Visual Identity" : isAppDev ? "Seamless UX/UI" : isAutomation ? "Workflow Optimization" : isMedia ? "Cinematic Quality" : isContent ? "Engagement Focused" : "Premium Production"}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {isMarketing 
                ? "Emails, ads, and creatives designed to capture attention and convert leads into loyal customers." 
                : isBranding 
                  ? "Logos, color palettes, and typography that tell your brand's story and leave a lasting impression."
                  : isAppDev
                    ? "Intuitive, modern, and responsive interfaces that users love to interact with on any device."
                    : isAutomation
                      ? "Automate repetitive tasks, streamline operations, and ensure your business runs smoothly 24/7 without manual intervention."
                      : isMedia
                        ? "From 4K filming to drone shots, we deliver broadcast-quality visuals that elevate your brand image."
                        : isContent
                          ? "Trendy, relatable, and shareable content designed to grow your audience and boost engagement metrics."
                          : "From 4K filming to high-end motion graphics, we ensure every pixel reflects luxury and professionalism."}
            </p>
          </div>
          <div className="bg-[#252525] p-8 rounded border border-white/5">
            <div className="w-12 h-12 bg-[#2a2a2a] rounded flex items-center justify-center text-[#71CAC2] mb-6">
              <TrendingUp size={24} />
            </div>
            <h3 className="font-bold text-xl mb-4 font-montserrat">ROI Focused</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Every initiative is designed to deliver measurable returns and tangible value to your bottom line.
            </p>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-[#1a1a1a] p-10 md:p-16 rounded-xl border border-white/5">
          <h2 className="font-montserrat font-bold text-3xl mb-10 text-center">What's Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {featuresList.map((feature, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-[#202020] rounded border border-white/5 hover:border-[#71CAC2]/50 transition-colors">
                <div className="w-6 h-6 rounded-full bg-[#71CAC2]/10 flex items-center justify-center shrink-0">
                  <CheckCircle size={14} className="text-[#71CAC2]" />
                </div>
                <span className="text-gray-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// --- PAGES ---
function HomePage({ navigate, viewService }) {
  return (
    <>
      {/* Hero Section */}
      <header className="relative py-24 md:py-36 px-6 overflow-hidden min-h-[90vh] flex items-center">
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
                  onClick={() => viewService({ title: "Media Production", desc: "High-end video production, product shoots, motion graphics, and AI video generation." })}
                />
              </Reveal>
              <Reveal delay={300} className="h-full">
                <ServiceCard 
                  icon={<Cpu size={40} className="text-[#71CAC2]" />}
                  title="AI & Automation"
                  desc="Custom chatbots, CRM automation, and predictive analytics to streamline your business."
                  onClick={() => viewService({ title: "AI & Automation", desc: "Custom chatbots, CRM automation, and predictive analytics to streamline your business." })}
                />
              </Reveal>
              <Reveal delay={500} className="h-full">
                <ServiceCard 
                  icon={<Layout size={40} className="text-[#71CAC2]" />}
                  title="Web & App Dev"
                  desc="Intuitive, modern, and responsive interfaces that users love to interact with on any device."
                  onClick={() => viewService({ title: "Web & App Dev", desc: "Intuitive, modern, and responsive interfaces that users love to interact with on any device." })}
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

// --- ABOUT PAGE ---
function AboutPage() {
  const team = [
    { 
      name: "Neha Sawant", 
      role: "Founder & CEO", 
      desc: "Visionary leader with deep experience in marketing strategy and brand building.", 
      linkedin: "https://in.linkedin.com/in/neha-sawant-2322312a7" 
    },
    { 
      name: "Rohant Pawar", 
      role: "Co-Founder", 
      desc: "Drives technological operations and performance marketing strategies.", 
      linkedin: "https://in.linkedin.com/in/rohant-pawar" 
    },
    { 
      name: "Aishwarya Joshi", 
      role: "Senior Graphic Designer", 
      desc: "Crafts visual storytelling that aligns with modern luxury and authenticity.", 
      linkedin: "https://in.linkedin.com/in/aishwarya-joshi-791678210" 
    },
    { 
      name: "Sakshi Sakure", 
      role: "Senior UI/UX Designer", 
      desc: "Ensures every digital touchpoint is intuitive, modern, and user-centric.", 
      linkedin: "https://in.linkedin.com/in/sakshi-sakure-48b16b24b" 
    }
  ];

  return (
    <div className="py-24 px-6 bg-[#202020]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-8">
              Meet The Leadership
            </h1>
            <p className="text-xl text-gray-300 font-light">
              Combining creative flair with analytical rigor. We believe in{" "}
              <span className="font-semibold text-white">Growing Together.</span>
            </p>
          </div>
        </Reveal>

        {/* Team Grid – no TeamCard, just inline cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 150}>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2a2a2a] p-8 rounded border border-white/5 text-center hover:border-[#71CAC2] transition-all duration-500 group hover:-translate-y-2 hover:shadow-xl block cursor-pointer"
              >
                <div className="w-28 h-28 bg-[#202020] rounded-full mx-auto mb-6 flex items-center justify-center text-gray-600 group-hover:text-[#71CAC2] transition-colors duration-300 border border-white/5 group-hover:border-[#71CAC2]/30 relative">
                  <User size={48} />
                  <div className="absolute bottom-0 right-0 bg-[#0077B5] p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Linkedin size={14} className="text-white" />
                  </div>
                </div>
                <h3 className="font-montserrat font-bold text-xl text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-[#71CAC2] text-xs uppercase font-bold mb-5 tracking-wider">
                  {member.role}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {member.desc}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Philosophy Block */}
        <Reveal>
          <div className="bg-[#1a1a1a] p-12 rounded-lg border border-white/5 flex flex-col md:flex-row gap-16 items-center shadow-2xl hover:shadow-[0_0_40px_rgba(113,202,194,0.1)] transition-shadow duration-500">
            {/* Left – Text */}
            <div className="md:w-1/2">
              <h2 className="font-montserrat font-bold text-3xl mb-8">
                Our Philosophy
              </h2>
              <div className="space-y-8">
                {[
                  { 
                    title: "Honesty & Integrity", 
                    desc: "We serve with transparency in every interaction." 
                  },
                  { 
                    title: "Value Beyond Contract", 
                    desc: "We always aim to deliver more than what is expected." 
                  },
                  { 
                    title: "Long-Term Collaboration", 
                    desc: "We approach each client as a partner, not a transaction." 
                  }
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-6 group">
                    <div className="w-12 h-12 bg-[#2a2a1a] rounded-full flex items-center justify-center text-[#71CAC2] font-bold text-xl group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors duration-300">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white group-hover:text-[#71CAC2] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-gray-400 text-sm mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – Visual */}
            <div className="md:w-1/2 relative h-80 w-full bg-[#202020] rounded flex items-center justify-center border border-[#71CAC2]/30 overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700"></div>
              <h3 className="relative font-montserrat font-bold text-5xl text-white mix-blend-overlay">
                ROI + DA
              </h3>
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

function WorkPage({ viewService, navigate }) {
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
              <div className="bg-[#2a2a2a] p-10 rounded border border-white/5 hover:border-[#71CAC2] transition-all duration-500 group h-full hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="font-montserrat font-bold text-2xl text-white mb-6 border-b border-white/10 pb-4 group-hover:text-[#71CAC2] transition-colors">{service.category}</h3>
                  <ul className="space-y-3">
                    {service.items.map((item, idx) => (
                      <li key={idx} className="text-gray-400 text-sm flex items-center gap-3 group-hover:text-white transition-colors">
                        <div className="w-1.5 h-1.5 bg-[#71CAC2] rounded-full opacity-50 group-hover:opacity-100"></div> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* LEARN MORE BUTTON - Clickable */}
                <div 
                  onClick={() => viewService({ title: service.category, desc: `Complete ${service.category} solutions including ${service.items.join(', ')}.` })}
                  className="mt-8 flex items-center text-[#71CAC2] font-bold text-xs tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 cursor-pointer"
                >
                  LEARN MORE <ChevronRight size={16} className="ml-2" />
                </div>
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
              <button 
                onClick={() => navigate('contact')}
                className="bg-[#71CAC2] text-[#202020] px-10 py-5 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-all hover:scale-105 transform duration-300 shadow-[0_0_30px_rgba(113,202,194,0.3)]"
              >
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
  const techPartners = [
    { name: "IXO Labs Pvt. Ltd.", url: "https://ixolabs.io/" },
    { name: "INE Infotech", url: "https://www.ineinfotech.com/" }
  ];
  const industrialPartners = [
    { name: "SGF Fab Industries", url: "https://www.sgffab.com/" },
    { name: "E-Cranes / Excellent Handling", url: "https://www.ecranes.in/" },
    { name: "Rotex Engineers", url: "https://www.rotexengineers.co.in/" },
    { name: "Leonidas Cranes", url: "https://leonidascranes.com/" },
    { name: "Parthvee Technik Cranes", url: "https://parthvteck.com/" }
  ];
  const medicalPartners = [
    { name: "Stree Aarogyam Clinic", url: "https://www.streeaarogyam.in/" }, 
    { name: "Cradle Maternity", url: "https://cradlematernity.com/" },
    { name: "Life Tree Hospital", url: "https://www.lifetreehospital.com/blog.php?category=Gynaecology" },
    { name: "Dr. Ishaan Shevate", url: "https://www.drishanshevate.com/" }, 
    { name: "Plasma Skin & Hair", url: "https://plasmaskinhairclinic.com/" },
    { name: "Dr. Prajakta Sabale", url: "https://www.drprajaktasabale.com/" },
    { name: "Venus Women's Clinic", url: "https://venuswomensclinic.com/" }, 
    { name: "Dr. Tejaswini SKINNIVERSE", url: "https://drtejaswiniskinniverseclinics.in/" },
    { name: "Dr. Swatee Gaggare", url: "https://www.drswateegaggare.com/our-doctors" },
    { name: "Thorat Hospital", url: "https://www.thorathospitalmoshi.com/" }
  ];

  const renderClientCard = (partner, i) => (
    <Reveal key={i} delay={i * 100}>
      <a 
        href={partner.url !== "#" ? partner.url : undefined} 
        target={partner.url !== "#" ? "_blank" : undefined}
        rel="noopener noreferrer"
        className={`bg-[#2a2a2a] h-32 flex items-center justify-center p-6 text-center rounded border border-white/5 font-bold text-gray-500 hover:text-white hover:border-[#71CAC2] hover:bg-[#303030] transition-all duration-300 cursor-default group ${partner.url !== "#" ? "cursor-pointer" : ""}`}
      >
        <span className="group-hover:scale-105 transition-transform block">{partner.name}</span>
        {partner.url !== "#" && <ExternalLink size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />}
      </a>
    </Reveal>
  );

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
            {techPartners.map(renderClientCard)}
          </div>
        </div>

        {/* Industrial Section */}
        <div className="mb-24">
          <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Industrial Partners</h3>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industrialPartners.map(renderClientCard)}
          </div>
        </div>

        {/* Medical Section */}
        <div className="mb-24">
           <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Medical & Healthcare Partners</h3>
           </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {medicalPartners.map(renderClientCard)}
          </div>
        </div>
      </div>
    </div>
  );
}

function AiChatPage() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState([
    { type: 'bot', text: 'Hello. I am ROIDA AI, your intelligent branding and growth assistant. How can I help you scale today?' }
  ]);
  
  // REF for auto-scrolling
  const chatContainerRef = useRef(null);

  // AUTO-SCROLL EFFECT
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chat, isLoading]);

  const handleSend = async () => {
    if(!input.trim()) return;
    
    // Add user message
    const userMsg = { type: 'user', text: input };
    const newChatHistory = [...chat, userMsg];
    setChat(newChatHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "sonar",
          messages: [
            { role: "system", content: "You are ROIDA AI, a helpful assistant for branding, marketing, and business growth." },
            // Filter out the welcome message so the conversation starts with the user
            ...newChatHistory
              .filter((msg, index) => !(index === 0 && msg.type === 'bot')) // Remove initial welcome message
              .map(m => ({ role: m.type === 'user' ? 'user' : 'assistant', content: m.text }))
              .filter((msg, index, arr) => {
                 if (index === 0) return true;
                 return msg.role !== arr[index - 1].role;
              })
          ]
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error ${response.status}: ${errText}`);
      }

      const data = await response.json();
      
      if (data.choices && data.choices.length > 0) {
        const botResponse = data.choices[0].message.content;
        setChat(prev => [...prev, { type: 'bot', text: botResponse }]);
      } else {
        throw new Error("Invalid response format from API");
      }
    } catch (error) {
      console.error("Error fetching AI response:", error);
      setChat(prev => [...prev, { type: 'bot', text: "We hit some limit please contact team" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-4 pb-4 px-4 sm:px-6 h-[calc(100vh-6rem)] flex flex-col animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto w-full flex-grow flex flex-col h-full">
        <div className="text-center mb-4 sm:mb-6 shrink-0">
          <h1 className="font-montserrat font-bold text-3xl md:text-5xl mb-2">ROIDA AI</h1>
          <p className="text-gray-400 text-sm tracking-wide">Powered by Roida</p>
        </div>

        {/* Chat Container with min-h-0 for proper scrolling */}
        <div 
          ref={chatContainerRef}
          className="flex-1 bg-[#252525] rounded-t-xl border border-white/10 p-4 sm:p-6 overflow-y-auto flex flex-col gap-4 sm:gap-6 shadow-2xl min-h-0"
        >
           {chat.map((msg, i) => (
             <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
               <div className={`max-w-[85%] p-4 sm:p-5 rounded-2xl text-sm leading-relaxed shadow-md ${msg.type === 'user' ? 'bg-[#71CAC2] text-[#202020] font-medium rounded-tr-none' : 'bg-[#333] text-white border border-white/10 rounded-tl-none'}`}>
                 {msg.text}
               </div>
             </div>
           ))}
           {/* Loading Indicator */}
           {isLoading && (
             <div className="flex justify-start animate-in slide-in-from-bottom-2 duration-300">
               <div className="bg-[#333] text-white border border-white/10 rounded-tl-none p-4 rounded-2xl flex items-center gap-2">
                 <Loader className="animate-spin w-4 h-4 text-[#71CAC2]" />
                 <span className="text-xs text-gray-400">Thinking...</span>
               </div>
             </div>
           )}
        </div>

        {/* Input Area - shrink-0 ensures it never gets squashed */}
        <div className="bg-[#1a1a1a] p-4 border border-t-0 border-white/10 rounded-b-xl flex gap-3 shadow-lg shrink-0">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about branding, funnels, or automation..." 
            className="flex-grow bg-[#2a2a2a] text-white px-4 py-3 rounded outline-none focus:ring-2 focus:ring-[#71CAC2] transition-shadow"
            disabled={isLoading}
          />
          <button onClick={handleSend} disabled={isLoading} className="bg-[#71CAC2] text-[#202020] p-3 sm:p-4 rounded hover:bg-white transition-colors shadow-lg hover:shadow-[#71CAC2]/50 disabled:opacity-50 disabled:cursor-not-allowed shrink-0">
            <Send size={20} />
          </button>
        </div>

        {/* Feature Pills - Scrollable on mobile, shrink-0 to keep size */}
        <div className="mt-4 flex overflow-x-auto gap-3 justify-start sm:justify-center pb-2 no-scrollbar shrink-0">
          {['Brand Strategy', 'Ad Copy Gen', 'Funnel Diagnosis', 'Market Trends'].map((tag, i) => (
            <span key={i} onClick={() => { setInput(tag); }} className="text-xs text-gray-500 bg-[#1a1a1a] px-4 py-2 rounded-full border border-white/5 hover:border-[#71CAC2] hover:text-[#71CAC2] transition-colors cursor-pointer whitespace-nowrap">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Media Production',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // 'loading', 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const myForm = e.target;
    const formDataObj = new FormData(myForm);
    
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formDataObj).toString(),
      });
      
      setStatus('success');
      setFormData({
        name: '',
        phone: '',
        service: 'Media Production',
        email: '',
        message: ''
      });
    } catch (error) {
      console.warn("Form submission failed:", error);
      setStatus('error');
    }
  };

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <Reveal>
          <div>
            <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-8">
              Let's Grow Together
            </h1>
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
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-montserrat text-xl mb-1">Phone</h4>
                  <p className="text-gray-400">+91 8080261608</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded bg-[#2a2a2a] flex items-center justify-center flex-shrink-0 text-[#71CAC2] group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-montserrat text-xl mb-1">Email</h4>
                  <p className="text-gray-400">enquiry@roida.in</p>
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
          <div className="bg-[#2a2a2a] p-10 md:p-16 rounded border border-white/5 shadow-2xl relative overflow-hidden min-h-[600px] flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#71CAC2] to-blue-500"></div>
            
            {status === 'success' ? (
              <div className="text-center animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-400 border-2 border-green-500/30">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-3xl font-montserrat font-bold text-white mb-4">
                  Message Sent!
                </h3>
                <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                  Thank you for contacting Roida Media. Our team will review your message and get back to you shortly.
                </p>
                <button 
                  onClick={() => setStatus(null)} 
                  className="text-[#71CAC2] font-bold text-sm uppercase tracking-widest hover:text-white transition-colors border-b border-[#71CAC2] pb-1 hover:border-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form 
                name="contact" 
                method="post" 
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-8 relative"
              >
                {/* Required for Netlify Forms */}
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don’t fill this out: <input name="bot-field" />
                  </label>
                </p>

                {status === 'error' && (
                  <div className="bg-red-500/20 border border-red-500/50 p-4 rounded text-red-200 text-sm text-center mb-6 animate-in fade-in slide-in-from-top-2">
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                    className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors disabled:opacity-50" 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">
                      Phone
                    </label>
                    <input 
                      type="text" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      disabled={status === 'loading'}
                      className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors disabled:opacity-50" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">
                      Service Type
                    </label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      disabled={status === 'loading'}
                      className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors appearance-none disabled:opacity-50"
                    >
                      <option>Media Production</option>
                      <option>Marketing & Ads</option>
                      <option>Business Automation</option>
                      <option>Advanced Growth Systems</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                    className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors disabled:opacity-50" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">
                    Message
                  </label>
                  <textarea 
                    rows={4} 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                    className="w-full bg-[#202020] border border-white/10 p-5 text-white focus:border-[#71CAC2] outline-none rounded transition-colors resize-none disabled:opacity-50"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-[#71CAC2] text-[#202020] font-bold text-sm uppercase tracking-widest py-5 rounded hover:bg-white transition-all shadow-[0_0_20px_rgba(113,202,194,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader className="animate-spin" size={18} /> Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---
function ServiceCard({ icon, title, desc, onClick }) { 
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
      <div 
        onClick={onClick} 
        className="mt-8 flex items-center text-[#71CAC2] font-bold text-xs tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 cursor-pointer"
      >
        LEARN MORE <ChevronRight size={16} className="ml-2" />
      </div>
    </div>
  );
}

function TeamCard({ name, role, desc, linkedin }) {
  return (
    <a 
      href={linkedin} 
      target="_blank" 
      rel="noopener noreferrer"
      className="bg-[#2a2a2a] p-8 rounded border border-white/5 text-center hover:border-[#71CAC2] transition-all duration-500 group hover:-translate-y-2 hover:shadow-xl block cursor-pointer"
    >
      <div className="w-28 h-28 bg-[#202020] rounded-full mx-auto mb-6 flex items-center justify-center text-gray-600 group-hover:text-[#71CAC2] transition-colors duration-300 border border-white/5 group-hover:border-[#71CAC2]/30 relative">
        <User size={48} />
        <div className="absolute bottom-0 right-0 bg-[#0077B5] p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Linkedin size={14} className="text-white" />
        </div>
      </div>
      <h3 className="font-montserrat font-bold text-xl text-white mb-1">{name}</h3>
      <p className="text-[#71CAC2] text-xs uppercase font-bold mb-5 tracking-wider">{role}</p>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </a>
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
