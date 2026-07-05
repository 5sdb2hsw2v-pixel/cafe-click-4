"use client";

import { useState, useEffect, useRef } from "react";
import { 
  ArrowRight, 
  Coffee, 
  Volume2, 
  VolumeX, 
  Compass, 
  Layers, 
  Send, 
  MapPin, 
  Mail, 
  Instagram, 
  Twitter, 
  Sparkles,
  Flame,
  FlameKindling,
  Smartphone,
  Video,
  Palette,
  Globe,
  TrendingUp,
  Bot,
  BarChart3,
  Megaphone,
  Users,
  ChevronDown,
  Award,
  Check
} from "lucide-react";
import ThreeCoffeeCup from "@/components/ThreeCoffeeCup";

// Procedural Ambient Cafe Sound Generator using Web Audio API
class CafeAmbientSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private nodes: AudioNode[] = [];

  constructor() {}

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      this.ctx = new AudioContextClass();
      this.isPlaying = true;
      this.nodes = [];

      // 1. Procedural Pink Noise (mimicking steam/background white noise of a busy luxury cafe)
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
      }

      const noiseNode = this.ctx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(280, this.ctx.currentTime);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.035, this.ctx.currentTime);

      noiseNode.connect(lowpass);
      lowpass.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noiseNode.start(0);

      this.nodes.push(noiseNode, lowpass, noiseGain);

      // 2. Soft Procedural Jazz Rhodes-like Chords pulsing randomly (Luxury atmospheric lounge chords)
      const playRhodesChord = () => {
        if (!this.isPlaying || !this.ctx) return;

        const now = this.ctx.currentTime;
        const notes = [
          [130.81, 164.81, 196.00, 246.94], // Cmaj7
          [146.83, 174.61, 220.00, 261.63], // Dm7
          [164.81, 196.00, 246.94, 293.66], // Em7
          [174.61, 220.00, 261.63, 329.63]  // Fmaj7
        ];

        const chord = notes[Math.floor(Math.random() * notes.length)];
        const chordGain = this.ctx.createGain();
        chordGain.gain.setValueAtTime(0, now);
        chordGain.gain.linearRampToValueAtTime(0.015, now + 2);
        chordGain.gain.exponentialRampToValueAtTime(0.0001, now + 8);

        chord.forEach((freq) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);

          const noteFilter = this.ctx.createBiquadFilter();
          noteFilter.type = "lowpass";
          noteFilter.frequency.setValueAtTime(360, now);

          osc.connect(noteFilter);
          noteFilter.connect(chordGain);
          
          osc.start(now);
          osc.stop(now + 8);
          this.nodes.push(osc, noteFilter);
        });

        chordGain.connect(this.ctx.destination);
        this.nodes.push(chordGain);

        setTimeout(() => {
          if (this.isPlaying) playRhodesChord();
        }, 8500 + Math.random() * 3500);
      };

      playRhodesChord();

    } catch (err) {
      console.error("Failed to initialize synth audio context:", err);
    }
  }

  public stop() {
    this.isPlaying = false;
    this.nodes.forEach((node) => {
      try {
        (node as any).stop?.();
      } catch (e) {}
      try {
        node.disconnect();
      } catch (e) {}
    });
    if (this.ctx && this.ctx.state !== "closed") {
      this.ctx.close();
    }
    this.ctx = null;
    this.nodes = [];
  }
}

// Loading steps list for the AI Campaign extraction
const loadingSteps = [
  "Roasting premium organic single-origin beans...",
  "Calibrating pressure and temperature curves...",
  "Generating golden branding assets and design vectors...",
  "Extracting AI spatial concept and acoustic signatures...",
  "Pouring highly curated luxury campaign blueprint in porcelain..."
];

// Service list data requested by user
const servicesData = [
  {
    icon: Smartphone,
    title: "Social Media Marketing",
    prefix: "📱",
    subtitle: "Command absolute attention across every feed and platform with premium organic resonance.",
    items: [
      "Social Media Management",
      "Instagram Growth Strategy",
      "Facebook Management",
      "Content Calendar Planning",
      "Community Management",
      "Social Media Analytics & Reporting"
    ]
  },
  {
    icon: Video,
    title: "Content Production",
    prefix: "🎥",
    subtitle: "Breathtaking cinematic narratives that showcase your craft with mouth-watering fidelity.",
    items: [
      "Professional Café Photography",
      "Cinematic Videography",
      "Instagram Reels Production",
      "Short-form Video Editing",
      "Product Photography (Coffee, Food, Desserts)",
      "Behind-the-Scenes Content",
      "UGC (User-Generated Content) Style Videos"
    ]
  },
  {
    icon: Palette,
    title: "Branding & Design",
    prefix: "🎨",
    subtitle: "Bespoke design assets that translate physical taste and aroma into graphic luxury.",
    items: [
      "Brand Identity Design",
      "Logo Design",
      "Brand Guidelines",
      "Menu Design",
      "Packaging Design",
      "Merchandise Design",
      "Social Media Templates"
    ]
  },
  {
    icon: Globe,
    title: "Website & Digital Presence",
    prefix: "💻",
    subtitle: "Immersive 3D digital storefronts with flawless, high-speed UX and online operations.",
    items: [
      "Custom Website Design",
      "Website Development",
      "Landing Pages",
      "Online Menu Integration",
      "Table Reservation Integration",
      "Contact Forms",
      "Website Maintenance"
    ]
  },
  {
    icon: MapPin,
    title: "Local Marketing",
    prefix: "📍",
    subtitle: "Dominate search queries and maps in your immediate regional footprint.",
    items: [
      "Google Business Profile Setup & Optimization",
      "Local SEO",
      "Google Maps Ranking",
      "Online Reputation Management",
      "Review Generation Strategy"
    ]
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    prefix: "📈",
    subtitle: "High-yield paid acquisition campaigns designed to fill tables instantly.",
    items: [
      "Meta Ads (Instagram & Facebook)",
      "Google Ads",
      "Lead Generation Campaigns",
      "Store Promotion Campaigns",
      "Grand Opening Campaigns",
      "Seasonal Campaigns"
    ]
  },
  {
    icon: Bot,
    title: "AI & Automation",
    prefix: "🤖",
    subtitle: "Seamless automated infrastructure to streamline customer reservations and messages.",
    items: [
      "WhatsApp Business Automation",
      "AI Chatbots",
      "Automated Lead Follow-ups",
      "Customer Inquiry Automation",
      "Booking & Reservation Automation",
      "Email Marketing Automation"
    ]
  },
  {
    icon: BarChart3,
    title: "Marketing Strategy",
    prefix: "📊",
    subtitle: "Bespoke competitive intelligence to position your café brand as a premier market leader.",
    items: [
      "Marketing Audits",
      "Competitor Analysis",
      "Brand Positioning",
      "Campaign Planning",
      "Customer Journey Mapping",
      "Growth Strategy Consulting"
    ]
  },
  {
    icon: Megaphone,
    title: "Campaigns & Launches",
    prefix: "🎉",
    subtitle: "High-impact launch concepts designed to create persistent queues outside your door.",
    items: [
      "New Café Launch Campaigns",
      "New Menu Launch Campaigns",
      "Festival & Holiday Promotions",
      "Event Marketing",
      "Influencer Campaign Management"
    ]
  },
  {
    icon: Users,
    title: "Customer Retention",
    prefix: "📧",
    subtitle: "Nurture premium loyalty loops that transform casual visitors into daily regulars.",
    items: [
      "Email Marketing",
      "Loyalty Campaigns",
      "SMS & WhatsApp Campaigns",
      "Customer Reactivation Campaigns",
      "Referral Program Strategy"
    ]
  }
];

export default function Home() {
  // Custom Cursor states
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorRingPos, setCursorRingPos] = useState({ x: 0, y: 0 });
  const [hoveredEl, setHoveredEl] = useState(false);

  // Audio state
  const [isMuted, setIsMuted] = useState(true);
  const synthRef = useRef<CafeAmbientSynthesizer | null>(null);

  // Dynamic Scroll Progress
  const [scrollProgress, setScrollProgress] = useState(0);

  // Selected Service category state for interactive showcase
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);

  // Form Inputs for Custom AI Campaign generation
  const [cafeName, setCafeName] = useState("");
  const [cafeType, setCafeType] = useState("specialty-bar");
  const [preferredVibe, setPreferredVibe] = useState("brutalist");
  const [additionalSpecs, setAdditionalSpecs] = useState("");

  // Campaign result and states
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [campaignResult, setCampaignResult] = useState<any | null>(null);

  // Simple clean contact form states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Initialize atmospheric synth
  useEffect(() => {
    synthRef.current = new CafeAmbientSynthesizer();
    return () => {
      synthRef.current?.stop();
    };
  }, []);

  const handleAudioToggle = () => {
    if (!synthRef.current) return;
    const playing = synthRef.current.toggle();
    setIsMuted(!playing);
  };

  // Track global scroll
  useEffect(() => {
    const trackScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress(window.scrollY / scrollHeight);
      }
    };
    window.addEventListener("scroll", trackScroll, { passive: true });
    return () => window.removeEventListener("scroll", trackScroll);
  }, []);

  // Track cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth custom cursor ring
  useEffect(() => {
    let animationId: number;
    const updateRing = () => {
      setCursorRingPos((prev) => {
        const dx = cursorPos.x - prev.x;
        const dy = cursorPos.y - prev.y;
        return {
          x: prev.x + dx * 0.18,
          y: prev.y + dy * 0.18,
        };
      });
      animationId = requestAnimationFrame(updateRing);
    };
    updateRing();
    return () => cancelAnimationFrame(animationId);
  }, [cursorPos]);

  // Handle Custom AI Campaign generation
  const handleBrewCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cafeName) return;

    setIsGenerating(true);
    setGenerationStep(0);
    setCampaignResult(null);

    const stepInterval = setInterval(() => {
      setGenerationStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          return prev;
        }
      });
    }, 1800);

    try {
      const response = await fetch("/api/campaign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cafeName,
          cafeType,
          preferredVibe,
          additionalSpecs,
        }),
      });

      if (!response.ok) {
        throw new Error("Extraction failed on server side");
      }

      const data = await response.json();
      setCampaignResult(data);
    } catch (error) {
      console.error("Failed to extract campaign:", error);
      // Premium Fallback with custom Luxury Gold thematic styling matching Option 1
      setCampaignResult({
        campaignTitle: `${cafeName.toUpperCase()} DEEP EXTRACTION`,
        tagline: "Sip gold, inhale atmospheric luxury.",
        concept: `A premium brand blueprint built for a high-end ${cafeType} executing a clean ${preferredVibe} aesthetic. We suggest contrasting rough, hand-formed obsidian stoneware with polished golden accents, paired with custom sensory aroma menus and high-pour theatrical tableside service.`,
        colors: ["#d4af37", "#120e0d", "#ebdcc5"],
        packaging: "Matte unbleached organic charcoal canisters with custom gold foil typographic numbering and a hot wax-stamped seal.",
        tacticalInterventions: [
          "Install low-profile golden floor spotlights synced to a custom slow-motion jazz playlist.",
          "Design a geographic postal code metal stamp that brands every takeaway cup to its roasting source.",
          "Introduce tactile gold-leaf aroma menus detailing micro-lot tasting notes with minimalist illustrations."
        ],
        sensoryBlueprint: "A dense, high-end sensory atmosphere where brushed gold elements, dark warm porcelain, and heavy brass sound hardware make your cafe drip in pure charisma."
      });
    } finally {
      clearInterval(stepInterval);
      setIsGenerating(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setContactName("");
      setContactEmail("");
      setContactMsg("");
      setFormSubmitted(false);
    }, 3500);
  };

  return (
    <main className="relative min-h-screen bg-[#050302] text-[#fcfbfa] font-sans overflow-x-hidden selection:bg-[#e0aa3e] selection:text-black" id="home-root">
      
      {/* 1. Custom Interactive Gold Cursor */}
      <div 
        className="hidden md:block fixed pointer-events-none z-50 transition-transform duration-100 ease-out"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          transform: `translate(-50%, -50%) scale(${hoveredEl ? 1.4 : 1})`,
        }}
      >
        <div className="w-2.5 h-2.5 bg-[#e0aa3e] rounded-full shadow-[0_0_10px_rgba(224,170,62,0.6)]" />
      </div>
      <div 
        className="hidden md:block fixed pointer-events-none z-50 transition-all duration-300 ease-out"
        style={{
          left: `${cursorRingPos.x}px`,
          top: `${cursorRingPos.y}px`,
          transform: `translate(-50%, -50%) scale(${hoveredEl ? 1.7 : 1})`,
          width: hoveredEl ? "55px" : "36px",
          height: hoveredEl ? "55px" : "36px",
          border: `1.5px solid ${hoveredEl ? "#e0aa3e" : "rgba(224, 170, 62, 0.25)"}`,
          borderRadius: "50%",
        }}
      />

      {/* 2. Soft Gold Background Glow Elements */}
      <div className="absolute top-0 left-0 w-full h-screen overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#e0aa3e] opacity-[0.08] filter blur-[150px] transition-transform duration-700"
          style={{ transform: `translate(${-scrollProgress * 120}px, ${scrollProgress * 180}px)` }}
        />
        <div 
          className="absolute top-[40%] -left-60 w-[550px] h-[550px] rounded-full bg-[#ebdcc5] opacity-[0.04] filter blur-[160px] transition-transform duration-1000"
          style={{ transform: `translate(${scrollProgress * 80}px, ${-scrollProgress * 80}px)` }}
        />
      </div>

      {/* 3. Sticky Interactive 3D Canvas */}
      <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-10 select-none overflow-hidden">
        <ThreeCoffeeCup />
      </div>

      {/* 4. Elegant Sticky Header */}
      <nav className="fixed top-0 left-0 w-full px-6 py-6 md:px-16 md:py-8 z-40 flex justify-between items-center mix-blend-difference font-mono uppercase tracking-widest text-xs" id="main-nav">
        <a 
          href="#" 
          className="flex items-center gap-2.5 font-sans font-black text-xl md:text-2xl tracking-tighter hover:scale-102 transition-transform"
          onMouseEnter={() => setHoveredEl(true)}
          onMouseLeave={() => setHoveredEl(false)}
        >
          <span className="bg-[#e0aa3e] text-black w-8 h-8 rounded-full flex items-center justify-center font-black text-base leading-none">C</span>
          <span className="text-white font-mono tracking-tight text-lg">Cafe Click</span>
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <button 
            onClick={handleAudioToggle}
            className="flex items-center gap-2 hover:text-white text-zinc-400 transition-colors py-1.5 px-3.5 border border-zinc-800/70 rounded-full bg-[#080605]/65 backdrop-blur-md"
            onMouseEnter={() => setHoveredEl(true)}
            onMouseLeave={() => setHoveredEl(false)}
            id="sound-toggle-btn"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#e0aa3e]" />
                <span className="hidden sm:inline">Sound Off</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#e0aa3e] animate-pulse" />
                <span className="text-[#e0aa3e] font-bold hidden sm:inline">Ambient On</span>
              </>
            )}
          </button>
          
          <a 
            href="#contact" 
            className="hidden sm:inline-block text-zinc-300 hover:text-white underline underline-offset-4"
            onMouseEnter={() => setHoveredEl(true)}
            onMouseLeave={() => setHoveredEl(false)}
          >
            Connect
          </a>
        </div>
      </nav>

      {/* 5. Minimalist Left Vertical Navigation Tracker */}
      <div className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-5 text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
        <a href="#hero" className="hover:text-[#e0aa3e] transition-colors flex items-center gap-3">
          <span>01</span> <span className="text-[8px] tracking-tight opacity-0 hover:opacity-100 transition-opacity">LAUNCH</span>
        </a>
        <a href="#philosophy" className="hover:text-[#e0aa3e] transition-colors flex items-center gap-3">
          <span>02</span> <span className="text-[8px] tracking-tight opacity-0 hover:opacity-100 transition-opacity">ETHOS</span>
        </a>
        <a href="#services" className="hover:text-[#e0aa3e] transition-colors flex items-center gap-3">
          <span>03</span> <span className="text-[8px] tracking-tight opacity-0 hover:opacity-100 transition-opacity">SERVICES</span>
        </a>
        <a href="#brewer" className="hover:text-[#e0aa3e] transition-colors flex items-center gap-3">
          <span>04</span> <span className="text-[8px] tracking-tight opacity-0 hover:opacity-100 transition-opacity">BREWER</span>
        </a>
        <a href="#contact" className="hover:text-[#e0aa3e] transition-colors flex items-center gap-3">
          <span>05</span> <span className="text-[8px] tracking-tight opacity-0 hover:opacity-100 transition-opacity">TALK</span>
        </a>
      </div>

      {/* SECTION 01: HERO */}
      <section 
        id="hero" 
        className="relative min-h-screen flex flex-col justify-center px-6 md:px-24 py-20 z-20"
      >
        <div className="max-w-4xl pt-16">
          <div className="inline-flex items-center gap-2 bg-[#e0aa3e]/10 border border-[#e0aa3e]/20 px-3 py-1 rounded-full text-[10px] font-mono text-[#e0aa3e] uppercase tracking-widest mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#e0aa3e]" />
            <span>SENSORY BRAND EXTRACTION LAB</span>
          </div>

          <h1 className="text-6xl sm:text-8xl md:text-[9.5rem] font-black tracking-tighter uppercase leading-[0.82] text-white">
            CAFE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e0aa3e] via-[#ebdcc5] to-[#c59b3f]">CLICK.</span>
          </h1>

          <p className="mt-8 text-xl sm:text-2xl md:text-3xl text-zinc-300 font-light leading-relaxed max-w-2xl font-serif italic">
            &ldquo;We translate temperature, aroma, and the physical clink of gold-rimmed ceramic into addictive digital charisma.&rdquo;
          </p>

          <p className="mt-6 text-sm sm:text-base text-zinc-400 font-mono max-w-xl leading-relaxed">
            We build immersive 3D web-scenes, bespoke acoustic soundscapes, and high-frequency marketing strategy loops for visionary coffee establishments.
          </p>

          <div className="mt-10 flex flex-wrap gap-5 items-center">
            <a 
              href="#services" 
              className="group inline-flex items-center gap-3 bg-[#e0aa3e] text-black font-semibold uppercase px-8 py-4 rounded-full text-xs tracking-widest hover:bg-white transition-all duration-300 shadow-[0_4px_20px_rgba(224,170,62,0.3)]"
              onMouseEnter={() => setHoveredEl(true)}
              onMouseLeave={() => setHoveredEl(false)}
            >
              <span>Our Services</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </a>
            
            <a 
              href="#brewer" 
              className="text-xs uppercase tracking-widest font-mono text-zinc-300 hover:text-white border border-zinc-800 hover:border-[#e0aa3e] px-8 py-4 rounded-full bg-[#080605]/50 backdrop-blur-md transition-all hover:scale-102"
              onMouseEnter={() => setHoveredEl(true)}
              onMouseLeave={() => setHoveredEl(false)}
            >
              Brew A Concept
            </a>
          </div>
        </div>

        {/* Scroll helper */}
        <div className="absolute bottom-12 left-6 md:left-24 flex items-center gap-3 text-[9px] font-mono uppercase tracking-widest text-zinc-500">
          <div className="w-12 h-[1px] bg-zinc-800" />
          <span>Scroll down to spin the luxury cup</span>
        </div>
      </section>

      {/* SECTION 02: THE ETHOS / METHODOLOGY */}
      <section 
        id="philosophy" 
        className="relative min-h-screen px-6 md:px-24 py-32 z-20 flex flex-col justify-center bg-transparent"
      >
        <div className="max-w-5xl mx-auto text-left space-y-8">
          <span className="text-xs font-mono uppercase text-[#e0aa3e] tracking-widest block">02 / THE CONVICTION</span>
          
          <h2 className="text-3xl sm:text-5xl md:text-[4.5rem] font-black uppercase tracking-tighter text-white leading-[0.9] max-w-3xl">
            WE MAKE CAFES <br />
            DRIP IN <span className="font-serif italic text-zinc-400 font-normal">CHARISMA.</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base font-mono max-w-lg leading-relaxed pt-2">
            The modern coffee house isn&apos;t just serving caffeine. It is serving a sanctuary of taste. We believe digital touchpoints should evoke the exact sensory friction of entering a gorgeous physical space.
          </p>

          {/* Three column glass indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
            
            <div className="p-8 bg-[#0a0706]/75 border border-zinc-900 rounded-2xl backdrop-blur-md space-y-4 shadow-xl">
              <div className="w-10 h-10 rounded-full bg-amber-950/40 border border-[#e0aa3e]/30 flex items-center justify-center text-[#e0aa3e]">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white">SENSORY ARCHITECTURE</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                We custom-build 3D interactive web experiences. Fluid layout systems that react and shift visually as the customer scrolls, simulating premium lighting and textured porcelain surfaces.
              </p>
            </div>

            <div className="p-8 bg-[#0a0706]/75 border border-zinc-900 rounded-2xl backdrop-blur-md space-y-4 shadow-xl">
              <div className="w-10 h-10 rounded-full bg-amber-950/40 border border-[#e0aa3e]/30 flex items-center justify-center text-[#e0aa3e]">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white">GEOGRAPHICAL CAMPAIGNS</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Creating strong regional hype via custom strategic positioning, bespoke imagery design, packaging curation, and storytelling that commands premium line-ups outside your doors.
              </p>
            </div>

            <div className="p-8 bg-[#0a0706]/75 border border-zinc-900 rounded-2xl backdrop-blur-md space-y-4 shadow-xl">
              <div className="w-10 h-10 rounded-full bg-amber-950/40 border border-[#e0aa3e]/30 flex items-center justify-center text-[#e0aa3e]">
                <Volume2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white">AUDITORY CURATION</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                We design tactile sonic branding. Integrating cozy background hums, rhythmic mechanical extractions, and lush procedural jazz playlists to frame your customer&apos;s digital experience.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 03: BESPOKE AGENCY SERVICES (Requested by User) */}
      <section 
        id="services" 
        className="relative min-h-screen px-6 md:px-24 py-32 z-20 flex flex-col justify-center bg-[#070504]/50"
      >
        <div className="max-w-6xl mx-auto w-full">
          
          {/* Section Header */}
          <div className="mb-16">
            <span className="text-xs font-mono uppercase text-[#e0aa3e] tracking-widest block mb-2">03 / REALM OF CAPABILITIES</span>
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
              OUR BESPOKE <br />
              <span className="font-serif italic text-zinc-400 font-normal">SERVICES.</span>
            </h2>
          </div>

          {/* Interactive Dual-Panel Services Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Panel: Category Menu */}
            <div className="lg:col-span-5 flex flex-col gap-2.5 max-h-[640px] overflow-y-auto pr-2 custom-scrollbar">
              {servicesData.map((service, idx) => {
                const IconComponent = service.icon;
                const isSelected = selectedServiceIdx === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedServiceIdx(idx);
                      setHoveredEl(true);
                    }}
                    onMouseEnter={() => setHoveredEl(true)}
                    onMouseLeave={() => setHoveredEl(false)}
                    className={`w-full text-left p-5 rounded-2xl transition-all flex items-center justify-between border ${
                      isSelected 
                        ? "bg-[#0c0807] border-[#e0aa3e] shadow-[0_4px_25px_rgba(224,170,62,0.1)] translate-x-1" 
                        : "bg-[#0a0706]/40 border-zinc-900/60 hover:border-zinc-800 hover:bg-[#0a0706]/85"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        isSelected ? "bg-[#e0aa3e] text-black font-bold" : "bg-zinc-900/60 text-zinc-400"
                      }`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-zinc-500 block mb-0.5">CATEGORY 0{idx + 1}</span>
                        <h4 className={`text-base font-bold uppercase tracking-tight transition-colors ${
                          isSelected ? "text-[#e0aa3e]" : "text-zinc-200"
                        }`}>
                          {service.title}
                        </h4>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#e0aa3e]">{service.prefix}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Panel: Expanded Dynamic Capabilities Details */}
            <div className="lg:col-span-7 bg-[#0c0807]/90 border border-zinc-900/80 p-8 md:p-12 rounded-3xl backdrop-blur-md min-h-[480px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
              <div className="space-y-6 z-10">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-5">
                  <span className="text-[11px] font-mono text-[#e0aa3e] uppercase tracking-widest bg-[#e0aa3e]/10 px-3 py-1 rounded-full">
                    {servicesData[selectedServiceIdx].prefix} CAPABILITY DEEP-DIVE
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-none">
                    {servicesData[selectedServiceIdx].title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed">
                    {servicesData[selectedServiceIdx].subtitle}
                  </p>
                </div>

                {/* Sub-Items List */}
                <div className="space-y-3 pt-4">
                  <span className="text-[9px] font-mono uppercase text-[#e0aa3e] tracking-widest block font-bold mb-2">Core Tactical Operations</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {servicesData[selectedServiceIdx].items.map((item, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-3 bg-zinc-950/50 border border-zinc-900 p-3.5 rounded-xl text-xs hover:border-zinc-800 transition-colors"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#e0aa3e]/10 flex items-center justify-center text-[#e0aa3e] shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-zinc-200 font-medium font-sans">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative background branding detail */}
              <div className="absolute right-0 bottom-0 opacity-[0.02] text-[8rem] font-black pointer-events-none uppercase font-mono select-none tracking-tighter leading-none pr-8">
                {servicesData[selectedServiceIdx].title.split(" ")[0]}
              </div>

              {/* Ambient micro gold dot pattern in card */}
              <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(224,170,62,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(224,170,62,0.012)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 04: AI CLICK BREWER */}
      <section 
        id="brewer" 
        className="relative min-h-screen px-6 md:px-24 py-32 z-20 flex flex-col justify-center bg-transparent"
      >
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Form Side */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono uppercase text-[#e0aa3e] tracking-widest block mb-1">04 / THE CLICK BREWER</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
              BREW A <br />
              CAMPAIGN.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed font-light max-w-sm">
              Input your café specifications to instantly extract a customized, highly curated sensory branding proposal built by our advanced algorithms.
            </p>

            <form onSubmit={handleBrewCampaign} className="space-y-4 pt-4">
              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">Cafe Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Brew & Vinyl" 
                  value={cafeName}
                  onChange={(e) => setCafeName(e.target.value)}
                  className="w-full bg-[#0a0706]/80 border border-zinc-800 focus:border-[#e0aa3e] focus:ring-1 focus:ring-[#e0aa3e]/20 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">Establishment Type</label>
                  <select 
                    value={cafeType} 
                    onChange={(e) => setCafeType(e.target.value)}
                    className="w-full bg-[#0a0706]/80 border border-zinc-800 focus:border-[#e0aa3e] rounded-lg px-3 py-3 text-sm text-white font-mono outline-none"
                  >
                    <option value="specialty-bar">Specialty Espresso Bar</option>
                    <option value="bakery-cafe">Artisanal Bakery & Cafe</option>
                    <option value="roastery">Industrial Roastery</option>
                    <option value="vinyl-lounge">Vinyl Listening Room</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">Preferred Aesthetic</label>
                  <select 
                    value={preferredVibe} 
                    onChange={(e) => setPreferredVibe(e.target.value)}
                    className="w-full bg-[#0a0706]/80 border border-zinc-800 focus:border-[#e0aa3e] rounded-lg px-3 py-3 text-sm text-white font-mono outline-none"
                  >
                    <option value="brutalist">Brutalist Concrete</option>
                    <option value="retro-midcentury">Retro Mid-Century</option>
                    <option value="tokyo-minimalist">Tokyo Minimalist</option>
                    <option value="cozy-maximalist">Warm Maximalist</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-500 block">Special Ingredients / Signature Notes</label>
                <textarea 
                  placeholder="e.g. Cardamom slow-drips, analog record library, hidden mezzanine seating..." 
                  value={additionalSpecs}
                  onChange={(e) => setAdditionalSpecs(e.target.value)}
                  rows={3}
                  className="w-full bg-[#0a0706]/80 border border-zinc-800 focus:border-[#e0aa3e] focus:ring-1 focus:ring-[#e0aa3e]/20 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={isGenerating}
                className="w-full group bg-white text-black font-semibold uppercase text-xs py-4 rounded-xl tracking-widest hover:bg-[#e0aa3e] hover:text-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                onMouseEnter={() => setHoveredEl(true)}
                onMouseLeave={() => setHoveredEl(false)}
              >
                <Coffee className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
                <span>{isGenerating ? "Brewing Campaign..." : "Brew Concept Strategy"}</span>
              </button>
            </form>
          </div>

          {/* Result Output Side */}
          <div className="lg:col-span-7 bg-[#0c0807]/90 border border-zinc-900 rounded-3xl p-8 md:p-12 min-h-[480px] flex flex-col justify-between backdrop-blur-md relative overflow-hidden transition-all duration-300 shadow-2xl">
            
            {isGenerating && (
              <div className="absolute inset-0 bg-[#0c0807]/95 flex flex-col justify-center items-center text-center p-8 z-30 space-y-4">
                <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center relative">
                  <FlameKindling className="w-6 h-6 text-[#e0aa3e] animate-pulse" />
                  <div className="absolute inset-0 border-2 border-t-[#e0aa3e] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
                </div>
                <div className="space-y-2 max-w-xs">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white">EXTRACTION IN PROGRESS</h4>
                  <p className="text-xs text-zinc-500 font-mono italic">
                    &ldquo;{loadingSteps[generationStep]}&rdquo;
                  </p>
                </div>
              </div>
            )}

            {campaignResult ? (
              <div className="space-y-6 animate-fade-in z-20">
                <div className="flex justify-between items-start border-b border-zinc-900 pb-4 flex-wrap gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-[#e0aa3e] uppercase tracking-wider block mb-1">DESIGN PROPOSAL FOR: {cafeName}</span>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-none">{campaignResult.campaignTitle}</h3>
                    <p className="text-sm italic font-serif text-zinc-300 mt-2 font-light">&ldquo;{campaignResult.tagline}&rdquo;</p>
                  </div>
                  <button 
                    onClick={() => setCampaignResult(null)}
                    className="text-[10px] font-mono uppercase text-[#e0aa3e] hover:text-black hover:bg-[#e0aa3e] border border-[#e0aa3e]/30 px-3 py-1 rounded-full transition-all bg-[#e0aa3e]/5"
                  >
                    Clear Strategy
                  </button>
                </div>

                <div className="space-y-4 text-xs font-mono">
                  <div className="space-y-1 bg-zinc-950/40 p-3 rounded-lg border border-zinc-900">
                    <span className="text-[9px] text-[#e0aa3e] uppercase font-bold block">1. Core Artistic Concept</span>
                    <p className="text-zinc-300 leading-relaxed font-light font-sans text-sm">{campaignResult.concept}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 bg-zinc-950/40 p-3 rounded-lg border border-zinc-900">
                      <span className="text-[9px] text-[#e0aa3e] uppercase font-bold block">2. Tactical Packaging</span>
                      <p className="text-zinc-300 leading-relaxed font-light font-sans text-sm">{campaignResult.packaging}</p>
                    </div>

                    <div className="space-y-1 bg-zinc-950/40 p-3 rounded-lg border border-zinc-900">
                      <span className="text-[9px] text-[#e0aa3e] uppercase font-bold block">3. Sensory Blueprint</span>
                      <p className="text-zinc-300 leading-relaxed font-light font-sans text-sm">{campaignResult.sensoryBlueprint}</p>
                    </div>
                  </div>

                  <div className="space-y-1 bg-zinc-950/40 p-4 rounded-lg border border-zinc-900">
                    <span className="text-[9px] text-[#e0aa3e] uppercase font-bold block mb-1.5">4. Recommended Spatial Interventions</span>
                    <ul className="space-y-1.5 list-none p-0 text-zinc-300 font-sans text-sm">
                      {campaignResult.tacticalInterventions?.map((item: string, idx: number) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="text-[#e0aa3e] font-mono text-[10px] pt-0.5 font-bold">0{idx+1}.</span>
                          <span className="font-light">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Simulated Palette swatch */}
                <div className="flex items-center gap-2 pt-2 border-t border-zinc-900">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">Palette:</span>
                  <div className="flex gap-1.5">
                    {campaignResult.colors?.map((color: string, i: number) => (
                      <div 
                        key={i} 
                        className="w-4 h-4 rounded-full border border-zinc-800"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full space-y-8 z-20">
                <div className="space-y-4">
                  <div className="inline-flex p-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-500">
                    <Flame className="w-6 h-6 text-[#e0aa3e]" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">THE CREATIVE EXTRACTION METHOD</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed font-light max-w-md">
                    Our system leverages Google&apos;s advanced **Gemini 3.5 Flash** model with custom strategic frameworks designed specifically for sensory brand activation. Fill out the cafe specs on the left to inject premium marketing adrenaline into your concept immediately.
                  </p>
                  <ul className="text-xs font-mono text-zinc-500 space-y-2 list-none p-0">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e0aa3e]" />
                      <span>Custom palette mapping</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e0aa3e]" />
                      <span>Auditory and lighting curation strategies</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#e0aa3e]" />
                      <span>Regional architectural layout guides</span>
                    </li>
                  </ul>
                </div>

                <div className="text-[10px] font-mono text-zinc-600 uppercase pt-6">
                  Awaiting recipe specifications. Just click &ldquo;Brew&rdquo; to start.
                </div>
              </div>
            )}
            
            {/* Ambient background grid inside card */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(224,170,62,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(224,170,62,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          </div>

        </div>
      </section>

      {/* SECTION 05: CONTACT */}
      <section 
        id="contact" 
        className="relative min-h-screen flex flex-col justify-center px-6 md:px-24 py-32 z-20 bg-gradient-to-b from-transparent to-[#050302]"
      >
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Text details */}
          <div className="lg:col-span-5 space-y-8">
            <span className="text-xs font-mono uppercase text-[#e0aa3e] tracking-widest block">05 / THE COLLABORATION</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-none">
              POUR YOUR <br />
              <span className="italic font-serif text-zinc-400 font-normal">SOUL</span> IN.
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-light">
              Are you a specialty cafe operator, a luxury roaster, or a hospitality builder? Let&apos;s curate a legendary identity that lives in minds, spaces, and digital feeds forever.
            </p>

            <div className="space-y-4 pt-4 border-t border-zinc-900 text-sm font-mono text-zinc-400">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#e0aa3e]" />
                <span>Tokyo • London • New York • Bangalore</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#e0aa3e]" />
                <span className="hover:text-white transition-colors cursor-pointer font-sans">hello@cafeclick.agency</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-zinc-950 border border-zinc-900 rounded-full text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-3 bg-zinc-950 border border-zinc-900 rounded-full text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-3 bg-zinc-950 border border-zinc-900 rounded-full text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors">
                <Coffee className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Minimal Form */}
          <div className="lg:col-span-7 bg-[#0c0807]/90 border border-zinc-900 p-8 md:p-12 rounded-3xl backdrop-blur-md relative overflow-hidden shadow-2xl">
            {formSubmitted ? (
              <div className="min-h-[300px] flex flex-col justify-center items-center text-center space-y-4 animate-fade-in">
                <div className="p-4 bg-amber-950/40 border border-amber-900/50 rounded-full text-[#e0aa3e]">
                  <Coffee className="w-8 h-8 animate-bounce" />
                </div>
                <h3 className="text-xl font-bold uppercase text-white tracking-tight text-[#e0aa3e]">BREW INITIATED!</h3>
                <p className="text-sm text-zinc-400 max-w-xs font-mono">
                  Extraction parameter processed. Our team will contact you in less than 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-4">
                  <div className="w-2 h-2 rounded-full bg-[#e0aa3e] animate-pulse" />
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">Extraction_form.json</span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Your Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full bg-zinc-900/30 border border-zinc-800 focus:border-[#e0aa3e] focus:ring-0 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full bg-zinc-900/30 border border-zinc-800 focus:border-[#e0aa3e] focus:ring-0 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">Your Project Details</label>
                    <textarea 
                      placeholder="Tell us about your space, culture, and goals..." 
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      rows={4}
                      className="w-full bg-zinc-900/30 border border-zinc-800 focus:border-[#e0aa3e] focus:ring-0 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-700 outline-none transition-all font-mono resize-none"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full group bg-white text-black font-semibold uppercase text-xs py-4 rounded-xl tracking-widest hover:bg-[#e0aa3e] hover:text-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg"
                  onMouseEnter={() => setHoveredEl(true)}
                  onMouseLeave={() => setHoveredEl(false)}
                >
                  <span>Send Signal</span>
                  <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-zinc-950 text-center text-xs font-mono text-zinc-600 relative z-20 mix-blend-difference">
        <p>&copy; {new Date().getFullYear()} CAFE CLICK. ALL RIGHTS RESERVED. DRIP WITH INTEGRITY.</p>
      </footer>

    </main>
  );
}
