import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarDays, HeartHandshake, Video, ChevronDown } from 'lucide-react';
import LazyImage from './LazyImage';

interface Slide {
  id: number;
  image: string;
  titleLines: string[];
  description: string;
}

interface HeroProps {
  currentSlide: number;
  setCurrentSlide: (id: number) => void;
  onSpeak: (text: string) => void;
  screenReaderEnabled: boolean;
  onOpenModal: (type: 'calendar' | 'careers' | 'store' | 'donate' | 'tour' | 'contact' | 'search' | 'virtual-tour') => void;
}

export const slides: Slide[] = [
  {
    id: 0,
    image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1783489467/Swimming_1_eaknt2.png',
    titleLines: ['Birla Open Minds International', 'School, KR Puram'],
    description: 'Birla Open Minds International School K R Puram, Bengaluru, focuses on academic excellence, holistic development, and a nurturing environment.'
  },
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=1920',
    titleLines: ['Academic excellence', 'and progressive integration'],
    description: 'A comprehensive college-preparatory academic experience that integrates progressive learning in every classroom, subject, and lesson.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1920',
    titleLines: ['Vibrant co-curricular life', 'and sports development'],
    description: 'Dedicated focus on creative, physical, and moral values through robust arts programs, collaborative sports fests, and community life.'
  }
];

export default function Hero({ currentSlide, setCurrentSlide, onSpeak, screenReaderEnabled, onOpenModal }: HeroProps) {
  const slide = slides[currentSlide];

  const handleSlideChange = (id: number) => {
    setCurrentSlide(id);
    if (screenReaderEnabled) {
      onSpeak(`Displaying banner slide: ${slides[id].titleLines.join(' ')}. ${slides[id].description}`);
    }
  };

  return (
    <div 
      id="hero-carousel-stage" 
      className="relative w-full h-full bg-roast overflow-hidden select-none"
    >
      {/* Background Image Banner with Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0.9, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.9, scale: 1.02 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Main Visual */}
          <LazyImage
            priority={currentSlide === 0}
            imageSize="hero"
            src={slide.image}
            alt={slide.titleLines.join(' ')}
            className="w-full h-full object-cover"
            style={{
              objectPosition: slide.id === 0 ? 'center 18%' : 'center'
            }}
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Slide Text Content Alignment (Repositioned to the top part with two-line layout) */}
      <div 
        id="hero-text-overlay" 
        className="absolute top-6 left-6 sm:top-10 md:top-14 md:left-14 lg:left-16 text-left max-w-[70%] sm:max-w-[62%] md:max-w-[55%] lg:max-w-[50%] z-10 flex flex-col items-start"
        onClick={() => screenReaderEnabled && onSpeak(slide.description)}
      >
        <div className="space-y-1 md:space-y-0.5">
          {slide.titleLines.map((line, index) => (
            <motion.h1
              key={`${currentSlide}-${index}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`hero-heading ${(currentSlide === 0) ? 'font-display-bold hero-3d-shadow' : 'font-display drop-shadow-[0_4px_16px_rgba(18,37,51,0.85)]'} leading-none tracking-tight text-white whitespace-nowrap text-[1.2rem] min-[360px]:text-[1.35rem] min-[400px]:text-[1.55rem] sm:text-[2.25rem] md:text-[2.9rem] lg:text-[3.65rem] xl:text-[4.25rem]`}
              style={{ fontStretch: 'condensed' }}
            >
              {line}
            </motion.h1>
          ))}
        </div>
      </div>

      {/* Minimal Scroll Down Arrow Symbol on the Right Edge */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-24 sm:bottom-28 md:bottom-32 right-5 sm:right-8 md:right-12 z-20 pointer-events-auto cursor-pointer group"
        onClick={() => {
          const nextSection = document.getElementById('openminds-welcome-section') || document.querySelector('section');
          if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        title="Scroll down"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ 
            repeat: Infinity, 
            duration: 2.2, 
            ease: "easeInOut" 
          }}
          className="flex flex-col items-center justify-center p-1.5"
        >
          <ChevronDown className="w-8 h-8 sm:w-9 sm:h-9 text-white/90 group-hover:text-amber-400 transition-colors drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]" />
        </motion.div>
      </motion.div>

      {/* Action Bar overlay at the very bottom of the Hero Carousel */}
      <div className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 w-full max-w-[94%] sm:max-w-[600px] md:max-w-[760px] lg:max-w-[900px] xl:max-w-[1020px] px-3 z-20">
        <div className="grid grid-cols-1 md:grid-cols-12 bg-burntorange rounded-lg shadow-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10 border border-white/10">
          
          {/* Brand/Slogan Side */}
          <div className="md:col-span-3 py-3 px-4 md:py-5 md:px-5 flex items-center justify-center md:justify-start bg-roast">
            <p className="font-display font-semibold text-[10.5px] sm:text-[11px] md:text-[12px] lg:text-[12.5px] xl:text-[13px] text-white tracking-wider leading-tight text-center md:text-left uppercase">
              Shaping minds <br className="hidden md:block"/>
              <span className="text-white block md:inline font-bold">Shaping futures</span>
            </p>
          </div>

          {/* Action Links */}
          <div className="md:col-span-9 grid grid-cols-2 text-center bg-burntorange divide-x divide-white/20">
            
            {/* Virtual Tour Column */}
            <button
              onClick={() => onOpenModal('virtual-tour')}
              className="py-3 px-3 md:py-5 md:px-5 flex flex-col md:flex-row items-center justify-center gap-2 hover:bg-white/10 transition-all cursor-pointer group focus:outline-none h-full"
            >
              <Video className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform shrink-0" />
              <span className="font-sans text-[11px] sm:text-[13px] md:text-[14.5px] lg:text-[16px] font-bold tracking-wider text-white block whitespace-nowrap">
                Do a virtual tour
              </span>
            </button>

            {/* Admissions Column */}
            <button
              onClick={() => onOpenModal('contact')}
              className="py-3 px-3 md:py-5 md:px-5 flex flex-col md:flex-row items-center justify-center gap-2 hover:bg-white/10 transition-all cursor-pointer group focus:outline-none h-full"
            >
              <HeartHandshake className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform shrink-0" />
              <span className="font-sans text-[11px] sm:text-[13px] md:text-[14.5px] lg:text-[16px] font-bold tracking-wider text-white block whitespace-nowrap">
                Admissions
              </span>
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
