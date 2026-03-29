import React, { useState, useEffect, useRef } from 'react';
import Markdown from "react-markdown";
import { Routes, Route, useNavigate, useLocation, useParams, Navigate } from 'react-router-dom';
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
  Linkedin,
  Instagram,
  Target,
  BarChart2,
  RefreshCw
} from 'lucide-react';

// --- IMAGE IMPORTS ---
import logoImg from "./assets/RoidaPrimarylogo.png";
import asjDesignerImg from "./assets/asjDesigner.png";

// --- CONFIG ---
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// --- SHARED DATA ---
const SERVICES_DATA = {
  'media-production': { title: "Media Production", desc: "High-end video production, product shoots, motion graphics, and AI video generation." },
  'marketing-ads': { title: "Marketing & Ads", desc: "Complete Marketing & Ads solutions including Social Media Marketing, Paid Ads (Meta/Google), Email Campaigns, Media Buying, Creative Strategy." },
  'branding-design': { title: "Branding & Design", desc: "Complete Branding & Design solutions including Logo Design, Brand Identity Systems, Packaging, Print Collaterals, AI Concepts." },
  'web-app-dev': { title: "Web & App Dev", desc: "Intuitive, modern, and responsive interfaces that users love to interact with on any device." },
  'business-automation': { title: "Business Automation", desc: "Automate repetitive tasks, streamline operations, and ensure your business runs smoothly 24/7 without manual intervention." },
  'ai-automation': { title: "AI & Automation", desc: "Custom chatbots, CRM automation, and predictive analytics to streamline your business." },
  'content-creation': { title: "Content Creation", desc: "Complete Content Creation solutions including Ads Content, Script Writing, Blogs & Articles, Social Media Content, AI-Assisted Content." }
};

const PREMIUM_SYSTEMS_DATA = {
  'revenue-recovery': { title: "Revenue Recovery Systems", desc: "Capture lost revenue from abandoned carts and inactive leads using automated, high-touch sequences." },
  'activation-onboarding': { title: "Activation & Onboarding", desc: "Streamline the customer journey from first touch to first purchase with psychology-backed flows." },
  'conversion-psychology': { title: "Conversion Psychology", desc: "Deep audit of user behavior to optimize copy, design, and flow for maximum conversion rates." },
  'winback-reactivation': { title: "Winback & Reactivation", desc: "Bring dormant customers back to life with value-driven offers and personalized re-engagement." },
  'pricing-optimization': { title: "Pricing Optimization", desc: "Data-backed pricing strategies to maximize margins without sacrificing conversion volume." },
  'customer-success': { title: "Customer Success Auto", desc: "Automate post-purchase support and success milestones to reduce churn and boost satisfaction." },
  'data-driven-funnel': { title: "Data-Driven Funnel Opt", desc: "Continuous A/B testing and funnel refinement based on real-time user data analysis." },
  'upgrade-upsell': { title: "Upgrade & Upsell Auto", desc: "Smart logic to suggest relevant upgrades at the exact moment a customer is ready to buy more." },
  'product-marketing': { title: "Product Marketing Systems", desc: "Go-to-market frameworks that position your product as the only logical solution." },
  'retention-service': { title: "Retention-as-a-Service", desc: "A holistic system dedicated to keeping your existing customers happy, loyal, and paying." },
  'clv-engineering': { title: "CLV Engineering", desc: "Strategic engineering of the customer lifecycle to maximize the total Lifetime Value (CLV)." },
  'ai-personalization': { title: "AI-Based Personalization", desc: "Deploy AI to serve unique content and offers to every single visitor based on behavior." }
};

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
    
    /* Utility Animations */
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

    @keyframes flow-line {
      0% { width: 0; opacity: 0; left: 0; }
      50% { opacity: 1; }
      100% { width: 100%; opacity: 0; left: 0; }
    }
    .animate-flow {
      animation: flow-line 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    
    @keyframes move-right {
      0% { left: 0; opacity: 0; }
      20% { opacity: 1; }
      80% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }
    .animate-move-right {
      animation: move-right 3s linear infinite;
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

// --- HELPER COMPONENTS ---
function ServiceCard({ icon, title, desc, onClick }) {
  const [showAction, setShowAction] = useState(false);

  const handleToggle = () => {
    if (window.innerWidth < 1024) {
      // Mobile: show CTA first
      setShowAction(true);
    }
  };

  return (
    <div
      onClick={handleToggle}
      className="bg-[#2a2a2a] p-10 rounded border border-white/5 
      hover:border-[#71CAC2]/50 transition-all group h-full 
      hover:-translate-y-3 duration-500 shadow-lg hover:shadow-2xl
      flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="mb-8 p-5 bg-[#202020] rounded inline-flex 
        group-hover:text-[#71CAC2] transition-colors duration-300 shadow-inner">
          {icon}
        </div>
        <h3 className="text-2xl font-montserrat font-bold mb-4 text-white">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed text-base">{desc}</p>
      </div>

      {/* CTA */}
      <button
        onClick={(e) => {
          e.stopPropagation();

          if (window.innerWidth < 1024) {
            // If not visible yet, show instead of navigate
            if (!showAction) {
              setShowAction(true);
              return;
            }
          }

          if (typeof onClick === "function") {
            onClick();
          }
        }}
        className={`
          mt-8 inline-flex items-center gap-2 text-[#71CAC2] font-bold text-xs tracking-widest 
          transition-all duration-500
          ${showAction ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0
        `}
      >
        LEARN MORE <ChevronRight size={16} />
      </button>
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

// --- NEW COMPONENT: In-App Browser Warning ---
const InAppBrowserWarning = () => {
  const [showWarning, setShowWarning] = useState(false);
  const [isAndroidOS, setIsAndroidOS] = useState(false);

  useEffect(() => {
    // Grab the user agent string
    const ua = navigator.userAgent || navigator.vendor || window.opera;
    
    // Check if the browser is Instagram
    const isInstagram = (ua.indexOf('Instagram') > -1);
    const isAndroid = (ua.indexOf('Android') > -1);

    if (isInstagram) {
      setIsAndroidOS(isAndroid);
      
      // Attempt to auto-redirect Android users immediately
      if (isAndroid) {
        window.location.href = "intent://www.roida.in/roida-ai#Intent;scheme=https;package=com.android.chrome;end";
      }
      
      // Show the overlay (For iOS, and as a fallback if Android auto-redirect gets blocked)
      setShowWarning(true);
      document.body.style.overflow = 'hidden'; 
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleAndroidForceOpen = () => {
    // Explicitly fire the intent on button click to bypass Instagram blockers
    window.location.href = "intent://www.roida.in/roida-ai#Intent;scheme=https;package=com.android.chrome;end";
  };

  if (!showWarning) return null;

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#f4f6f8] z-[999999] flex justify-center text-center font-sans">
      <div className="bg-white p-8 mt-16 mx-5 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] h-fit max-w-md border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mt-0 mb-4">Action Required 🌐</h2>
        <p className="text-gray-600 text-base leading-relaxed mb-6">
          Instagram's browser doesn't support all our AI features. For the best experience, please open this page in your system browser.
        </p>

        {/* ANDROID ONLY BUTTON */}
        {isAndroidOS ? (
          <div className="mb-6 border-b border-gray-100 pb-6">
            <button 
              onClick={handleAndroidForceOpen}
              className="w-full bg-[#71CAC2] text-[#202020] font-bold text-sm uppercase tracking-widest py-4 rounded shadow-lg hover:bg-[#5bb8b0] transition-colors"
            >
              Open in Google Chrome
            </button>
            <p className="text-xs text-gray-400 mt-3">If the button doesn't work, tap the <strong>⋮</strong> menu in the top right and select "Open in Chrome".</p>
          </div>
        ) : null}

        {/* UNIVERSAL INSTRUCTIONS (Mainly for iOS) */}
        <p className="text-gray-800 text-lg">
          Tap the <strong><span className="font-black text-2xl tracking-widest">{isAndroidOS ? '⋮' : '⋯'}</span></strong> in the top right corner and choose:<br/><br/>
          <strong>"Open in system browser"</strong>
        </p>
      </div>
    </div>
  );
};


// --- PAGE COMPONENTS ---

function PremiumSystemDetailPage({ onBack, navigate }) {
  const { systemId } = useParams();
  const service = PREMIUM_SYSTEMS_DATA[systemId];

  // If someone types a bad URL or system ID, redirect them safely back to premium services
  if (!service) {
    return <Navigate to="/premium-services" replace />;
  }

  const isPricing = service.title.includes("Pricing");
  const isRevenue = service.title.includes("Revenue");
  const isWinback = service.title.includes("Winback") || service.title.includes("Reactivation");
  const isSuccess = service.title.includes("Success");
  const isRetentionService = service.title === "Retention-as-a-Service";
  const isRetention = (service.title.includes("Retention") || service.title.includes("Success")) && !isWinback && !isSuccess && !isRetentionService;
  const isAI = service.title.includes("AI") || service.title.includes("Data") || service.title.includes("Funnel");
  const isActivation = service.title.includes("Activation");
  const isConversion = service.title.includes("Conversion") || service.title.includes("Psychology");
  const isProductMarketing = service.title.includes("Product Marketing");
  const isCLV = service.title.includes("CLV") || service.title.includes("Lifetime Value");
  const isStrategy = !isRevenue && !isRetention && !isAI && !isActivation && !isConversion && !isWinback && !isPricing && !isSuccess && !isProductMarketing && !isCLV && !isRetentionService;

  return (
    <div className="min-h-screen bg-[#101010] py-24 px-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-400 hover:text-[#71CAC2] transition-colors mb-12 font-bold text-sm tracking-widest uppercase"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Ecosystems
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#2a2a2a] border border-white/10 text-[#71CAC2] text-xs font-bold uppercase tracking-widest mb-6">
              <Cpu size={14} /> Engineered System
            </div>
            <h1 className="font-montserrat font-bold text-4xl md:text-5xl mb-6 text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {service.desc}
            </p>
            
            <div className="space-y-6 mb-10">
              {isCLV ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Map size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Lifecycle Mapping</h4>
                      <p className="text-sm text-gray-400">Architecting the ideal path from first purchase to high-value advocate.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Layers size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Cross-Sell Matrix</h4>
                      <p className="text-sm text-gray-400">Identify natural product adjacencies to systematically increase average order value.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Shield size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">VIP Engineering</h4>
                      <p className="text-sm text-gray-400">Create exclusive tiers that psychologically incentivize higher spending and retention.</p>
                    </div>
                  </div>
                </>
              ) : isAI ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Scan size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Behavioral Fingerprinting</h4>
                      <p className="text-sm text-gray-400">We track 50+ data points in real-time to categorize visitor intent instantly.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Layers size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Liquid Content</h4>
                      <p className="text-sm text-gray-400">Headlines, images, and CTAs that rewrite themselves to match the user's predicted desire.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Cpu size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Algo-Driven Offers</h4>
                      <p className="text-sm text-gray-400">Presenting the exact right discount or bundle at the moment of highest conversion probability.</p>
                    </div>
                  </div>
                </>
              ) : isProductMarketing ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Target size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Market Positioning</h4>
                      <p className="text-sm text-gray-400">We define the unique narrative that separates your product from the noise.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Send size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Launch Architecture</h4>
                      <p className="text-sm text-gray-400">A multi-channel roadmap designed to maximize day-one impact and momentum.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Sales Enablement</h4>
                      <p className="text-sm text-gray-400">Equipping your team with the battle cards, decks, and assets needed to close.</p>
                    </div>
                  </div>
                </>
              ) : isPricing ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Elasticity Modeling</h4>
                      <p className="text-sm text-gray-400">Analyzing historical data to predict volume at different price points.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Layers size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Decoy Structuring</h4>
                      <p className="text-sm text-gray-400">Creating pricing tiers that mathematically push users towards the highest margin option.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">A/B Price Validation</h4>
                      <p className="text-sm text-gray-400">Live testing of price points to scientifically determine the revenue peak.</p>
                    </div>
                  </div>
                </>
              ) : isSuccess ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Usage Telemetry</h4>
                      <p className="text-sm text-gray-400">We track feature adoption to trigger timely support or praise.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Milestone Automation</h4>
                      <p className="text-sm text-gray-400">Celebrate user wins automatically to reinforce habit loops.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Shield size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Churn Pre-emption</h4>
                      <p className="text-sm text-gray-400">Flag at-risk accounts before they churn based on login patterns.</p>
                    </div>
                  </div>
                </>
              ) : isActivation ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Scan size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Friction Audit</h4>
                      <p className="text-sm text-gray-400">We eliminate every unnecessary click between sign-up and value.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Zap size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">"Aha!" Acceleration</h4>
                      <p className="text-sm text-gray-400">Drastically reduce time-to-value to lock in user engagement early.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Lifecycle Nudges</h4>
                      <p className="text-sm text-gray-400">Behavior-triggered messages that guide users back to the platform.</p>
                    </div>
                  </div>
                </>
              ) : isConversion ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Scan size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Heuristic Analysis</h4>
                      <p className="text-sm text-gray-400">Deep dive into user behavior to spot cognitive friction.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Cpu size={24} /> 
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Neuromarketing Triggers</h4>
                      <p className="text-sm text-gray-400">Implementing urgency, scarcity, and social proof.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <BarChart2 size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">A/B Testing</h4>
                      <p className="text-sm text-gray-400">Data-backed validation of the highest converting variant.</p>
                    </div>
                  </div>
                </>
              ) : isWinback ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <User size={24} className="opacity-50" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Dormancy Audit</h4>
                      <p className="text-sm text-gray-400">We analyze behavior to pinpoint exactly when and why users drop off.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Value-Injection Offers</h4>
                      <p className="text-sm text-gray-400">Strategic incentives deployed at the critical "winback" window.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <RefreshCw size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Re-Habituation</h4>
                      <p className="text-sm text-gray-400">Post-return sequences designed to reintegrate users into the daily loop.</p>
                    </div>
                  </div>
                </>
              ) : isRetention ? (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Shield size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Churn Risk Analysis</h4>
                      <p className="text-sm text-gray-400">Predictive modeling to identify at-risk customers before they cancel.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Loyalty Loops</h4>
                      <p className="text-sm text-gray-400">Automated reward and appreciation sequences to reinforce habit.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Feedback Synthesis</h4>
                      <p className="text-sm text-gray-400">Closing the loop by turning customer feedback into visible product improvements.</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Diagnostic Phase</h4>
                      <p className="text-sm text-gray-400">We analyze your current metrics to identify leaks and opportunities.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <Layers size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Integration</h4>
                      <p className="text-sm text-gray-400">Seamlessly plugging into your existing stack (Shopify, CRM, Email).</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded bg-[#1a1a1a] flex items-center justify-center text-[#71CAC2] shrink-0 border border-white/5">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Optimization</h4>
                      <p className="text-sm text-gray-400">Continuous testing to improve performance month over month.</p>
                    </div>
                  </div>
                </>
              )}
            </div>

            <button 
              onClick={() => navigate('contact')}
              className="bg-[#71CAC2] text-[#202020] px-10 py-4 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-all shadow-lg hover:-translate-y-1"
            >
              Deploy This System
            </button>
          </div>

          {/* Visualization Side */}
          <div className="relative h-[500px] bg-[#1a1a1a] rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden p-8 shadow-2xl">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            
            {isCLV && (
              <div className="flex items-end gap-4 h-64 w-full max-w-sm px-8">
                 <div className="w-1/3 bg-gray-700 h-1/3 rounded-t relative group flex justify-center">
                    <span className="absolute -top-6 text-xs text-gray-500">$100</span>
                    <span className="absolute bottom-2 text-[10px] text-gray-400">Acquisition</span>
                 </div>
                 <div className="w-1/3 bg-gray-600 h-1/2 rounded-t relative group flex justify-center">
                    <span className="absolute -top-6 text-xs text-gray-500">$350</span>
                    <span className="absolute bottom-2 text-[10px] text-gray-400">Expansion</span>
                 </div>
                 <div className="w-1/3 bg-[#71CAC2] h-full rounded-t relative group flex justify-center shadow-[0_0_20px_rgba(113,202,194,0.3)]">
                    <span className="absolute -top-6 text-sm font-bold text-[#71CAC2]">$1,200</span>
                    <span className="absolute bottom-2 text-[10px] text-[#202020] font-bold">Engineered CLV</span>
                 </div>
              </div>
            )}

            {isProductMarketing && (
              <div className="flex flex-col items-center gap-4 w-64">
                <div className="w-full bg-gray-800 p-4 rounded-lg border border-white/10 flex items-center gap-3 relative z-10 shadow-lg">
                   <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center border border-white/20">
                     <Target size={16} className="text-gray-400" />
                   </div>
                   <div>
                     <div className="text-xs text-gray-500 font-bold uppercase">Phase 1</div>
                     <div className="text-sm font-bold text-gray-300">Definition</div>
                   </div>
                </div>
                <ArrowRight size={20} className="text-gray-600 rotate-90" />
                <div className="w-full bg-gray-800 p-4 rounded-lg border border-white/10 flex items-center gap-3 relative z-10 shadow-lg">
                   <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center border border-white/20">
                     <Send size={16} className="text-gray-400" />
                   </div>
                   <div>
                     <div className="text-xs text-gray-500 font-bold uppercase">Phase 2</div>
                     <div className="text-sm font-bold text-gray-300">Distribution</div>
                   </div>
                </div>
                <ArrowRight size={20} className="text-[#71CAC2] rotate-90" />
                <div className="w-full bg-[#2a2a2a] p-4 rounded-lg border border-[#71CAC2] flex items-center gap-3 relative z-10 shadow-[0_0_30px_rgba(113,202,194,0.2)]">
                   <div className="w-8 h-8 rounded-full bg-[#71CAC2] flex items-center justify-center text-[#202020]">
                     <TrendingUp size={16} />
                   </div>
                   <div>
                     <div className="text-xs text-[#71CAC2] font-bold uppercase">Phase 3</div>
                     <div className="text-sm font-bold text-white">Market Scale</div>
                   </div>
                </div>
              </div>
            )}

            {isSuccess && (
              <div className="w-full max-w-xs bg-[#2a2a2a] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                  <div className="bg-[#202020] p-4 border-b border-white/5 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                          <span className="text-xs font-bold text-white">Acme Corp</span>
                      </div>
                      <span className="text-[10px] text-gray-500">Just Now</span>
                  </div>
                  <div className="p-6 flex flex-col gap-6">
                      <div>
                          <div className="flex justify-between text-xs mb-2">
                              <span className="text-gray-400">Health Score</span>
                              <span className="text-[#71CAC2] font-bold">94/100</span>
                          </div>
                          <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                              <div className="h-full bg-[#71CAC2] w-[94%] shadow-[0_0_10px_#71CAC2]"></div>
                          </div>
                      </div>
                      
                      <div className="space-y-3">
                          <div className="flex items-center gap-3 opacity-50">
                              <CheckCircle size={14} className="text-gray-500" />
                              <span className="text-xs text-gray-500 line-through">Onboarding Email</span>
                          </div>
                           <div className="flex items-center gap-3">
                              <CheckCircle size={14} className="text-[#71CAC2]" />
                              <span className="text-xs text-white">Feature Adoption Alert</span>
                          </div>
                          <div className="flex items-center gap-3 bg-[#71CAC2]/10 p-2 rounded border border-[#71CAC2]/30">
                              <Zap size={14} className="text-[#71CAC2] animate-bounce" />
                              <span className="text-xs text-[#71CAC2] font-bold">Trigger: Upsell Opportunity</span>
                          </div>
                      </div>
                  </div>
              </div>
            )}

            {isPricing && (
              <div className="flex gap-4 items-end">
                  <div className="w-24 h-32 bg-[#2a2a2a] rounded border border-white/10 flex flex-col justify-between p-4 opacity-60">
                      <span className="text-xs text-gray-500 font-bold">Basic</span>
                      <span className="text-lg text-white font-bold">$19</span>
                  </div>
                  <div className="w-28 h-48 bg-[#202020] rounded border border-[#71CAC2] flex flex-col justify-between p-4 shadow-[0_0_30px_rgba(113,202,194,0.3)] transform -translate-y-4">
                      <div className="bg-[#71CAC2] text-[#202020] text-[10px] font-bold px-2 py-1 rounded w-fit mb-2 animate-pulse">BEST VALUE</div>
                      <div>
                        <span className="text-xs text-[#71CAC2] font-bold block">Pro</span>
                        <span className="text-2xl text-white font-bold">$49</span>
                      </div>
                  </div>
                  <div className="w-24 h-40 bg-[#2a2a2a] rounded border border-white/10 flex flex-col justify-between p-4 opacity-60">
                      <span className="text-xs text-gray-500 font-bold">Max</span>
                      <span className="text-lg text-white font-bold">$99</span>
                  </div>
              </div>
            )}

            {isRevenue && (
              <div className="relative w-full max-w-sm">
                <div className="flex items-end justify-between h-64 gap-4 px-4 pb-4 border-b border-gray-700">
                  <div className="w-full bg-[#333] h-[40%] rounded-t relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-gray-500">$10k</div>
                  </div>
                  <div className="w-full bg-[#444] h-[60%] rounded-t relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-gray-500">$25k</div>
                  </div>
                  <div className="w-full bg-[#71CAC2] h-[85%] rounded-t relative group animate-pulse">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-[#71CAC2] font-bold">$50k</div>
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] text-[#202020] font-bold bg-white/80 px-2 rounded">Recovered</div>
                  </div>
                </div>
                <p className="text-center mt-6 text-[#71CAC2] font-mono text-sm">REVENUE RECOVERY PROTOCOL ACTIVE</p>
              </div>
            )}

            {(isRetention || isRetentionService) && (
              <div className="relative">
                <div className="w-64 h-64 rounded-full border-4 border-[#333] border-t-[#71CAC2] animate-spin-slow flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full border-4 border-[#333] border-b-[#71CAC2] animate-spin flex items-center justify-center" style={{ animationDirection: 'reverse', animationDuration: '8s' }}>
                     <div className="w-32 h-32 rounded-full bg-[#71CAC2]/10 flex items-center justify-center backdrop-blur-sm">
                       <Heart size={48} className="text-[#71CAC2] fill-[#71CAC2] animate-pulse" />
                     </div>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-dashed border-white/10 animate-spin-slow" style={{ animationDuration: '20s' }}></div>
                <p className="text-center mt-8 text-[#71CAC2] font-mono text-sm">CUSTOMER LIFECYCLE LOOP</p>
              </div>
            )}

            {isAI && (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="grid grid-cols-3 gap-8 relative z-10">
                  <div className="w-16 h-16 bg-[#2a2a2a] rounded-lg border border-white/10 flex items-center justify-center text-gray-500">Raw Data</div>
                  <div className="w-16 h-16 bg-[#2a2a2a] rounded-lg border border-white/10 flex items-center justify-center text-gray-500">Behavior</div>
                  <div className="w-16 h-16 bg-[#2a2a2a] rounded-lg border border-white/10 flex items-center justify-center text-gray-500">History</div>
                </div>
                
                <div className="h-16 w-1 bg-gradient-to-b from-gray-700 to-[#71CAC2] my-2 relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-full h-1/2 bg-white/50 animate-flow"></div>
                </div>

                <div className="w-24 h-24 bg-[#71CAC2] rounded-xl shadow-[0_0_30px_rgba(113,202,194,0.4)] flex items-center justify-center relative z-20">
                  <Cpu size={40} className="text-[#202020]" />
                  <div className="absolute -inset-1 rounded-xl border border-[#71CAC2] animate-ping-slow"></div>
                </div>

                <div className="h-16 w-1 bg-gradient-to-b from-[#71CAC2] to-gray-700 my-2 relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-full h-1/2 bg-white/50 animate-flow"></div>
                </div>

                <div className="px-6 py-3 bg-white text-black font-bold rounded shadow-lg">Personalized Offer</div>
              </div>
            )}

            {isActivation && (
              <div className="w-full max-w-sm flex flex-col gap-4">
                <div className="bg-[#2a2a2a] p-4 rounded-lg border border-white/5 flex items-center gap-4 opacity-50">
                   <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold text-xs">1</div>
                   <span className="text-gray-400 font-bold">Sign Up</span>
                </div>
                <div className="h-8 w-0.5 bg-gray-600 mx-auto"></div>
                
                <div className="bg-[#2a2a2a] p-4 rounded-lg border border-[#71CAC2] flex items-center gap-4 relative shadow-[0_0_20px_rgba(113,202,194,0.2)]">
                   <div className="w-8 h-8 rounded-full bg-[#71CAC2] flex items-center justify-center text-[#202020] font-bold text-xs animate-pulse">2</div>
                   <span className="text-white font-bold">First Victory</span>
                   <div className="absolute right-4 text-[#71CAC2]"><Zap size={16} fill="currentColor"/></div>
                </div>

                <div className="h-8 w-0.5 bg-gray-600 mx-auto"></div>

                <div className="bg-[#2a2a2a] p-4 rounded-lg border border-white/5 flex items-center gap-4 opacity-50">
                   <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold text-xs">3</div>
                   <span className="text-gray-400 font-bold">Habit Formed</span>
                </div>
              </div>
            )}

            {isConversion && (
              <div className="w-full max-w-sm flex gap-6 items-end h-64">
                 <div className="flex-1 flex flex-col items-center gap-2 opacity-50">
                    <div className="w-full bg-[#2a2a2a] rounded-lg h-32 border border-white/10 relative p-2 flex flex-col gap-2">
                        <div className="w-full h-2 bg-gray-600 rounded"></div>
                        <div className="w-2/3 h-2 bg-gray-600 rounded"></div>
                        <div className="mt-auto w-full h-8 bg-gray-700 rounded flex items-center justify-center text-[10px] text-gray-400">Buy</div>
                    </div>
                    <span className="text-xs font-bold text-gray-500">Variant A</span>
                    <div className="text-lg font-bold text-gray-500">1.2%</div>
                 </div>

                 <div className="text-gray-600 font-bold mb-12">VS</div>

                 <div className="flex-1 flex flex-col items-center gap-2 relative">
                    <div className="absolute -top-12 bg-[#71CAC2] text-[#202020] text-[10px] font-bold px-2 py-1 rounded animate-bounce">WINNER</div>
                    <div className="w-full bg-[#2a2a2a] rounded-lg h-32 border border-[#71CAC2] relative p-2 flex flex-col gap-2 shadow-[0_0_20px_rgba(113,202,194,0.1)]">
                        <div className="w-full h-2 bg-[#71CAC2] rounded opacity-80"></div>
                        <div className="w-2/3 h-2 bg-[#71CAC2] rounded opacity-60"></div>
                        <div className="mt-auto w-full h-8 bg-[#71CAC2] rounded flex items-center justify-center text-[10px] text-[#202020] font-bold animate-pulse">Buy Now</div>
                    </div>
                    <span className="text-xs font-bold text-[#71CAC2]">Variant B</span>
                    <div className="text-lg font-bold text-[#71CAC2]">4.8%</div>
                 </div>
              </div>
            )}

            {isWinback && (
              <div className="flex items-center justify-between w-full max-w-md px-4">
                <div className="flex flex-col items-center gap-2 opacity-50">
                  <div className="w-16 h-16 rounded-full bg-[#2a2a2a] border border-gray-600 flex items-center justify-center relative">
                    <User size={32} className="text-gray-500" />
                  </div>
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Dormant</span>
                </div>

                <div className="flex-1 h-0.5 bg-gray-700 relative mx-4">
                   <div className="absolute top-1/2 left-0 -translate-y-1/2 bg-[#71CAC2] p-1.5 rounded-full shadow-[0_0_15px_rgba(113,202,194,0.5)] animate-move-right">
                      <Mail size={12} className="text-[#202020]" />
                   </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#2a2a2a] border border-[#71CAC2] flex items-center justify-center relative shadow-[0_0_30px_rgba(113,202,194,0.2)]">
                    <User size={32} className="text-[#71CAC2]" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-[#202020] flex items-center justify-center animate-bounce">
                       <CheckCircle size={10} className="text-[#202020]" />
                    </div>
                  </div>
                  <span className="text-xs text-[#71CAC2] font-bold uppercase tracking-wider">Reactivated</span>
                </div>
              </div>
            )}

            {isStrategy && (
              <div className="flex flex-col items-center">
                 <div className="flex gap-4 mb-4">
                   <div className="w-20 h-24 border-2 border-dashed border-gray-600 rounded bg-[#202020]"></div>
                   <div className="w-20 h-24 border-2 border-[#71CAC2] rounded bg-[#2a2a2a] shadow-lg transform -translate-y-4"></div>
                   <div className="w-20 h-24 border-2 border-dashed border-gray-600 rounded bg-[#202020]"></div>
                 </div>
                 <ArrowRight size={32} className="text-[#71CAC2] rotate-90 my-4" />
                 <div className="w-64 p-4 bg-[#71CAC2] text-[#202020] font-bold text-center rounded">
                   Optimized Outcome
                 </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceDetailsPage({ onBack, navigate }) {
  const { serviceId } = useParams();
  const service = SERVICES_DATA[serviceId];

  // If someone types a bad URL, redirect them safely back to work
  if (!service) {
    return <Navigate to="/work" replace />;
  }

  const isMarketing = service.title === "Marketing & Ads";
  const isBranding = service.title === "Branding & Design";
  const isAppDev = service.title === "Web & App Dev";
  const isAutomation = service.title === "Business Automation" || service.title === "AI & Automation"; 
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
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-400 hover:text-[#71CAC2] transition-colors mb-12 font-bold text-sm tracking-widest uppercase"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Services
        </button>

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
          
          {isBranding ? (
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#151515] p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <div className="flex items-center justify-center bg-[#202020] rounded-lg overflow-hidden">
                  <img
                    src={asjDesignerImg}
                    alt="Aishwarya Joshi – Senior Designer"
                    className="w-full h-auto object-contain max-h-[280px] md:max-h-[420px] transition-all duration-500 opacity-95"
                  />
                </div>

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
                    Browse Aishwarya’s curated portfolio across branding, identity systems, and digital design.
                  </p>

                  <div className="flex flex-wrap gap-4 mt-2">
                    <a
                      href="http://aishwaryadesigns.framer.website/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#71CAC2] text-[#202020] px-6 py-3 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-colors w-full sm:w-auto"
                    >
                      Framer Portfolio <ExternalLink size={14} />
                    </a>

                    <a
                      href={behanceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-white text-[#202020] px-6 py-3 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-[#71CAC2] transition-colors w-full sm:w-auto"
                    >
                      Behance Portfolio <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : isMedia ? (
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

function PremiumServicesPage({ navigate, onBack }) {
  const systems = [
    { id: 'revenue-recovery', title: "Revenue Recovery Systems", icon: <TrendingUp size={32}/>, desc: "Capture lost revenue from abandoned carts and inactive leads using automated, high-touch sequences." },
    { id: 'activation-onboarding', title: "Activation & Onboarding", icon: <Zap size={32}/>, desc: "Streamline the customer journey from first touch to first purchase with psychology-backed flows." },
    { id: 'conversion-psychology', title: "Conversion Psychology", icon: <Cpu size={32}/>, desc: "Deep audit of user behavior to optimize copy, design, and flow for maximum conversion rates." },
    { id: 'winback-reactivation', title: "Winback & Reactivation", icon: <Activity size={32}/>, desc: "Bring dormant customers back to life with value-driven offers and personalized re-engagement." },
    { id: 'pricing-optimization', title: "Pricing Optimization", icon: <TrendingUp size={32}/>, desc: "Data-backed pricing strategies to maximize margins without sacrificing conversion volume." },
    { id: 'customer-success', title: "Customer Success Auto", icon: <User size={32}/>, desc: "Automate post-purchase support and success milestones to reduce churn and boost satisfaction." },
    { id: 'data-driven-funnel', title: "Data-Driven Funnel Opt", icon: <Database size={32}/>, desc: "Continuous A/B testing and funnel refinement based on real-time user data analysis." },
    { id: 'upgrade-upsell', title: "Upgrade & Upsell Auto", icon: <ArrowRight size={32}/>, desc: "Smart logic to suggest relevant upgrades at the exact moment a customer is ready to buy more." },
    { id: 'product-marketing', title: "Product Marketing Systems", icon: <Layout size={32}/>, desc: "Go-to-market frameworks that position your product as the only logical solution." },
    { id: 'retention-service', title: "Retention-as-a-Service", icon: <Shield size={32}/>, desc: "A holistic system dedicated to keeping your existing customers happy, loyal, and paying." },
    { id: 'clv-engineering', title: "CLV Engineering", icon: <CheckCircle size={32}/>, desc: "Strategic engineering of the customer lifecycle to maximize the total Lifetime Value (CLV)." },
    { id: 'ai-personalization', title: "AI-Based Personalization", icon: <Cpu size={32}/>, desc: "Deploy AI to serve unique content and offers to every single visitor based on behavior." },
  ];

  return (
    <div className="py-24 px-6 min-h-screen bg-[#151515]">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-400 hover:text-[#71CAC2] transition-colors mb-12 font-bold text-sm tracking-widest uppercase"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Work
        </button>

        <Reveal>
          <div className="mb-20">
            <h1 className="font-montserrat font-bold text-4xl md:text-6xl mb-6 leading-tight">
              Premium Growth <span className="text-[#71CAC2]">Ecosystems</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed border-l-4 border-[#71CAC2] pl-6">
              Beyond standard services. These are high-impact, engineered systems designed for scaling businesses, recovering revenue, and maximizing customer lifetime value.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((sys, i) => (
            <Reveal key={sys.id} delay={i * 50}>
              <div 
                onClick={() => navigate(`/premium-services/${sys.id}`)}
                className="bg-[#202020] p-8 rounded-xl border border-white/5 hover:border-[#71CAC2] group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(113,202,194,0.1)] flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-[#2a2a2a] rounded-lg text-[#71CAC2] group-hover:bg-[#71CAC2] group-hover:text-[#202020] transition-colors">
                    {sys.icon}
                  </div>
                  <ArrowRight size={20} className="text-gray-600 group-hover:text-[#71CAC2] group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-montserrat font-bold text-xl text-white mb-3">{sys.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-grow">{sys.desc}</p>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#71CAC2] opacity-0 group-hover:opacity-100 transition-opacity">Explore System</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomePage({ navigate }) {
  return (
    <>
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
                  onClick={() => navigate('/work/media-production')}
                />
              </Reveal>
              <Reveal delay={300} className="h-full">
                <ServiceCard 
                  icon={<Cpu size={40} className="text-[#71CAC2]" />}
                  title="AI & Automation"
                  desc="Custom chatbots, CRM automation, and predictive analytics to streamline your business."
                  onClick={() => navigate('/work/ai-automation')}
                />
              </Reveal>
              <Reveal delay={500} className="h-full">
                <ServiceCard 
                  icon={<Layout size={40} className="text-[#71CAC2]" />}
                  title="Web & App Dev"
                  desc="Intuitive, modern, and responsive interfaces that users love to interact with on any device."
                  onClick={() => navigate('/work/web-app-dev')}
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
      name: "Komal Deo", 
      role: "Senior UI/UX Designer", 
      desc: "Ensures every digital touchpoint is intuitive, modern, and user-centric.", 
      linkedin: "https://www.linkedin.com/in/komaldeo28/" 
    },
    { 
      name: "Tanmay Patil", 
      role: "Software Developer", 
      desc: "Architects robust software solutions that power scalable digital ecosystems.", 
      linkedin: "https://www.linkedin.com/in/tanmay-patil-b504622b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
    },
    { 
      name: "Maithili Pawar", 
      role: "Jr. Graphic Designer", 
      desc: "Supports brand aesthetics with fresh, creative visual content.", 
      linkedin: "https://www.linkedin.com/in/maithili-pawar-b670892ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
    },
    { 
      name: "Raunak Raj", 
      role: "Functionality Tester", 
      desc: "Guarantees flawless functionality and user experience through rigorous testing.", 
      linkedin: "https://www.linkedin.com/in/raunak-raj-087b02315?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
    },
    { 
      name: "Anushka Bhanarkar", 
      role: "CRM", 
      desc: "Builds lasting client relationships and ensures seamless project delivery.", 
      linkedin: "https://www.linkedin.com/in/anushka-bhanarkar-a55b4b304?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
    }
  ];

  return (
    <div className="py-24 px-6 bg-[#202020]">
      <div className="max-w-7xl mx-auto">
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

        <Reveal>
          <div className="bg-[#1a1a1a] p-12 rounded-lg border border-white/5 flex flex-col md:flex-row gap-16 items-center shadow-2xl hover:shadow-[0_0_40px_rgba(113,202,194,0.1)] transition-shadow duration-500">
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

function WorkPage({ navigate }) {
  const services = [
    {
      id: 'media-production',
      category: "Media Production",
      items: ["Video Production", "AI Video Generation", "Product Shoots", "Promo Films", "Motion Graphics"]
    },
    {
      id: 'marketing-ads',
      category: "Marketing & Ads",
      items: ["Social Media Marketing", "Paid Ads (Meta/Google)", "Email Campaigns", "Media Buying", "Creative Strategy"]
    },
    {
      id: 'branding-design',
      category: "Branding & Design",
      items: ["Logo Design", "Brand Identity Systems", "Packaging", "Print Collaterals", "AI Concepts"]
    },
    {
      id: 'web-app-dev',
      category: "Web & App Dev",
      items: ["Frontend/Backend", "E-Commerce Sites", "Landing Pages", "API Integration", "Full Deployment"]
    },
    {
      id: 'business-automation',
      category: "Business Automation",
      items: ["CRM Automation", "WhatsApp/Email Bots", "Lead Nurture Sequences", "Chatbot Automation", "Sales Pipeline"]
    },
    {
      id: 'content-creation',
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
                <div 
                  onClick={() => navigate(`/work/${service.id}`)}
                  className="mt-8 flex items-center text-[#71CAC2] font-bold text-xs tracking-widest opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 cursor-pointer"
                >
                  LEARN MORE <ChevronRight size={16} className="ml-2" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="bg-gradient-to-br from-[#202020] to-[#101010] border border-[#71CAC2]/30 rounded-xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 bg-[#71CAC2] text-[#202020] text-xs font-bold px-6 py-3 rounded-bl-xl uppercase tracking-widest z-10">Premium Growth</div>
            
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
                onClick={() => navigate('premium-services')}
                className="bg-[#71CAC2] text-[#202020] px-10 py-5 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-white transition-all hover:scale-105 transform duration-300 shadow-[0_0_30px_rgba(113,202,194,0.3)]"
              >
                Explore Premium Systems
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
    { name: "WSP Cranes & Components", url: "https://www.wspcranes.com/index.html" },
    { name: "Malgudi Cranes", url: "https://malgudicranes.com/" },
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
        
        <div className="mb-24">
          <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Technology Partners</h3>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {techPartners.map(renderClientCard)}
          </div>
        </div>

        <div className="mb-24">
          <Reveal>
            <h3 className="text-[#71CAC2] font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">Industrial Partners</h3>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industrialPartners.map(renderClientCard)}
          </div>
        </div>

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
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState([
    {
      type: "bot",
      text: "Hello. I am ROIDA AI, your intelligent branding and growth assistant. How can I help you scale today?",
    },
  ]);

  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chat, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { type: "user", text: input };
    const newChatHistory = [...chat, userMsg];

    setChat(newChatHistory);
    setInput("");
    setIsLoading(true);

    try {
      // 1. Format history exactly how Gemini expects it
      const formattedHistory = newChatHistory
        .filter((msg, index) => !(index === 0 && msg.type === "bot")) // Remove the initial fake greeting
        .map((m) => ({
          role: m.type === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        }));

      // 2. Call the Gemini 2.5 Flash model API
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            // System instructions are passed separately in Gemini
            systemInstruction: {
              parts: [{
                text: `You are ROIDA AI, a premium branding and growth assistant.

RULES FOR EVERY RESPONSE:
- Start with a short bold title
- Use clear section headings
- Use bullet points instead of long paragraphs
- Keep spacing between sections
- Be concise and visually readable
- Avoid long wall-of-text responses
- Separate sections using blank lines
- Use short section labels written in plain text (not ### or ##)
- Use bullet points with hyphens
- Keep responses concise and scannable
- DO NOT use markdown headings like #, ##, ###
- DO NOT include citations, references, or sources
- Avoid long paragraphs`
              }]
            },
            contents: formattedHistory,
          }),
        }
      );

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error ${response.status}: ${errText}`);
      }

      const data = await response.json();

      // 3. Extract the response from Gemini's specific JSON structure
      if (data?.candidates && data.candidates.length > 0) {
        const botResponseText = data.candidates[0].content.parts[0].text;
        setChat((prev) => [
          ...prev,
          { type: "bot", text: botResponseText },
        ]);
      } else {
        throw new Error("Invalid API response format");
      }
    } catch (error) {
      console.error("AI Error:", error);
      setChat((prev) => [
        ...prev,
        {
          type: "bot",
          text: "We hit a usage limit or network issue. Please contact the ROIDA team.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="pt-4 pb-4 px-4 sm:px-6 h-[calc(100vh-6rem)] flex flex-col animate-in fade-in duration-700">
      
      {/* INJECTED WARNING COMPONENT */}
      <InAppBrowserWarning />

      <div className="max-w-6xl mx-auto w-full flex-grow flex flex-col h-full">
        <div className="text-center mb-6 shrink-0">
          <h1 className="font-montserrat font-bold text-3xl md:text-5xl mb-2">
            ROIDA AI
          </h1>
          <p className="text-gray-400 text-sm tracking-wide">
            Powered by Roida
          </p>
        </div>

        <div
          ref={chatContainerRef}
          className="flex-1 bg-[#252525] rounded-t-xl border border-white/10 p-4 sm:p-6 overflow-y-auto flex flex-col gap-6 shadow-2xl min-h-0"
        >
          {chat.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] p-4 sm:p-5 rounded-2xl text-sm shadow-md ${
                  msg.type === "user"
                    ? "bg-[#71CAC2] text-[#202020] rounded-tr-none"
                    : "bg-[#333] text-white border border-white/10 rounded-tl-none"
                }`}
              >
                <div className="prose prose-invert max-w-none">
                  <Markdown>{msg.text}</Markdown>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#333] text-white border border-white/10 p-4 rounded-2xl flex items-center gap-2">
                <Loader className="animate-spin w-4 h-4 text-[#71CAC2]" />
                <span className="text-xs text-gray-400">Thinking…</span>
              </div>
            </div>
          )}
        </div>

        <div className="bg-[#1a1a1a] p-4 border border-t-0 border-white/10 rounded-b-xl flex gap-3 shrink-0">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about branding, funnels, or automation…"
            className="flex-grow bg-[#2a2a2a] text-white px-4 py-3 rounded outline-none focus:ring-2 focus:ring-[#71CAC2]"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-[#71CAC2] text-[#202020] p-4 rounded hover:bg-white transition disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>

        <div className="mt-4 flex overflow-x-auto gap-3 justify-center shrink-0">
          {["Brand Strategy", "Ad Copy Gen", "Funnel Diagnosis", "Market Trends"].map(
            (tag) => (
              <span
                key={tag}
                onClick={() => setInput(tag)}
                className="text-xs text-gray-500 bg-[#1a1a1a] px-4 py-2 rounded-full border border-white/5 hover:border-[#71CAC2] hover:text-[#71CAC2] cursor-pointer whitespace-nowrap"
              >
                {tag}
              </span>
            )
          )}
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
  const [status, setStatus] = useState(null);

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

// --- MAIN APP ---
export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll to top and close mobile menu when the URL changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Unified navigation helper
  const handleNavigate = (path) => {
    if (path === 'home') {
      navigate('/');
    } else if (path.startsWith('/')) {
      navigate(path); // Let the router handle absolute paths like '/work/media-production' directly
    } else {
      navigate(`/${path}`);
    }
  };

  // Helper to figure out the active link for the Navbar based on the URL
  const isActive = (path) => {
    if (path === 'home' && location.pathname === '/') return true;
    if (location.pathname.startsWith(`/${path}`)) return true; // Keeps the link active if inside a subpage
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#202020] text-white">
      <GlobalStyles />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full glass-panel transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => handleNavigate('home')}
          >
            <img 
              src={logoImg} 
              alt="Roida Media Logo" 
              className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {['Home', 'About', 'Story', 'Work', 'Clients', 'ROIDA AI'].map((item) => {
              const path = item.toLowerCase().replace(' ', '-');
              return (
                <button
                  key={item}
                  onClick={() => handleNavigate(path)}
                  className={`text-xs font-bold uppercase tracking-widest hover:text-[#71CAC2] transition-colors relative group ${isActive(path) ? 'text-[#71CAC2]' : 'text-gray-300'}`}
                >
                  {item}
                  <span className={`absolute -bottom-2 left-0 h-0.5 bg-[#71CAC2] transition-all duration-300 ${isActive(path) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </button>
              );
            })}
            <button 
              onClick={() => handleNavigate('contact')}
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
                onClick={() => handleNavigate(item.toLowerCase().replace(' ', '-'))}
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
        {/* React Router Routes */}
        <Routes>
          <Route path="/" element={<HomePage navigate={handleNavigate} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/work" element={<WorkPage navigate={handleNavigate} />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/roida-ai" element={<AiChatPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/work/:serviceId" element={<ServiceDetailsPage onBack={() => handleNavigate('work')} navigate={handleNavigate} />} />
          <Route path="/premium-services" element={<PremiumServicesPage navigate={handleNavigate} onBack={() => handleNavigate('work')} />} />
          <Route path="/premium-services/:systemId" element={<PremiumSystemDetailPage onBack={() => handleNavigate('premium-services')} navigate={handleNavigate} />} />
        </Routes>
      </main>

      {/* Footer (Visible on all pages except AI Chat) */}
      {location.pathname !== '/roida-ai' && (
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
                    <a 
                      href="https://linkedin.com/company/roida-media"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <Linkedin size={18}/>
                    </a>
                    <a 
                      href="https://www.instagram.com/roidamedia/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <Instagram size={18}/>
                    </a>
                    <a 
                      href="https://wa.me/918080261608?text=Hi,%20can%20you%20provide%20more%20details?"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#2a2a2a] rounded hover:bg-[#71CAC2] hover:text-[#202020] transition-all"
                    >
                      <MessageCircle size={18}/>
                    </a>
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
                    <li onClick={() => handleNavigate('about')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Our Leadership</li>
                    <li onClick={() => handleNavigate('story')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Our Story</li>
                    <li onClick={() => handleNavigate('clients')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Partners</li>
                  </ul>
                </div>

                {/* Services */}
                <div>
                  <h4 className="font-montserrat font-bold text-white mb-6">Services</h4>
                  <ul className="space-y-3 text-gray-400 text-sm">
                    <li onClick={() => handleNavigate('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Advanced Growth Systems</li>
                    <li onClick={() => handleNavigate('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">AI Automation</li>
                    <li onClick={() => handleNavigate('work')} className="cursor-pointer hover:text-[#71CAC2] transition-colors">Media Production</li>
                  </ul>
                </div>
              </div>

              {/* Bottom Credits */}
              <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-montserrat">
                <p>&copy; 2026 Roida Media. All Rights Reserved.</p>
                <p className="mt-2 md:mt-0">Designed & Engineered in Pune, India.</p>
              </div>

            </div>
          </Reveal>
        </footer>
      )}
    </div>
  );
}