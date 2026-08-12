import React, { useState } from "react";
import { ImageFanOut } from "./components/ImageFanOut";
import { motion, AnimatePresence } from "motion/react";
import { HeroGlassAmbient } from "./components/HeroGlassAmbient";
import { Ripple } from "./components/Ripple";
import { useEffect, useRef } from "react";

import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { Settings, Grid3X3, Hexagon, ArrowRight, ChevronDown, ChevronLeft, Cpu, Network, Sparkles, Sliders, ToggleLeft, ToggleRight, Check, Shield, KeyRound, Lock, Zap, Workflow, Database, Target, Globe, Terminal, Play, RefreshCw, Activity, Layers, CreditCard, Truck, FileText, Receipt, MapPin, CheckCircle2 } from "lucide-react";

type CoreTab = "neural" | "edge" | "cognitive";

interface GlobalNode {
  id: string;
  name: string;
  region: string;
  basePing: number;
  capacity: string;
  status: "Active" | "Optimized" | "Synchronizing";
  locationCoords: { x: number; y: number };
  lat: number;
  lng: number;
}

const globalNodesList: GlobalNode[] = [
  { id: "us", name: "United States", region: "North America", basePing: 42, capacity: "85%", status: "Active", locationCoords: { x: 45, y: 70 }, lat: 37.0902, lng: -95.7129 },
  { id: "canada", name: "Canada", region: "North America", basePing: 35, capacity: "45%", status: "Active", locationCoords: { x: 42, y: 45 }, lat: 56.1304, lng: -106.3468 },
  { id: "uk", name: "United Kingdom", region: "Europe", basePing: 12, capacity: "65%", status: "Active", locationCoords: { x: 95, y: 50 }, lat: 55.3781, lng: -3.4360 },
  { id: "germany", name: "Germany", region: "Europe", basePing: 15, capacity: "92%", status: "Active", locationCoords: { x: 105, y: 55 }, lat: 51.1657, lng: 10.4515 },
  { id: "india", name: "India", region: "Asia (South)", basePing: 65, capacity: "78%", status: "Optimized", locationCoords: { x: 145, y: 85 }, lat: 20.5937, lng: 78.9629 },
  { id: "china", name: "China", region: "Asia (East)", basePing: 72, capacity: "95%", status: "Active", locationCoords: { x: 165, y: 70 }, lat: 35.8617, lng: 104.1954 },
  { id: "japan", name: "Japan", region: "Asia (East)", basePing: 85, capacity: "32%", status: "Active", locationCoords: { x: 190, y: 65 }, lat: 36.2048, lng: 138.2529 },
  { id: "singapore", name: "Singapore", region: "Asia (Southeast)", basePing: 50, capacity: "99%", status: "Synchronizing", locationCoords: { x: 160, y: 110 }, lat: 1.3521, lng: 103.8198 }
];

const getHeatmapColor = (capacityStr: string) => {
  const cap = parseInt(capacityStr);
  if (cap >= 90) return "#ef4444"; // red-500
  if (cap >= 75) return "#f97316"; // orange-500
  if (cap >= 50) return "#eab308"; // yellow-500
  return "#22c55e"; // green-500
};


const customAppleIcon = new L.DivIcon({
  html: `
    <div style="
      background-color: #ef4444; 
      width: 20px; height: 20px; 
      border-radius: 50%; 
      border: 3px solid white; 
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      display: flex; align-items: center; justify-content: center;
    ">
      <div style="background-color: white; width: 6px; height: 6px; border-radius: 50%;"></div>
    </div>
  `,
  className: 'custom-apple-icon',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const xcodeCommands = {
  SIMULATOR_DEBUG: {
    endpoint: "XCODE /run/simulator",
    description: "Launch iOS/macOS simulators for real-time application testing and debugging.",
    requestBody: (density) => ({
      device: "iPhone 15 Pro",
      os_version: "iOS 17.2",
      debug_mode: true,
      performance_profile: `${density}%`
    }),
    response: (lat, den, sync, tab) => ({
      status: "running",
      device_booted: true,
      simulator_pid: 89432,
      memory_usage: `${den}MB`,
      boot_time_ms: Math.round(lat * 0.8),
      interface_mode: "light",
      debugger_attached: true
    })
  },
  INTERFACE_BUILDER: {
    endpoint: "XCODE /build/interface",
    description: "Compile and render storyboard/SwiftUI interfaces dynamically.",
    requestBody: (density, sync) => ({
      framework: sync ? "SwiftUI" : "UIKit",
      live_preview: true,
      auto_layout: true
    }),
    response: (lat) => ({
      status: "compiled",
      view_hierarchy: "optimized",
      render_time_ms: lat,
      warnings: 0,
      constraints_satisfied: true
    })
  },
  LLDB_DEBUGGER: {
    endpoint: "XCODE /debug/lldb",
    description: "Advanced LLDB debugging to step through execution loops and inspect memory.",
    requestBody: () => ({
      attach_process: true,
      break_points: ["AppMain.swift:42", "View+Extensions.swift:18"],
      watch_variables: true
    }),
    response: (lat) => ({
      status: "attached",
      session_id: "lldb_sess_9x",
      active_threads: 4,
      connection_latency_ms: Math.round(lat * 0.4),
      memory_safe: true
    })
  },
  CORE_DATA_SYNC: {
    endpoint: "XCODE /coredata/sync",
    description: "Seamless state management and local database synchronization.",
    requestBody: () => ({
      schema_version: "v4",
      persistent_store: "sqlite",
      cloudkit_enabled: true
    }),
    response: (lat, den) => ({
      status: "synchronized",
      records_fetched: den * 12,
      store_integrity: "verified",
      sync_latency_ms: lat,
      cloudkit_status: "active"
    })
  }
};

export default function App() {
  

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  
  // Interactive states for the Explore Card
  const [activeTab, setActiveTab] = useState<CoreTab>("neural");
  const [mapViewMode, setMapViewMode] = useState<"standard" | "heatmap">("standard");
  const [latency, setLatency] = useState(12);
  const [density, setDensity] = useState(84);
  const [syncEnabled, setSyncEnabled] = useState(true);

  // Checkout Stepper states
  const [activeStep, setActiveStep] = useState<number>(3);
  const [expressShipping, setExpressShipping] = useState<boolean>(true);
  const [standardShipping, setStandardShipping] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState<string>("visa");
  const [paymentDropdownOpen, setPaymentDropdownOpen] = useState<boolean>(false);

  // New states for Global Node Explorer & Developer Sandbox
  const [selectedNode, setSelectedNode] = useState<string>("zurich");
  const [nodeOptimizing, setNodeOptimizing] = useState<string | null>(null);
  const [selectedCommand, setSelectedCommand] = useState<"SIMULATOR_DEBUG" | "INTERFACE_BUILDER" | "LLDB_DEBUGGER" | "CORE_DATA_SYNC">("SIMULATOR_DEBUG");
  const [consoleLogs, setConsoleLogs] = useState<Array<{ id: number, type: "system" | "success" | "error" | "info", msg: string, timestamp: string }>>([
    { id: 1, type: "system", msg: "Swift Core Engine v4.8 initialized successfully.", timestamp: "10:14:02" },
    { id: 2, type: "info", msg: "Multi-region handshake completed. Active route: Zurich Node-A.", timestamp: "10:14:03" }
  ]);
  const [isConsoleExecuting, setIsConsoleExecuting] = useState(false);
  const [logCounter, setLogCounter] = useState(3);

  // SPACE Login Card interactive states
  const [loginEmail, setLoginEmail] = useState("example@gmail.com");
  const [loginPassword, setLoginPassword] = useState("password123");
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginSuccessMessage, setLoginSuccessMessage] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginSuccessMessage(null);

    const timeNow = new Date().toTimeString().split(' ')[0];
    setConsoleLogs(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        type: "info",
        msg: `[AUTH] Initiating authentication sequence for user: ${loginEmail}`,
        timestamp: timeNow
      },
      {
        id: Date.now() + Math.random(),
        type: "system",
        msg: `[AUTH] Cryptographic handshake completed. Security layer established.`,
        timestamp: timeNow
      }
    ]);
    setLogCounter(prev => prev + 2);

    setTimeout(() => {
      setIsLoggingIn(false);
      const successText = isSignUpMode 
        ? "Account successfully provisioned! Welcome to the SPACE network." 
        : `Welcome back! Secure session established for ${loginEmail}.`;
      setLoginSuccessMessage(successText);

      const doneTime = new Date().toTimeString().split(' ')[0];
      setConsoleLogs(prev => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          type: "success",
          msg: `[AUTH] Authorization successful. Access Token issued and cached locally.`,
          timestamp: doneTime
        }
      ]);
      setLogCounter(prev => prev + 3);
    }, 1500);
  };

  
  const triggerNodeOptimization = (nodeId: string) => {
    setNodeOptimizing(nodeId);
    
    // Simulate optimization
    setTimeout(() => {
      setNodeOptimizing(null);
      const timeNow = new Date().toTimeString().split(' ')[0];
      setConsoleLogs(prev => [
        ...prev,
        { id: logCounter + 1, type: "success", msg: `Node ${nodeId} optimization completed. Latency improved.`, timestamp: timeNow }
      ]);
      setLogCounter(prev => prev + 1);
    }, 2000);
  };

  const handleForgetPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    const timeNow = new Date().toTimeString().split(' ')[0];
    setConsoleLogs(prev => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        type: "error",
        msg: `[AUTH] Password recovery sequence launched for ${loginEmail}.`,
        timestamp: timeNow
      }
    ]);
    setLogCounter(prev => prev + 1);
    setLoginSuccessMessage(`A password recovery token has been transmitted to ${loginEmail}.`);
  };

  const handleGetStartedClick = () => {
    const element = document.getElementById("space-login-card");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      // Temporary glowing outline to draw the user's attention
      element.classList.add("ring-1", "ring-cyan-500/50");
      setTimeout(() => {
        element.classList.remove("ring-1", "ring-cyan-500/50");
      }, 1500);
    }
  };

  const navItems = [
    { label: "Features", hasDropdown: true },
    { label: "How It Works", hasDropdown: false },
    { label: "About", hasDropdown: false },
    { label: "Product", hasDropdown: false },
    { label: "Blogs", hasDropdown: false },
  ];

  const featuresList = [
    { title: "Intelligent Analytics", desc: "Real-time user behavior tracking" },
    { title: "Human-Centered AI", desc: "Intuitive automated operations" },
    { title: "Enterprise Security", desc: "Bank-grade data protection" },
    { title: "Global Scale", desc: "Ultra-low latency globally distributed" },
  ];

  // Specific descriptions for each core node in the explore card
  const tabContent = {
    neural: {
      title: "Neural Fusion Core",
      subtitle: "Autonomous context-aware processing engine",
      metricName: "Synaptic Throughput",
      metricValue: "4.8 TF/s",
      color: "from-orange-500 to-red-600",
      accent: "#ff4e1a",
      tags: ["Self-learning", "Sub-2ms", "Dynamic Layering"],
    },
    edge: {
      title: "Edge Network Hub",
      subtitle: "Global decentralized routing & state synchronization",
      metricName: "Anycast Redundancy",
      metricValue: "99.999%",
      color: "from-amber-500 to-orange-600",
      accent: "#f59e0b",
      tags: ["Multi-region", "Zero-trust", "Local Cache"],
    },
    cognitive: {
      title: "Cognitive Space",
      subtitle: "Semantic memory vector maps & interaction engine",
      metricName: "Embedding Density",
      metricValue: "1536 dim",
      color: "from-orange-400 to-amber-600",
      accent: "#f97316",
      tags: ["Vector DB", "Context Window", "Human Align"],
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-orange-900">
      
      {/* --- HEADER / NAVBAR --- */}
      <header className="relative z-50 w-full max-w-7xl mx-auto px-6 py-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div id="brand-logo-container" className="flex items-center gap-2 group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/0NJTLmhk/Screenshot-2026-07-10-at-5-01-28-PM.png" 
              alt="Swift Logo" 
              className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </div>
          <span className="text-orange-500 font-sans text-[26px] font-bold tracking-tight">
            Swift UI
          </span>
        </div>

        {/* Center: Glassmorphic Capsule Navigation */}
        <nav className="hidden md:flex items-center bg-white/10 backdrop-blur-md border border-zinc-200/50 rounded-full px-1.5 py-1 relative shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          {navItems.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isDropdownActive = item.label === "Features" && isFeaturesOpen;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  setHoveredIndex(index);
                  if (item.label === "Features") setIsFeaturesOpen(true);
                }}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                  if (item.label === "Features") setIsFeaturesOpen(false);
                }}
              >
                <button
                  id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`relative z-10 px-4 py-2 text-sm font-medium transition-colors duration-300 flex items-center gap-1 cursor-pointer rounded-full overflow-hidden group/navbtn ${
                    isHovered || isDropdownActive ? "text-zinc-900" : "text-zinc-500"
                  }`}
                >
                  {/* Google Button Animation inside the nav link */}
                  <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover/navbtn:opacity-100 transition-opacity duration-300">
                    <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover/navbtn:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                    </svg>
                    <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover/navbtn:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                    </svg>
                  </div>
                  <span className="relative z-10 flex items-center gap-1">
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isFeaturesOpen ? "rotate-180 text-orange-500" : "text-zinc-400"
                        }`}
                      />
                    )}
                  </span>
                </button>

                {/* Animated pill background on hover */}
                {isHovered && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Features Dropdown Menu */}
                {item.label === "Features" && (
                  <AnimatePresence>
                    {isFeaturesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80"
                      >
                        <div className="bg-white/40 border border-white/60 rounded-2xl p-4 shadow-2xl backdrop-blur-xl">
                          <div className="grid grid-cols-1 gap-1">
                            {featuresList.map((feat) => (
                              <div
                                key={feat.title}
                                className="group/item flex flex-col p-2.5 rounded-xl hover:bg-zinc-100/50 transition-colors cursor-pointer"
                              >
                                <span className="text-sm font-medium text-zinc-900 group-hover/item:text-orange-500 transition-colors flex items-center justify-between">
                                  {feat.title}
                                </span>
                                <span className="text-xs text-zinc-400 mt-0.5">{feat.desc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: "Get Started" CTA */}
        <div className="hidden md:flex items-center gap-6">
          <span className="text-zinc-500 font-sans text-sm font-medium">02:16 PM (USA)</span>
          <button 
            id="btn-nav-get-started"
            onClick={handleGetStartedClick}
            className="bg-white text-zinc-900 border border-zinc-200 font-sans font-medium px-5 py-2.5 rounded-full text-sm hover:bg-zinc-50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-sm shadow-zinc-900/5 cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* --- HERO CONTENT FLOW --- */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-16 md:py-24 flex-grow flex items-center">
        <div className="flex flex-col lg:flex-row gap-10 w-full items-center">
          
          {/* Headline, Subtext, CTA Button */}
          <div className="flex flex-col justify-center max-w-3xl w-full">
            
            {/* Chip: Globe icon + Hub support... */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-8 bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,1)] px-5 py-2.5 rounded-full w-fit group hover:shadow-[0_8px_30px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] hover:border-orange-500/30 transition-all duration-300 cursor-default"
            >
              <div className="bg-gradient-to-tr from-orange-100 to-orange-50 w-8 h-8 rounded-full flex items-center justify-center border border-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-4 h-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <div className="h-6 w-px bg-zinc-200 mx-1"></div>
              <span className="text-zinc-800 text-xs md:text-sm font-semibold tracking-tight">
                Hub support from all over the world
              </span>
            </motion.div>

            {/* Reduced fontweight headline using exact DM Sans and light tracking */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
              }}
              className="font-sans text-[2.8rem] sm:text-[4.2rem] md:text-[5.4rem] lg:text-[5.8rem] font-light leading-[1.05] tracking-tight text-zinc-900 flex flex-col select-none relative"
            >
              {/* Light Orange Gradient Blob */}
              <div className="absolute -left-[10%] -top-[30%] z-0 flex items-center justify-center pointer-events-none w-[120%] h-[150%]">
                <div className="absolute w-[90%] h-[90%] right-[-10%] top-[10%] bg-gradient-to-br from-orange-400/60 via-amber-400/40 to-orange-300/20 blur-[90px] rounded-full mix-blend-multiply" />
                <HeroGlassAmbient />
              </div>

              <span className="flex flex-wrap gap-x-[0.25em] text-zinc-900 font-light relative z-10">
                {["Technology"].map((word, i) => (
                  <motion.span key={`w1-${i}`} variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">{word}</motion.span>
                ))}
              </span>
              <span className="flex flex-wrap gap-x-[0.25em] font-light text-zinc-900 relative z-10">
                {["Crafted", "for"].map((word, i) => (
                  <motion.span key={`w2-${i}`} variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="bg-gradient-to-r from-[#e62e05] to-[#ff6622] bg-clip-text text-transparent font-light inline-block">
                  All
                </motion.span>
              </span>
              <span className="flex flex-wrap gap-x-[0.25em] font-light text-zinc-900 relative z-10">
                {["Not"].map((word, i) => (
                  <motion.span key={`w3-${i}`} variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="font-light italic bg-gradient-to-r from-[#ff5321] via-[#ff7836] to-[#ffa859] bg-clip-text text-transparent inline-block">
                  Machines
                </motion.span>
              </span>
            </motion.h1>

            {/* Subtext description */}
            <motion.p
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.6 } }
              }}
              id="hero-subtitle"
              className="mt-8 text-base sm:text-lg md:text-[20px] text-zinc-600 max-w-xl font-sans font-light leading-relaxed tracking-normal flex flex-wrap gap-x-[0.25em]"
            >
              {"We create clear, intuitive, and accessible digital experiences shaped by real human behavior.".split(" ").map((word, i) => (
                <motion.span
                  key={`w4-${i}`}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>

            {/* Simple primary Call-To-Action button & Avatars */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <button 
                id="btn-hero-get-started"
                onClick={handleGetStartedClick}
                className="bg-gradient-to-r from-[#e62e05] to-[#f24e1e] text-white pl-7 pr-2.5 py-2.5 rounded-full font-sans font-medium text-[15px] inline-flex items-center justify-between gap-6 hover:brightness-110 hover:scale-[1.02] active:scale-[0.97] transition-all duration-300 group shadow-[0_4px_24px_rgba(230,46,5,0.18)] cursor-pointer"
              >
                <span>Get started</span>
                <span className="bg-white text-orange-600 w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 shadow-md">
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </span>
              </button>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/100?img=33" alt="Client 1" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=47" alt="Client 2" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=12" alt="Client 3" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-900 font-medium text-sm">900+ Happy Clients</span>
                  <span className="text-zinc-500 font-light text-xs">Over 5years</span>
                </div>
              </div>
            </motion.div>

            {/* Glass Cards */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2, delayChildren: 0.6 }
                }
              }}
              className="mt-16 flex flex-wrap items-center gap-6"
            >
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="w-48 h-32 overflow-hidden rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/60 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] relative group hover:border-orange-500/30 hover:shadow-[0_20px_40px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] transition-colors duration-300 cursor-default"
              >
                {/* Glowing animation inside/above the card */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-amber-500/20 blur-[15px] rounded-3xl z-10 pointer-events-none opacity-70 animate-pulse mix-blend-overlay" />
                <div className="flex justify-between items-start w-full relative z-20">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">150+</span>
                  <span className="text-lg text-zinc-400 font-medium group-hover:text-orange-400 transition-colors">*</span>
                </div>
                <div className="flex justify-between items-end w-full relative z-20">
                  <span className="text-xs text-zinc-600 font-semibold max-w-[80px] leading-tight">Projects delivered</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </motion.div>

              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="w-48 h-32 overflow-hidden rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/60 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] relative group hover:border-orange-500/30 hover:shadow-[0_20px_40px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] transition-colors duration-300 cursor-default"
              >
                {/* Glowing animation inside/above the card */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-amber-500/20 blur-[15px] rounded-3xl z-10 pointer-events-none opacity-70 animate-pulse mix-blend-overlay" />
                <div className="flex justify-between items-start w-full relative z-20">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">98%</span>
                  <span className="text-lg text-zinc-400 font-medium group-hover:text-orange-400 transition-colors">*</span>
                </div>
                <div className="flex justify-between items-end w-full relative z-20">
                  <span className="text-xs text-zinc-600 font-semibold max-w-[80px] leading-tight">Client satisfaction</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </motion.div>
            </motion.div>

          </div>
          
                              <div className="flex-1 w-full flex flex-col justify-center items-end relative min-h-[500px] gap-8 mt-12 lg:mt-0">
            {/* Ambient light orange glow */}
            <div className="absolute inset-x-0 -inset-y-12 bg-gradient-to-tr from-orange-500/15 via-amber-400/10 to-transparent blur-3xl rounded-[50px] pointer-events-none select-none" />

            {/* Our Partners */}
            <div className="flex flex-col items-end mt-auto z-30 opacity-70">
              <span className="text-zinc-500 font-sans text-[11px] uppercase tracking-widest mb-3 font-semibold">Verified Nodes</span>
              <div className="flex flex-wrap justify-end items-center gap-x-6 gap-y-3">
                <div className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-zinc-700" /><span className="text-zinc-700 font-semibold text-sm">BookStore</span></div>
                <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">zantic</span></div>
                <div className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-medium text-sm">Crona</span></div>
                <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">Wager</span></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- EXTRACTED EXPANDED CARDS --- */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-12 flex flex-col items-center gap-16">
        
        {/* Neural Fusion Core Card (Expanded) */}
        
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          id="explore-core-card"
          className="relative w-full max-w-4xl rounded-[2.5rem] bg-white/20 backdrop-blur-2xl border border-white/60 p-8 md:p-12 flex flex-col overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] group transition-all duration-500 hover:border-orange-500/30 z-20 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] animate-glow-pulse"
        >
          {/* Dynamic Animated Gradient Background - specific to selected tab */}
          <div 
            className={`absolute inset-0 bg-gradient-to-br ${tabContent[activeTab].color} opacity-[0.03] transition-colors duration-1000`}
          />

          {/* Decorative Tech Rings / Background details */}
          <div className="absolute -top-[120px] -right-[120px] w-[400px] h-[400px] border border-orange-500/10 rounded-full flex items-center justify-center opacity-30 group-hover:scale-105 transition-transform duration-1000 pointer-events-none select-none">
             <div className="w-[300px] h-[300px] border border-amber-500/15 rounded-full border-dashed" />
          </div>

          {/* Header section with active tabs */}
          <div className="flex flex-col gap-8 relative z-10">
            <div className="flex items-center justify-between">
              {/* Real-time Status Indicator */}
              <div className="flex items-center gap-2 bg-orange-50/50 backdrop-blur-sm border border-orange-500/20 px-3 py-1.5 rounded-full w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className="text-[11px] uppercase font-mono tracking-wider font-semibold text-orange-700">Live Orchestration</span>
              </div>

              {/* Core Synthesizer Identifier */}
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-orange-500" />
                <span className="font-mono text-sm uppercase tracking-widest text-zinc-600">Neural Fusion Core v4.8</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-10 items-start md:items-center justify-between">
              {/* Tab Navigation Menu */}
              <div className="flex bg-zinc-100/70 backdrop-blur-sm p-1.5 rounded-2xl w-fit border border-white/10 shadow-inner">
                {(Object.keys(tabContent) as CoreTab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all duration-300 relative ${
                      activeTab === tab 
                        ? "text-orange-700 bg-white shadow-sm" 
                        : "text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100/50"
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="activeTabIndicator" 
                        className="absolute inset-0 border border-orange-500/20 rounded-xl pointer-events-none" 
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Active Tab Content Rendering */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-3 flex-1"
              >
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                    {tabContent[activeTab].title}
                  </h3>
                  <motion.div 
                    key={`pulse-${activeTab}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-2 h-2 rounded-full shadow-sm"
                    style={{ backgroundColor: tabContent[activeTab].accent }}
                  />
                </div>
                <p className="text-base text-zinc-600 leading-relaxed max-w-lg">
                  {tabContent[activeTab].subtitle}
                </p>
              </motion.div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 mt-4 w-full">
              {/* Performance Metric Visualizer */}
              <div className="flex items-end justify-between bg-white/10 p-5 rounded-2xl border border-white/20/40 flex-1">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">{tabContent[activeTab].metricName}</span>
                  <span className="text-3xl font-bold font-mono tracking-tight text-zinc-800">{tabContent[activeTab].metricValue}</span>
                </div>
                
                {/* Abstract mini line-chart visualizer */}
                <div className="flex items-end gap-1.5 h-12 opacity-60">
                  {[40, 70, 45, 90, 65, 100].map((h, i) => (
                    <motion.div 
                      key={`bar-${activeTab}-${i}`}
                      initial={{ height: "10%" }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                      className="w-2 rounded-t-sm"
                      style={{ backgroundColor: tabContent[activeTab].accent }}
                    />
                  ))}
                </div>
              </div>

              {/* Interactive tags */}
              <div className="flex flex-wrap gap-2 relative items-center justify-center bg-white/30 p-5 rounded-2xl border border-white/20/40 flex-1">
                <div className="absolute inset-0 bg-orange-500/5 blur-lg pointer-events-none rounded-full" />
                {tabContent[activeTab].tags.map((tag) => (
                  <span 
                     key={tag} 
                     className="relative z-10 text-xs font-mono px-4 py-2 rounded-full bg-orange-500/[0.05] backdrop-blur-md border border-orange-500/25 text-orange-700 font-semibold tracking-wider hover:bg-orange-500/12 hover:border-orange-500/40 hover:shadow-[0_2px_10px_rgba(234,88,12,0.15)] transition-all duration-300 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Space Login Card (Expanded) */}
        
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          id="space-login-card"
          className="relative w-full max-w-4xl rounded-[2.5rem] bg-white/20 backdrop-blur-2xl border border-white/60 p-8 md:p-12 flex flex-col overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] group transition-all duration-500 hover:border-orange-500/30 z-10 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] animate-glow-pulse"
        >
          <div className="flex flex-col md:flex-row gap-12 items-center w-full">
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center shadow-inner shadow-white/10">
                  <Lock className="w-7 h-7 text-zinc-100" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">SPACE Access</h3>
                  <p className="text-sm text-zinc-600 font-medium mt-1">Secure authentication layer via neural network</p>
                </div>
              </div>
              <p className="text-zinc-600 leading-relaxed text-sm max-w-md hidden md:block">
                Enter your secure identifier and passkey to connect to the SPACE network. This establishes a highly encrypted, zero-trust tunnel directly to the nearest orchestration node.
              </p>
            </div>

            <div className="flex-1 w-full max-w-md">
              {loginSuccessMessage ? (
                <div className="bg-emerald-50/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 h-full">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <p className="text-lg font-semibold text-emerald-800">{loginSuccessMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="flex flex-col gap-5 relative z-10">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider pl-1">Identifier</label>
                    <input 
                      type="text" 
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full text-base px-5 py-4 rounded-2xl border border-white/20/80 bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all font-mono" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider pl-1">Passkey</label>
                    <input 
                      type="password" 
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full text-base px-5 py-4 rounded-2xl border border-white/20/80 bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all font-mono" 
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2 px-2">
                    <button type="button" onClick={() => setIsSignUpMode(!isSignUpMode)} className="text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
                      {isSignUpMode ? "Have an account?" : "Request access"}
                    </button>
                    <button type="button" onClick={handleForgetPassword} className="text-xs font-medium text-zinc-500 hover:text-zinc-800 transition-colors">
                      Forgot passkey?
                    </button>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isLoggingIn}
                    className="w-full mt-4 bg-gradient-to-r from-zinc-800 to-zinc-950 text-white text-base font-semibold py-4 rounded-2xl hover:brightness-110 active:scale-[0.98] transition-all duration-300 shadow-lg relative overflow-hidden flex justify-center items-center h-[60px]"
                  >
                    {isLoggingIn ? (
                      <span className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      isSignUpMode ? "Initialize Sequence" : "Authenticate"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- ROADMAP SECTION --- */}
      <section id="roadmap-section" className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-24 border-t border-white/10 flex flex-col items-center">
        
        {/* Title & Subtitle */}
        <div className="text-center max-w-3xl mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-zinc-900 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight"
          >
            Product Development Roadmap
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-4 text-sm sm:text-base text-zinc-600 font-light leading-relaxed"
          >
            A clear and structured approach to building a secure and scalable financial platform.
          </motion.p>
        </div>

        {/* 3-Column Timeline Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 w-full max-w-5xl relative">
          {/* Ambient light orange glow beneath the timeline chips */}
          <div className="absolute inset-0 bg-orange-500/10 blur-3xl pointer-events-none select-none rounded-full" />
          
          {/* Column: Month 1 */}
          <div className="flex flex-col items-center relative min-h-[220px]">
            <span className="font-sans text-xs uppercase tracking-widest text-zinc-500 mb-8 font-semibold block text-center">
              Month 1
            </span>
            <div className="flex flex-col gap-4 w-full items-center relative">
              {/* Chip 1: Market research (Shifted right) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:translate-x-4 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>Market research</span>
              </motion.div>

              {/* Chip 2: User needs analysis (Shifted left) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:-translate-x-6 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>User needs analysis</span>
              </motion.div>
            </div>
          </div>

          {/* Column: Month 2 */}
          <div className="flex flex-col items-center relative min-h-[220px]">
            <span className="font-sans text-xs uppercase tracking-widest text-zinc-500 mb-8 font-semibold block text-center">
              Month 2
            </span>
            <div className="flex flex-col gap-4 w-full items-center relative">
              {/* Chip 1: Product design (Shifted left) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:-translate-x-12 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>Product design</span>
              </motion.div>

              {/* Chip 2: System development (Shifted right) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:translate-x-6 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>System development</span>
              </motion.div>

              {/* Chip 3: System development (Shifted left) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:-translate-x-4 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>System development</span>
              </motion.div>
            </div>
          </div>

          {/* Column: Month 3 */}
          <div className="flex flex-col items-center relative min-h-[220px]">
            <span className="font-sans text-xs uppercase tracking-widest text-zinc-500 mb-8 font-semibold block text-center">
              Month 3
            </span>
            <div className="flex flex-col gap-4 w-full items-center relative">
              {/* Chip 1: Beta launch (Shifted left) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:-translate-x-8 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>Beta launch</span>
              </motion.div>

              {/* Chip 2: User feedback (Shifted right) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:translate-x-2 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>User feedback</span>
              </motion.div>

              {/* Chip 3: Performance optimization (Shifted right) */}
              <motion.div
                whileHover={{ scale: 1.03, borderColor: "rgba(230,46,5,0.45)", backgroundColor: "rgba(255,255,255,0.8)" }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-zinc-200/50 shadow-md text-zinc-700 text-[13px] font-semibold transition-all w-fit md:translate-x-12 cursor-pointer hover:shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex-shrink-0 shadow-sm shadow-orange-500/20" />
                <span>Performance optimization</span>
              </motion.div>
            </div>
          </div>

        </div>

      </section>

            
      
      {/* --- CREATIVE BRANDING STUDIO SECTION --- */}
      <section className="relative w-full min-h-[100vh] bg-gradient-to-br from-[#f04505] via-[#ff500b] to-[#d62400] overflow-hidden flex flex-col font-sans">
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* Top Navigation */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-8 flex items-center justify-between relative z-10 text-white">
          {/* Left Logo & Menu Line */}
          <div className="flex items-center gap-6">
            <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full border border-white/20">
               <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col gap-2 w-10">
              <span className="w-full h-[1.5px] bg-white rounded-full"></span>
              <span className="w-full h-[1.5px] bg-white rounded-full"></span>
            </div>
          </div>

          {/* Center Nav */}
          <div className="hidden lg:flex items-center gap-8 text-[11px] tracking-widest uppercase font-medium">
            <a href="#" className="relative group/navlink flex items-center justify-center px-4 py-2 hover:opacity-100 transition-opacity overflow-hidden rounded-full">
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover/navlink:opacity-100 transition-opacity duration-300">
                <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover/navlink:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                </svg>
                <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover/navlink:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                </svg>
              </div>
              <span className="relative z-10 text-white/80 group-hover/navlink:text-zinc-900 transition-colors">01/ Works</span>
            </a>
            <a href="#" className="relative group/navlink flex items-center justify-center px-4 py-2 hover:opacity-100 transition-opacity overflow-hidden rounded-full">
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover/navlink:opacity-100 transition-opacity duration-300">
                <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover/navlink:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                </svg>
                <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover/navlink:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                </svg>
              </div>
              <span className="relative z-10 text-white/80 group-hover/navlink:text-zinc-900 transition-colors">02/ Services</span>
            </a>
            <a href="#" className="relative group/navlink flex items-center justify-center px-4 py-2 hover:opacity-100 transition-opacity overflow-hidden rounded-full">
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover/navlink:opacity-100 transition-opacity duration-300">
                <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover/navlink:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                </svg>
                <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover/navlink:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                </svg>
              </div>
              <span className="relative z-10 text-white/80 group-hover/navlink:text-zinc-900 transition-colors">03/ About</span>
            </a>
            <a href="#" className="relative group/navlink flex items-center justify-center px-4 py-2 hover:opacity-100 transition-opacity overflow-hidden rounded-full">
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover/navlink:opacity-100 transition-opacity duration-300">
                <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover/navlink:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                </svg>
                <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover/navlink:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                </svg>
              </div>
              <span className="relative z-10 text-white/80 group-hover/navlink:text-zinc-900 transition-colors">04/ Contact</span>
            </a>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Settings className="w-4 h-4 hover:opacity-70 cursor-pointer transition-opacity" />
              <Grid3X3 className="w-4 h-4 hover:opacity-70 cursor-pointer transition-opacity" />
            </div>
            <div className="flex items-center gap-2 ml-4">
              <div className="w-8 h-8 rounded-full bg-white text-[#f04505] flex items-center justify-center text-xs font-bold cursor-pointer hover:scale-105 transition-transform shadow-sm">x</div>
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-sm"><Settings className="w-3.5 h-3.5" /></div>
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-sm"><Grid3X3 className="w-3.5 h-3.5" /></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row justify-between relative z-10 gap-16 lg:gap-8">
          
          {/* Left Column */}
          <div className="flex flex-col max-w-md w-full pt-8">
            <h2 className="text-[32px] md:text-[40px] font-normal text-white leading-[1.05] tracking-tight mb-8 uppercase">
              Unlock your<br/>business potential<br/>with our expert<br/>solutions.
            </h2>
            <p className="text-white/90 text-[13px] leading-relaxed max-w-[260px] mb-10">
              From innovative <span className="font-semibold text-white">marketing</span> strategies to operational excellence.
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden bg-[#6f110c] text-white text-[11px] tracking-[0.2em] font-medium px-8 py-3.5 rounded-full w-fit mb-24 shadow-xl"
            >
              <span className="relative z-10 pointer-events-none">READ MORE</span>
              <Ripple color="rgba(255, 255, 255, 0.25)" />
            </motion.button>

            <div className="flex flex-wrap sm:flex-nowrap gap-4">
              {/* Card 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-[#eef0f2] rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden group shadow-xl cursor-pointer"
              >
                <Ripple color="rgba(0, 0, 0, 0.1)" />
                <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center mb-4">
                  <Hexagon className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 className="text-[44px] font-normal text-zinc-900 tracking-tighter mb-0 leading-none">472+</h3>
                  <p className="text-[11px] text-zinc-700 font-medium mt-2">Expert solutions.</p>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.1, type: "spring", bounce: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden shadow-xl cursor-pointer group"
              >
                <Ripple color="rgba(255, 255, 255, 0.2)" />
                <div className="flex justify-between items-start mb-4">
                  <p className="text-white text-[13px] leading-tight max-w-[90px] font-medium">Start your agency growth</p>
                  <Workflow className="w-4 h-4 text-white opacity-90 rotate-45" />
                </div>
                <div>
                  <h3 className="text-[44px] font-normal text-white tracking-tighter mb-0 leading-none">597+</h3>
                  <p className="text-[10px] text-white/80 font-medium mt-2">Enterprises to Thrive</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col max-w-xl w-full items-start lg:items-end pt-8">
            
            <div className="flex flex-col items-start lg:items-end mb-16 w-full">
              <h1 className="text-[60px] sm:text-[75px] md:text-[85px] lg:text-[100px] font-medium leading-[0.85] text-white uppercase tracking-tighter text-left lg:text-right w-full">
                Creative<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/90 to-white/10" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.7)'}}>Branding</span><br/>
                Studio
              </h1>
            </div>

            <p className="text-white/90 text-[13px] leading-relaxed max-w-[280px] text-left mb-16">
              From innovative <span className="font-semibold text-white">marketing</span> strategies to operational excellence, we provide expert guidance to help your business grow, scale, and thrive.
            </p>

            {/* Glass Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-7 relative overflow-hidden w-full max-w-[420px] shadow-2xl group"
            >
              <div className="flex justify-between items-start mb-10">
                <h3 className="text-white text-[22px] font-light leading-[1.1] tracking-tight">Your Partner in<br/>Business Growth</h3>
                <button className="w-10 h-10 rounded-full bg-black/80 hover:bg-black transition-colors flex items-center justify-center border border-white/10 shadow-inner">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
              
              <div className="flex justify-between items-end gap-4">
                <p className="text-white/70 text-[10px] leading-relaxed max-w-[190px]">
                  / From innovative marketing strategies to operational excellence, we provide expert /
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img src="https://i.pravatar.cc/100?img=32" alt="Avatar" className="w-8 h-8 rounded-full border-[1.5px] border-[#f04505] object-cover" />
                    <img src="https://i.pravatar.cc/100?img=12" alt="Avatar" className="w-8 h-8 rounded-full border-[1.5px] border-[#f04505] object-cover" />
                    <img src="https://i.pravatar.cc/100?img=33" alt="Avatar" className="w-8 h-8 rounded-full border-[1.5px] border-[#f04505] object-cover" />
                  </div>
                  <span className="text-white text-[10px] font-semibold tracking-wider">1000K+</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Bottom Large Cut-off Text */}
        <div className="absolute -bottom-16 sm:-bottom-24 md:-bottom-32 lg:-bottom-40 inset-x-0 w-full overflow-hidden flex justify-center pointer-events-none z-0">
          <h1 className="text-[180px] sm:text-[250px] md:text-[320px] lg:text-[400px] font-bold text-white/90 leading-[0.75] tracking-tighter uppercase select-none whitespace-nowrap">
            BRANDING
          </h1>
        </div>
      </section>


      {/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}
      <section id="global-mesh-section" className="relative w-full min-h-[100vh] border-y border-white/10 flex flex-col justify-start overflow-hidden bg-black/20 z-0">
        
        {/* Full Screen Map acting as background for this entire section */}
        <div className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
          <MapContainer 
             center={[35, 10]} 
             zoom={3.5} 
             scrollWheelZoom={false} 
             style={{ height: '100%', width: '100%', zIndex: 0 }}
             zoomControl={false}
          >
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
              attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
            />
            
            {/* Connection Lines */}
            {globalNodesList.map((node, i) => {
              const nextNode = globalNodesList[(i + 1) % globalNodesList.length];
              const isStandard = mapViewMode === "standard";
              
              let pathColor = isStandard
                ? (selectedNode === node.id || selectedNode === nextNode.id ? "#ea580c" : "#64748b")
                : getHeatmapColor(node.capacity);

              return (
                <Polyline 
                  key={`poly-${node.id}`}
                  positions={[[node.lat, node.lng], [nextNode.lat, nextNode.lng]]}
                  color={pathColor}
                  weight={selectedNode === node.id || selectedNode === nextNode.id ? 2.5 : 1.5}
                  opacity={isStandard ? 0.7 : 0.9}
                  dashArray={syncEnabled ? "none" : "5, 5"}
                />
              );
            })}

            {/* Nodes / Training Centers */}
            {globalNodesList.map((node) => {
              const isSelected = selectedNode === node.id;
              const isStandard = mapViewMode === "standard";
              
              return (
                <Marker 
                  key={node.id} 
                  position={[node.lat, node.lng]}
                  icon={customAppleIcon}
                  eventHandlers={{
                    click: () => setSelectedNode(node.id),
                  }}
                >
                  <Popup className="rounded-xl overflow-hidden font-sans border-0 shadow-lg">
                    <div className="p-1">
                      <p className="font-semibold text-zinc-900 mb-1">{node.name} Training Center</p>
                      <p className="text-xs text-zinc-500 mb-2">{node.region}</p>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-zinc-500">Capacity</span>
                        <span className={`font-medium ${isStandard ? 'text-zinc-900' : 'text-orange-600'}`}>{node.capacity}</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        {/* Ambient fade layer to make text readable at the top */}
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-10" />
        {/* Ambient fade layer to make text readable at the bottom */}
        <div className="absolute bottom-0 inset-x-0 h-[400px] bg-gradient-to-t from-white/95 via-white/70 to-transparent pointer-events-none z-10" />

        {/* Floating Content Layer */}
        <div className="relative z-20 w-full h-full min-h-[100vh] flex flex-col pointer-events-none">
          
          {/* Top: Section Header */}
          <div className="w-full pt-20 pb-10 flex flex-col items-center pointer-events-auto">
            <div className="text-center max-w-3xl px-8 py-10 bg-white/10 backdrop-blur-xl rounded-[3rem] border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,1)]">
              <span className="font-mono text-[11px] text-orange-600 uppercase tracking-widest font-bold block mb-3 drop-shadow-sm">
                Distributed Telemetry
              </span>
              <h2 className="text-zinc-900 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight">
                Global Infrastructure Mesh
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 font-medium leading-relaxed max-w-xl mx-auto">
                Monitor state synchronization, transaction latencies, and threat-mapping protocols across our secure node coordinates.
              </p>
            </div>
          </div>

          {/* Spacer to push controls down */}
          <div className="flex-grow" />

          {/* Bottom Overlay Controls & Telemetry */}
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 flex flex-col lg:flex-row gap-8 items-center lg:items-end justify-between pointer-events-auto">
            
            {/* Left: Intercontinental Links & Node Selectors */}
            <div className="flex flex-col gap-4 w-full max-w-lg">
              <div className="flex items-center justify-between bg-white/70 backdrop-blur-xl border border-white/80 px-6 py-4 rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] transition-all hover:bg-white/10">
                <span className="text-xs font-mono text-zinc-800 uppercase tracking-wider flex items-center gap-2 font-bold">
                  <Globe className="w-4 h-4 text-orange-500 animate-spin-slow" />
                  Intercontinental Links
                </span>
                <button 
                  onClick={() => setMapViewMode(prev => prev === "standard" ? "heatmap" : "standard")}
                  className="flex items-center gap-2 bg-white hover:bg-white/90 transition-colors px-3 py-1.5 rounded-full border border-white/20 shadow-sm"
                >
                  <div className={`w-2 h-2 rounded-full ${mapViewMode === 'heatmap' ? 'bg-orange-500' : 'bg-zinc-300'}`} />
                  <span className="text-[10px] font-mono text-zinc-600 uppercase font-semibold">Load Density</span>
                </button>
              </div>

              {/* Node Selectors */}
              <div className="bg-white/70 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] w-full">
                <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-4 px-2 font-semibold">Active Nodes: {globalNodesList.length}</span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {globalNodesList.map((node) => {
                    const isSelected = selectedNode === node.id;
                    return (
                      <div key={node.id} className="relative group/chip">
                        <div className={`absolute inset-0 bg-gradient-to-tr from-orange-500/25 via-amber-400/20 to-transparent blur-md rounded-xl pointer-events-none transition-opacity duration-300 ${isSelected ? "opacity-100" : "opacity-0 group-hover/chip:opacity-80"}`} />
                        <button
                          onClick={() => setSelectedNode(node.id)}
                          className={`relative z-10 w-full py-3 px-1 rounded-2xl font-mono text-[10px] text-center border transition-all duration-300 font-semibold cursor-pointer ${
                            isSelected 
                              ? "bg-zinc-900 border-orange-500/50 text-white shadow-md shadow-orange-500/10" 
                              : "bg-white/10 border-white/10 text-zinc-500 hover:bg-white hover:text-black hover:border-zinc-300"
                          }`}
                        >
                          {node.name.split(" ")[0]}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Telemetry Panel */}
            <div className="w-full max-w-[420px] relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 blur-3xl rounded-full opacity-60 pointer-events-none" />
              {globalNodesList.filter(n => n.id === selectedNode).map((node) => {
                const currentPing = node.basePing + Math.round(latency * 0.4);
                const isOptimizing = nodeOptimizing === node.id;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full rounded-[2.5rem] bg-white/10 backdrop-blur-2xl border border-white/80 p-8 flex flex-col justify-between overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] relative z-10"
                  >
                    {/* Dynamic glow corner */}
                    <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-orange-500/10 blur-[35px]" />
                    
                    <div>
                      {/* Header */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-5">
                        <div>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">
                            Active Telemetry Node
                          </span>
                          <h4 className="font-sans text-2xl font-bold text-zinc-900 mt-1 tracking-tight">
                            {node.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white border border-white/20 px-3 py-1.5 rounded-full shadow-sm">
                          <span className={`w-2 h-2 rounded-full ${isOptimizing ? "bg-amber-400 animate-spin" : "bg-emerald-500 animate-pulse"}`} />
                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 font-semibold">
                            {isOptimizing ? "Syncing" : "Active"}
                          </span>
                        </div>
                      </div>

                      {/* Stats List */}
                      <div className="mt-6 flex flex-col gap-5">
                        
                        {/* Metric: Region */}
                        <div className="flex justify-between items-center border-b border-white/10 pb-3">
                          <span className="text-sm font-mono text-zinc-500">Region Scope</span>
                          <span className="text-sm text-zinc-900 font-semibold">{node.region}</span>
                        </div>

                        {/* Metric: Responsive Ping Delay */}
                        <div className="flex justify-between items-center border-b border-white/10 pb-3">
                          <span className="text-sm font-mono text-zinc-500 flex items-center gap-1.5">
                            <Network className="w-4 h-4 text-zinc-400" />
                            Dynamic Ping Delay
                          </span>
                          <span className="text-sm text-emerald-600 font-mono font-bold">
                            {currentPing} ms
                          </span>
                        </div>

                        {/* Metric: Hash Verification */}
                        <div className="flex justify-between items-center border-b border-white/10 pb-3">
                          <span className="text-sm font-mono text-zinc-500">Node Load</span>
                          <span className="text-sm text-zinc-900 font-mono font-bold">{node.capacity}</span>
                        </div>

                        {/* Metric: Apple Training Centers */}
                        <div className="flex flex-col gap-2 pt-2">
                          <span className="text-sm font-mono text-zinc-500">Apple Training Centers</span>
                          <span className="text-xs text-zinc-600 font-mono break-words bg-zinc-100/80 p-3 rounded-2xl border border-white/20/80">
                            {node.id === 'us' && 'Cupertino, CA • Austin, TX • New York, NY'}
                            {node.id === 'canada' && 'Toronto, ON • Vancouver, BC'}
                            {node.id === 'uk' && 'London • Manchester'}
                            {node.id === 'germany' && 'Munich • Berlin'}
                            {node.id === 'india' && 'Bengaluru • Mumbai'}
                            {node.id === 'china' && 'Beijing • Shanghai'}
                            {node.id === 'japan' && 'Tokyo • Osaka'}
                            {node.id === 'singapore' && 'Orchard Road • Marina Bay'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-8 flex gap-3">
                      <button 
                        onClick={() => triggerNodeOptimization(node.id)}
                        disabled={isOptimizing}
                        className={`flex-1 py-3.5 rounded-2xl font-sans font-medium text-sm transition-all duration-300 shadow-sm flex justify-center items-center ${
                          isOptimizing 
                            ? "bg-zinc-100 text-zinc-400 cursor-not-allowed border border-white/10" 
                            : "bg-white border border-white/20 text-black hover:bg-white/90 hover:border-zinc-300 hover:-translate-y-0.5"
                        }`}
                      >
                        {isOptimizing ? "Re-routing..." : "Optimize Path"}
                      </button>
                      <button className="px-4 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 text-white hover:brightness-110 transition-all duration-300 shadow-md hover:-translate-y-0.5 active:scale-95 flex items-center justify-center">
                        <Terminal className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
{/* --- SMART SECURE CARDS SECTION --- */}
      <section id="secure-cards-section" className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-28 border-t border-white/10 flex flex-col items-center">
        
        {/* 3-Card Fan-Out Animation Showcase */}
        <ImageFanOut 
          images={[
            "https://i.postimg.cc/T1DRYK53/Adobe-Express-file-(1).png",
            "https://i.postimg.cc/yYnRZNf0/Adobe-Express-file.png",
            "https://i.postimg.cc/zXDb8rqs/Untitled-28-July-2026-at-17-23-02-(1).png"
          ]} 
        />
        
        {/* Large spacing grid with great horizontal and vertical gaps */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-24 md:gap-x-36 lg:gap-x-44 gap-y-16 md:gap-y-28 w-full max-w-5xl relative py-12"
        >
          
          

          {/* LEFT SIDE: 4 CARDS */}
          <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 w-full relative z-10">
            
            {/* Card 1: Advanced secure system */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Shield className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Advanced secure system
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Advanced protection layers to keep financial transactions safe, isolated, and completely secure.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card 2: Decoupled Key Management */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <KeyRound className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Decoupled key management
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Isolated cryptography layer that secures sensitive private data and wallets with military grade encryption.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card 3: Zero-Knowledge Verification */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Lock className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Zero-knowledge verification
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Fully anonymous computation protocols that verify user eligibility without sharing private transactional metadata.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card 4: Quantum-Grade Protection */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Zap className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Quantum-grade protection
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Post-quantum signature schemes designed to fully withstand future computing technologies and state decryption.
                  </p>
                </div>
              </motion.div>
            </div>

          </div>

          {/* RIGHT SIDE: 4 CARDS (Staggered slightly to match premium layout) */}
          <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 w-full md:translate-y-12 relative z-10">
            
            {/* Card 5: Seamless user access */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Workflow className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Seamless user access
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Frictionless and elegant login interfaces paired with biometrics for managing your finances anytime, anywhere.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card 6: Decentralized state sync */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Database className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Decentralized state sync
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Real-time cryptographic ledger replication across highly distributed and autonomous global nodes.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card 7: Cognitive threat mapping */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Target className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Cognitive threat mapping
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    Proactive risk mitigation and threat profiling engine powered by context-aware on-device machine intelligence.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Card 8: Multi-region redundancy */}
            <div className="relative w-full max-w-[380px] group isolate">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 to-amber-500/50 blur-[60px] rounded-[2.5rem] animate-glow-pulse -z-10 pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">
                <div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-black/20 border border-white/20 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Color Fill Animation inside the sign/icon */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="absolute w-[200%] h-[200%] text-orange-100/80 transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" viewBox="0 0 100 100" fill="currentColor">
                        {/* A nice organic Google-style vector blob */}
                        <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                      </svg>
                      {/* Secondary vector shape inside the color */}
                      <svg className="absolute w-full h-full text-orange-200/60 transform scale-0 group-hover:scale-110 transition-transform duration-700 ease-out delay-75" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                      </svg>
                    </div>
                    <Globe className="relative z-10 w-5 h-5 text-zinc-600 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">
                    Multi-region redundancy
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800">
                    High-availability edge cluster routing with seamless failovers configured across 50+ global networks.
                  </p>
                </div>
              </motion.div>
            </div>

          </div>

        </motion.div>
      </section>


      {/* --- XCODE DEVELOPER SECTION --- */}
      <section id="xcode-developer-section" className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-24 border-t border-white/10 flex flex-col items-center bg-white/30 backdrop-blur-md">
        
        {/* Dynamic decorative background SVG vector / grid */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none opacity-60">
          <svg className="absolute top-0 left-0 w-full h-full text-zinc-200/50" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
              <pattern id="sandbox-dot-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="rgba(6, 182, 212, 0.15)" />
              </pattern>
              <linearGradient id="sandbox-grad-lines" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(6, 182, 212, 0.08)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.04)" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#sandbox-dot-pattern)" />
            {/* Elegant vector trace lines */}
            <path d="M-100,200 L300,100 L600,450 L1200,200 L1600,600" fill="none" stroke="url(#sandbox-grad-lines)" strokeWidth="1.5" />
            <path d="M100,-50 L400,200 L800,100 L1100,500 L1500,150" fill="none" stroke="url(#sandbox-grad-lines)" strokeWidth="1" />
          </svg>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mb-16 relative z-10">
          <span className="font-mono text-[10px] text-blue-600 uppercase tracking-widest font-bold block mb-3">
            Development Tools
          </span>
          <div className="flex items-center justify-center gap-3">
            <img 
              src="https://i.postimg.cc/44LdKL9m/Screenshot-2026-07-15-at-10-52-37-AM.png" 
              alt="Xcode" 
              className="w-10 h-10 object-contain" 
            />
            <h2 className="text-blue-600 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight">
              Xcode Developer
            </h2>
          </div>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 font-light leading-relaxed">
            Test and interface with advanced IDE capabilities directly from this live terminal. Adjust parameters in the Neural Fusion Core above to see responses change in real-time.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-5xl items-stretch relative z-10">
          
          {/* Column 1: API Endpoint Selectors (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider pl-1 block">
              SELECT ENDPOINT PROTOCOL
            </span>
            {(Object.keys(xcodeCommands) as Array<keyof typeof xcodeCommands>).map((cmdKey) => {
              const cmd = xcodeCommands[cmdKey];
              const isSelected = selectedCommand === cmdKey;
              return (
                <div key={cmdKey} className="relative w-full group">
                  {/* Light orange glow beneath each selector card */}
                  <div className={`absolute inset-x-2 -inset-y-1.5 bg-gradient-to-tr from-orange-500/25 via-amber-400/15 to-transparent blur-xl rounded-2xl pointer-events-none select-none transition-all duration-500 ${
                    isSelected ? "opacity-100 scale-105" : "opacity-60 group-hover:opacity-90 group-hover:scale-102"
                  }`} />
                  <motion.button
                    onClick={() => setSelectedCommand(cmdKey as any)}
                    whileHover={{ scale: 1.01, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left p-5 rounded-2xl border transition-colors duration-300 cursor-pointer relative overflow-hidden group/btn z-10 ${
                      isSelected 
                        ? "bg-blue-50 border-blue-200 text-blue-900 shadow-sm" 
                        : "bg-white border-zinc-200/50 text-zinc-900 hover:bg-white/90"
                    }`}
                  >
                    <Ripple color="rgba(0, 0, 0, 0.05)" />
                    {/* Subtle delicate hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative z-10 flex items-center gap-3 mb-2">
                      <div className={`relative w-9 h-9 rounded-full border flex items-center justify-center shadow-sm overflow-hidden transition-colors duration-300 ${isSelected ? "bg-blue-50 border-blue-200" : "bg-black/20 border-white/20 group-hover/btn:border-blue-100"}`}>
                        {/* SVG Color Fill Animation inside the sign/icon */}
                        <div className={`absolute inset-0 z-0 flex items-center justify-center transition-opacity duration-300 ${isSelected ? "opacity-100" : "opacity-0 group-hover/btn:opacity-100"}`}>
                          <svg className={`absolute w-[200%] h-[200%] text-orange-100/80 transition-transform duration-500 ease-out ${isSelected ? "scale-100" : "scale-0 group-hover/btn:scale-100"}`} viewBox="0 0 100 100" fill="currentColor">
                            <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                          </svg>
                          <svg className={`absolute w-full h-full text-orange-200/60 transition-transform duration-700 ease-out delay-75 ${isSelected ? "scale-110" : "scale-0 group-hover/btn:scale-110"}`} viewBox="0 0 100 100" fill="currentColor">
                            <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                          </svg>
                        </div>
                        <Terminal className={`relative z-10 w-4 h-4 transition-colors duration-500 ${isSelected ? "text-blue-700" : "text-zinc-500 group-hover/btn:text-blue-600"}`} strokeWidth={1.8} />
                      </div>
                      <span className={`font-mono text-xs font-semibold tracking-wider transition-colors duration-300 ${isSelected ? "text-blue-700" : "text-zinc-600 group-hover/btn:text-blue-700"}`}>{cmdKey}</span>
                    </div>
                    <span className={`relative z-10 font-mono text-[10px] block truncate mb-2 transition-colors duration-300 ${isSelected ? "text-blue-700/80 font-semibold" : "text-zinc-500"}`}>
                      {cmd.endpoint}
                    </span>
                    <p className="relative z-10 text-[11px] font-light leading-relaxed text-zinc-600 font-sans">
                      {cmd.description}
                    </p>
                  </motion.button>
                  </div>
                );
            })}
          </div>

          {/* Column 2: Terminal Window & Output Stream (lg:col-span-8) */}
          <div className="lg:col-span-8 flex flex-col relative">
            {/* Ambient light orange glow beneath the entire Terminal Card */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
              <div className="w-[96%] h-[96%] bg-gradient-to-r from-orange-500/30 to-amber-500/20 blur-3xl rounded-full opacity-85" />
            </div>
            <div className="w-full rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl overflow-hidden flex flex-col h-full shadow-[0_30px_70px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] hover:border-cyan-200 transition-all duration-500 group relative z-10">
              
              {/* Outer delicate glowing lightbars for enhanced depth matching the SPACE login card */}
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent z-10" />
              <div className="absolute bottom-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent z-10" />

              {/* Terminal Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/10 backdrop-blur-sm relative z-10">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 ml-3">
                    swift@sandbox-zurich:~ (v4.8)
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                  <Activity className="w-3 h-3 text-blue-600 animate-pulse" />
                  <span>Interactive connection</span>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 flex-grow font-mono text-[12px] flex flex-col gap-5 text-zinc-800 max-h-[480px] overflow-y-auto select-all selection:bg-blue-600/10 selection:text-cyan-800 relative z-10">
                
                {/* Endpoint Request Headers */}
                <div className="flex flex-col gap-1 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold">API Request:</span>
                    <span className="text-zinc-700 bg-black/5 px-2 py-0.5 rounded text-[11px] border border-white/10">
                      {xcodeCommands[selectedCommand].endpoint}
                    </span>
                  </div>
                  <span className="text-zinc-500 text-[10px] mt-1">Host: api.swift.network</span>
                  <span className="text-zinc-500 text-[10px]">Authorization: Bearer 0xFX_QUANTUM_KEY_SHARD_881</span>
                </div>

                {/* Request Payload JSON representation */}
                <div>
                  <span className="text-zinc-500 block mb-1.5 uppercase text-[10px] tracking-wider">Request Payload:</span>
                  <pre className="bg-black/20/70 border border-white/20 rounded-xl p-4 text-amber-700 text-[11px] overflow-x-auto leading-relaxed shadow-inner font-semibold">
                    {JSON.stringify(
                      xcodeCommands[selectedCommand].requestBody(density, syncEnabled),
                      null, 
                      2
                    )}
                  </pre>
                </div>

                {/* Trigger call button & status outputs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <motion.button 
                      whileHover={{ scale: 1.02 }} 
                      whileTap={{ scale: 0.95 }}
                      className="relative overflow-hidden bg-blue-600 text-white font-medium py-2.5 px-6 rounded-full transition-colors duration-200 text-[13px] tracking-wide shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] hover:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                      onClick={() => {
                      if (isConsoleExecuting) return;
                      setIsConsoleExecuting(true);
                      
                      const triggerTime = new Date().toTimeString().split(' ')[0];
                      // Add trigger statement log
                      setConsoleLogs(prev => [
                        ...prev,
                        {
                          id: Date.now() + Math.random(),
                          type: "system",
                          msg: `Dispatching ${selectedCommand} transaction packet to Zurich core...`,
                          timestamp: triggerTime
                        }
                      ]);
                      setLogCounter(c => c + 1);

                      const execDuration = Math.min(1500, Math.max(300, latency * 25));
                      
                      setTimeout(() => {
                        setIsConsoleExecuting(false);
                        const completeTime = new Date().toTimeString().split(' ')[0];
                        
                        setConsoleLogs(prev => [
                          ...prev,
                          {
                            id: Date.now() + Math.random(),
                            type: "success",
                            msg: `Received API Handshake Response [200 OK] in ${execDuration}ms.`,
                            timestamp: completeTime
                          }
                        ]);
                        setLogCounter(c => c + 2);
                      }, execDuration);
                    }}
                    disabled={isConsoleExecuting}
                    
                  >
                    <Ripple color="rgba(255, 255, 255, 0.3)" />
                    {isConsoleExecuting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
                        <span className="text-blue-700">Resolving Shards...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-blue-600 animate-pulse" />
                        <span>Execute API Call</span>
                      </>
                    )}
                  </motion.button>

                  <div className="font-mono text-[10px] text-zinc-500 uppercase flex items-center gap-2 relative">
                    <span>Protocol state:</span>
                    <div className="relative">
                      {/* Orange aura beneath the READY chip */}
                      <span className="absolute inset-0 bg-orange-500/30 blur-sm rounded-full animate-pulse pointer-events-none select-none" />
                      <span className="relative z-10 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[9px] tracking-wider">READY</span>
                    </div>
                  </div>
                </div>

                {/* Response payload representation */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-zinc-500 uppercase text-[10px] tracking-wider">Response JSON payload (HTTP 200):</span>
                    {isConsoleExecuting && (
                      <span className="text-[10px] text-blue-600 animate-pulse">Resolving cryptography layers...</span>
                    )}
                  </div>
                  <pre className="bg-black/20/70 border border-white/20 rounded-xl p-4 text-emerald-700 text-[11px] overflow-x-auto leading-relaxed relative min-h-[140px] flex flex-col justify-center shadow-inner font-semibold">
                    <Ripple color="rgba(255, 255, 255, 0.3)" />
                    {isConsoleExecuting ? (
                      <div className="flex flex-col items-center gap-2 text-zinc-500 select-none">
                        <RefreshCw className="w-6 h-6 animate-spin text-cyan-500/60" />
                        <span>Negotiating zero-knowledge handshakes...</span>
                      </div>
                    ) : (
                      <code>
                        {JSON.stringify(
                          xcodeCommands[selectedCommand].response(latency, density, syncEnabled, activeTab),
                          null,
                          2
                        )}
                      </code>
                    )}
                  </pre>
                </div>

                {/* Live Node Console Logs / History stream */}
                <div className="border-t border-white/10 pt-4 mt-2">
                  <span className="text-zinc-500 uppercase text-[10px] tracking-wider block mb-2">Live Node Connection Stream:</span>
                  <div className="bg-black/20 border border-white/10 rounded-xl p-3.5 max-h-[160px] overflow-y-auto flex flex-col gap-1.5 font-mono text-[10px] shadow-inner text-zinc-700">
                    {consoleLogs.map((log) => {
                      const colorMap = {
                        system: "text-zinc-400 font-normal",
                        info: "text-amber-600 font-semibold",
                        success: "text-emerald-600 font-bold",
                        error: "text-red-600 font-bold"
                      };
                      return (
                        <div key={log.id} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-zinc-400">[{log.timestamp}]</span>
                          <span className={colorMap[log.type] || "text-zinc-700"}>
                            {log.type === "success" ? "✓" : log.type === "error" ? "✗" : "•"} {log.msg}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </section>

      {/* --- FOOTER AT BOTTOM --- */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 md:px-12 flex items-center justify-between border-t border-white/20 text-zinc-500 text-[11px] font-medium font-mono uppercase tracking-widest bg-white/20 backdrop-blur-sm">
        <span>© 2026 Swift Inc.</span>
        <span>Human Behavior & Design</span>
      </footer>

    </div>
  );
}
