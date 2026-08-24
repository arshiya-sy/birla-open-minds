import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import LazyImage from './LazyImage';

interface AnimatedCounterProps {
  value: string; // "280+", "160+", "24+", "100000+"
}

function AnimatedCounter({ value }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let target = 0;

    if (value === '280+') {
      target = 280;
    } else if (value === '160+') {
      target = 160;
    } else if (value === '24+') {
      target = 24;
    } else if (value === '100000+' || value === '1,00,000+') {
      target = 100000;
    } else {
      const parsedNum = parseInt(value.replace(/[^0-9]/g, ''), 10);
      target = isNaN(parsedNum) ? 0 : parsedNum;
    }

    const duration = 1500; // ms
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * target);
      
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value]);

  let displayValue = '';
  if (value === '100000+' || value === '1,00,000+') {
    displayValue = `${count.toLocaleString('en-IN')}+`;
  } else if (value.endsWith('+')) {
    displayValue = `${count}+`;
  } else {
    displayValue = `${count}`;
  }

  return (
    <div ref={ref} className="text-3xl md:text-4xl lg:text-5xl font-display-black tracking-tighter text-white">
      {displayValue}
    </div>
  );
}

export default function OpenMindsWelcome() {
  return (
    <section 
      id="openminds-welcome-section" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always text-white flex flex-col items-center justify-center relative border-b border-white/10 overflow-hidden py-4 sm:py-6 lg:py-4"
    >
      {/* Background Image full-screen */}
      <div className="absolute inset-0 z-0">
        <LazyImage
          imageSize="background"
          src="https://res.cloudinary.com/dspezarxg/image/upload/v1783423949/IMG_6686_sc6ewl.jpg" 
          alt="Empowering Minds Background" 
          className="w-full h-full object-cover brightness-[0.82] contrast-[1.02]"
          referrerPolicy="no-referrer"
        />
        {/* Lighter vignette gradients to blend with background, making the shadow less dark */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/70"></div>
      </div>

      <div className="w-full max-w-[90vw] mx-auto px-4 md:px-12 select-none relative z-10 text-center flex flex-col items-center justify-center space-y-2.5 sm:space-y-3.5 md:space-y-4 py-1 sm:py-2">
        
        {/* Header Block / Badge */}
        <div className="space-y-1.5 w-full mt-0.5">
          <h2 className="font-display-bold hero-3d-shadow text-[1.2rem] min-[360px]:text-[1.35rem] min-[400px]:text-[1.55rem] sm:text-[2.1rem] md:text-[2.6rem] lg:text-[2.8rem] xl:text-[3.2rem] text-white tracking-tight leading-tight max-w-5xl mx-auto">
            Empowering minds, nurturing India’s tomorrow
          </h2>
          <div className="h-1 w-20 bg-burntorange mx-auto mt-2 rounded-full shadow-sm"></div>
        </div>

        {/* Narrative Paragraphs */}
        <div className="w-full space-y-1.5 sm:space-y-2 text-white/95 font-sans text-xs sm:text-[12.5px] md:text-[13.5px] lg:text-[14px] leading-relaxed font-normal text-center max-w-4xl mx-auto md:px-6 drop-shadow-sm">
          <p>
            This isn’t just our motto, it’s our mission. At BOMIS, K R Puram, we believe in shaping curious, confident and compassionate learners through a blend of academic excellence, value-based education and future-ready skills.
          </p>
          <p>
            From coding and robotics to mindfulness and emotional intelligence, our curriculum is designed to empower learners with the skills that matter in today's world. Our goal? To turn curious minds into confident, capable, and compassionate individuals who will lead with purpose. Daily mindfulness sessions, empathy-based learning, and trained wellness coaches ensure every child is seen, heard, and supported.
          </p>
        </div>

        {/* 3. ANIMATED STATISTICS BLOCK */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 pt-2 md:pt-3 border-t border-white/20">
          
          {/* Stat 1: Institutions */}
          <div className="space-y-0.5 text-center">
            <AnimatedCounter value="280+" />
            <p className="text-burntorange text-[9.5px] md:text-xs uppercase font-bold tracking-wider font-mono">
              institutions
            </p>
          </div>

          {/* Stat 2: Cities */}
          <div className="space-y-0.5 text-center">
            <AnimatedCounter value="160+" />
            <p className="text-burntorange text-[9.5px] md:text-xs uppercase font-bold tracking-wider font-mono">
              cities
            </p>
          </div>

          {/* Stat 3: States */}
          <div className="space-y-0.5 text-center">
            <AnimatedCounter value="24+" />
            <p className="text-burntorange text-[9.5px] md:text-xs uppercase font-bold tracking-wider font-mono">
              states
            </p>
          </div>

          {/* Stat 4: Students */}
          <div className="space-y-0.5 text-center">
            <AnimatedCounter value="100000+" />
            <p className="text-burntorange text-[9.5px] md:text-xs uppercase font-bold tracking-wider font-mono">
              students
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
