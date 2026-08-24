import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw } from 'lucide-react';

export default function AcademicsPhilosophy() {
  const [selectedE, setSelectedE] = useState<number>(0);

  const textColors = [
    'text-sky-600',
    'text-orange-600',
    'text-emerald-600',
    'text-purple-600',
    'text-amber-600'
  ];

  const boxBgColors = [
    'bg-sky-50/40',
    'bg-orange-50/40',
    'bg-emerald-50/40',
    'bg-purple-50/40',
    'bg-amber-50/30'
  ];

  const borderStyles = [
    'border-sky-200/60',
    'border-orange-200/60',
    'border-emerald-200/60',
    'border-purple-200/60',
    'border-amber-200/60'
  ];

  const fiveEs = [
    {
      id: 0,
      name: "ENGAGE",
      tagline: "Spark Curiosity",
      desc: "We hook student attention, connect new concepts to their prior knowledge, and spark an initial interest to make learning exciting from the start.",
      bgStyle: "bg-[#0082c8] hover:bg-[#0274b3] text-white",
      glowColor: "rgba(0, 130, 200, 0.45)",
      rotationClass: "rotate-[2deg] hover:rotate-0",
      top: "2%",
      left: "12%",
      width: "74%"
    },
    {
      id: 1,
      name: "EXPLORE",
      tagline: "Hands-on Discovery",
      desc: "Through active discovery and investigation, children ask questions, design small experiments, explore ideas, and learn through direct hands-on experiences.",
      bgStyle: "bg-[#ea580c] hover:bg-[#d04a07] text-white",
      glowColor: "rgba(234, 88, 12, 0.45)",
      rotationClass: "-rotate-[2.5deg] hover:rotate-0",
      top: "22%",
      left: "22%",
      width: "74%"
    },
    {
      id: 2,
      name: "EXPLAIN",
      tagline: "Construct Meaning",
      desc: "Students synthesize observations and teachers guide active discussions to define core terms, resolve doubts, and construct conceptual clarity together.",
      bgStyle: "bg-[#10b981] hover:bg-[#0d9a6b] text-white",
      glowColor: "rgba(16, 185, 129, 0.45)",
      rotationClass: "rotate-[1deg] hover:rotate-0",
      top: "43%",
      left: "8%",
      width: "74%"
    },
    {
      id: 3,
      name: "ELABORATE",
      tagline: "Apply to Real World",
      desc: "We encourage students to apply their newly gained knowledge to novel situations, extending their concepts to create real-world connections.",
      bgStyle: "bg-[#8b5cf6] hover:bg-[#7c3aed] text-white",
      glowColor: "rgba(139, 92, 246, 0.45)",
      rotationClass: "-rotate-[2deg] hover:rotate-0",
      top: "64%",
      left: "20%",
      width: "75%"
    },
    {
      id: 4,
      name: "EVALUATE",
      tagline: "Reflect & Assess",
      desc: "Both students and teachers reflect on understanding through custom projects, feedback loops, and creative portfolios to measure genuine growth.",
      bgStyle: "bg-[#f4bc06] hover:bg-[#e0ab05] text-slate-900",
      glowColor: "rgba(244, 188, 6, 0.45)",
      rotationClass: "rotate-[1.5deg] hover:rotate-0",
      top: "84%",
      left: "11%",
      width: "73%"
    }
  ];

  return (
    <section 
      id="bomis-academics-philosophy" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white flex flex-col justify-center relative border-b border-gray-150 py-4 sm:py-6 lg:py-4 overflow-hidden select-none"
    >
      
      {/* Fluid Wavy SVG Top Divider */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none -mt-px">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[25px] sm:h-[35px] md:h-[45px] fill-white">
          <path d="M0,0 C240,95 480,120 720,120 C960,120 1200,95 1440,0 L1440,120 L0,120 Z" className="fill-white"></path>
        </svg>
      </div>
 
      {/* Decorative background blur shapes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-sky-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
 
      {/* Main Container */}
      <div className="w-full max-w-[95%] xl:max-w-[1536px] mx-auto px-4 sm:px-6 md:px-8 z-10 flex flex-col pt-1 sm:pt-2 md:pt-3">
        
        {/* Content Layout Grid (Two Columns: Info on Left, Playful Signpost on Right) - Aligned to Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
          
          {/* LEFT COLUMN: Title, Approach and Activities */}
          <div className="md:col-span-7 space-y-3 text-left flex flex-col justify-start">
            
            {/* Title Section */}
            <div className="text-left space-y-1">
              <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl lg:text-[26px] text-slate-950 tracking-tight leading-snug w-full">
                Our Approach: The 5E Model for Lifelong Learning
              </h2>
              <p className="font-sans text-xs sm:text-[13px] text-slate-600 font-normal max-w-5xl leading-relaxed">
                By blending global techniques, BOMIS is shaping a new generation of learners who are curious, confident, and courageous - ready to lead India and the world.
              </p>
            </div>

            <div className="border-t border-slate-100/80 pt-0.5" />

            {/* Approach Details */}
            <div className="space-y-2.5">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-950 tracking-tight">
                  Developing Critical Thinkers and Problem Solvers
                </h3>
              </div>
              
              <div className="space-y-1.5 font-sans text-xs sm:text-[12.5px] text-slate-600 leading-relaxed font-normal">
                <p>
                  At BOMIS, we follow the globally acclaimed 5E Model: <span className="font-bold text-slate-950">Engage, Explore, Explain, Elaborate, Evaluate</span> - to spark curiosity and foster meaningful learning.
                </p>
                <p>
                  This student-centred approach encourages children to ask questions, investigate ideas, think critically, and connect knowledge to real-world situations. Through hands-on experiences and reflective learning, we nurture not just academic growth but a lifelong love for learning.
                </p>
              </div>

              {/* Clean 5E text display without card/box outline */}
              <div className="mt-2 sm:mt-3 relative min-h-[85px] overflow-visible">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={selectedE}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 0 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 110,
                      damping: 17,
                      opacity: { duration: 0.22 },
                      y: { duration: 0.3 }
                    }}
                    className="space-y-1"
                  >
                    <div className="flex items-baseline gap-2 flex-wrap sm:flex-nowrap">
                      <span className="text-[10px] sm:text-[11px] font-display font-black uppercase tracking-widest text-slate-950 select-none whitespace-nowrap">
                        Phase {String(selectedE + 1).padStart(2, '0')}
                      </span>
                      <h4 className="font-display font-black tracking-widest uppercase text-base sm:text-lg md:text-xl text-slate-950">
                        {fiveEs[selectedE].name}
                      </h4>
                    </div>
                    
                    <p className="font-sans text-xs sm:text-[12.5px] text-slate-700 leading-relaxed font-medium">
                      {fiveEs[selectedE].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: Staggered Signpost floating on Grid Pattern */}
          <div className="md:col-span-5 w-full flex flex-col items-center justify-start relative py-1 min-h-[300px]">
            
            {/* Elegant transparent Grid Pattern layer */}
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-40 pointer-events-none rounded-[2rem]" />
            
            {/* Stand Pole Center & Display */}
            <div className="relative w-full max-w-[300px] h-[280px] flex items-center justify-center select-none z-10">
              
              {/* Clean, Simple Vertical Pole passing behind all signs */}
              <div className="absolute left-[48%] -translate-x-1/2 top-[-10px] bottom-[-15px] w-2 bg-slate-400 rounded-full z-10 shadow-[inset_1.5px_0_3px_rgba(0,0,0,0.2)] border-r border-white/20" />
              
              {/* Top Cap */}
              <div className="absolute top-[-18px] left-[48%] -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-slate-500 z-10 flex items-center justify-center shadow-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
              </div>

              {/* Base Plate */}
              <div className="absolute bottom-[-22px] left-[48%] -translate-x-1/2 w-16 h-2 bg-slate-400 rounded-md z-10 shadow-sm border-b-2 border-slate-600" />

              {/* 5E Signboards absolute list */}
              <div className="absolute inset-0 z-20">
                {fiveEs.map((e) => {
                  const isSelected = selectedE === e.id;
                  
                  return (
                    <div 
                      key={e.id} 
                      className="absolute"
                      style={{ 
                        top: e.top, 
                        left: e.left, 
                        width: e.width, 
                        height: "34px",
                        zIndex: isSelected ? 40 : 20 + e.id
                      }}
                    >
                      {/* Breathing Dynamic glow around the active signboard */}
                      {isSelected && (
                        <motion.div 
                          layoutId="activeGlow"
                          className="absolute inset-0 rounded-full blur-xl opacity-40 pointer-events-none"
                          style={{ backgroundColor: e.glowColor }}
                          animate={{
                            scale: [0.95, 1.05, 0.95],
                            opacity: [0.35, 0.55, 0.35]
                          }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      )}

                      {/* The Signboard Button */}
                      <motion.button
                        onClick={() => setSelectedE(e.id)}
                        onMouseEnter={() => setSelectedE(e.id)}
                        whileHover={{ scale: isSelected ? 1.02 : 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        style={{ 
                          boxShadow: isSelected 
                            ? `0 10px 20px -4px ${e.glowColor}, 0 4px 10px -2px ${e.glowColor}` 
                            : `0 6px 12px -4px rgba(0,0,0,0.15)`
                        }}
                        className={`
                          w-full h-[30px] sm:h-[32px] rounded-full border border-white/20
                          relative flex items-center justify-center px-4 font-display font-black text-[9.5px] sm:text-[10.5px] uppercase tracking-widest cursor-pointer
                          transition-all duration-300 whitespace-nowrap focus:outline-none
                          ${e.bgStyle} ${e.rotationClass}
                          ${isSelected 
                            ? 'translate-y-[1px] brightness-105 opacity-100 scale-102' 
                            : 'opacity-75 saturate-[0.9] hover:opacity-100 hover:saturate-100 scale-95'
                          }
                        `}
                      >
                        <span className="font-display font-black tracking-widest text-center">{e.name}</span>
                      </motion.button>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Centered Instruction tooltip with rotating spinner & bouncing arrow */}
            <div className="mt-4 flex flex-col items-center gap-1 z-20">
              <div className="text-[10px] sm:text-[11px] font-mono font-extrabold text-slate-500 bg-white/95 border border-slate-200 px-3.5 py-1.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex items-center gap-2 uppercase tracking-widest hover:border-slate-300 transition-colors">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="flex items-center justify-center"
                >
                  <RefreshCw className="w-3 h-3 text-slate-400" />
                </motion.div>
                <span className="hidden sm:inline">Hover or Tap signs to explore</span>
                <span className="inline sm:hidden">Tap signs to explore</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
