import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';
import { 
  X,
  Maximize2
} from 'lucide-react';

interface ProgramDetail {
  title: string;
  subtitle: string;
  defaultImage: string;
  defaultDetails: string;
  initialGallery: string[];
}

interface CampusProgramPageProps {
  program: ProgramDetail;
  onClose: () => void;
  onSpeak: (text: string) => void;
  screenReaderEnabled: boolean;
}

export default function CampusProgramPage({ 
  program, 
  onClose, 
  onSpeak, 
  screenReaderEnabled 
}: CampusProgramPageProps) {
  const [currentGallery, setCurrentGallery] = useState<string[]>([]);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const storageKeyPrefix = `bomis_program_v16_${program.title.replace(/\s+/g, '_')}`;

  useEffect(() => {
    if (screenReaderEnabled) {
      onSpeak(`Viewing photo gallery.`);
    }

    const savedData = localStorage.getItem(storageKeyPrefix);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.gallery && Array.isArray(parsed.gallery)) {
          setCurrentGallery(parsed.gallery);
        } else {
          setCurrentGallery(program.initialGallery);
        }
      } catch (e) {
        console.error("Error loading program details", e);
        setCurrentGallery(program.initialGallery);
      }
    } else {
      setCurrentGallery(program.initialGallery);
    }
  }, [program]);

  return (
    <div className="w-full min-h-screen bg-[#090A0C] text-white flex flex-col justify-center items-center py-6 sm:py-8 lg:py-12 px-4 sm:px-6 md:px-8 relative overflow-y-auto lg:overflow-hidden select-none">
      
      {/* Subtle orange ambient background glow to match the school color palette */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#EA580C]/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Floating Exit/X Button at the top-right corner with strong hover/tap states */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30">
        <button
          onClick={onClose}
          className="p-3 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 transition-all cursor-pointer focus:outline-none group shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Exit back to Glimpses"
          title="Exit back to Glimpses"
        >
          <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* 10 Pictures Grid - Expansive, centered, beautifully fitted to fill the page without overflowing the viewport */}
      <div className="w-full max-w-[96%] xl:max-w-[1400px] relative z-10 my-auto pt-14 lg:pt-0">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {currentGallery.map((imgUrl, index) => {
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.025, duration: 0.35, ease: "easeOut" }}
                whileHover={{ scale: 1.025 }}
                onClick={() => setLightboxImage(imgUrl)}
                className="relative group aspect-[4/3] sm:aspect-video lg:aspect-[4/3] bg-neutral-900 rounded-lg overflow-hidden border border-white/5 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center justify-center"
              >
                <LazyImage 
                  src={imgUrl} 
                  alt={`Gallery photo ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                
                {/* Minimal overlay on hover */}
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 border border-white/15 text-white text-[10px] font-medium tracking-wide">
                    <Maximize2 className="w-3.5 h-3.5 text-[#EA580C]" />
                    <span>Expand</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Elegant Lightbox Overlay */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xs flex items-center justify-center p-4 select-none"
          >
            {/* Elegant X Button inside Lightbox */}
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white transition-all cursor-pointer focus:outline-none border border-white/10 min-w-[44px] min-h-[44px] flex items-center justify-center"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div 
              initial={{ scale: 0.97, y: 5 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 5 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative max-w-4xl max-h-[85vh] rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-950"
              onClick={(e) => e.stopPropagation()}
            >
              <LazyImage 
                src={lightboxImage} 
                alt="Enlarged View" 
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
