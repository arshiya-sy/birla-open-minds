import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Camera,
  Maximize2
} from 'lucide-react';

interface PhotoItem {
  id: number;
  url: string;
  title: string;
  description: string;
  position?: string;
}

const galleryPhotos: PhotoItem[] = [
  {
    id: 1,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786178437/WhatsApp_Image_2026-08-08_at_2.04.34_PM_wwt7xx.jpg',
    title: 'Interactive Smartboard Classroom Learning',
    description: 'Students engaging in dynamic, visually interactive lessons with digital smartboards that foster deep understanding and active participation.'
  },
  {
    id: 2,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786178436/WhatsApp_Image_2026-08-08_at_2.05.15_PM_r736vo.jpg',
    title: 'Primary Grade Creative Expression',
    description: 'Young learners participating in hands-on craftwork and creative visual lessons designed to build fine motor skills and artistic curiosity.'
  },
  {
    id: 4,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786178439/WhatsApp_Image_2026-08-08_at_2.07.33_PM_sxwgqk.jpg',
    title: 'Outdoor Sports & Physical Development',
    description: 'Comprehensive physical training and athletic coaching build teamwork, personal fitness, and high sportsmanship standards.'
  },
  {
    id: 5,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786178443/IMG_2392_tcyorl.jpg',
    title: 'Integrated Science & Tech Exploration',
    description: 'Students exploring modern tech tools, scientific observations, and logic-based classroom experiments.'
  },
  {
    id: 6,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786096498/IMG_4101_bhfnf2.jpg',
    title: 'Co-curricular Arts & Assembly Activities',
    description: 'Expressive activities and visual representation projects allowing children to express their perspectives visually and dynamically.'
  },
  {
    id: 7,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1784200155/copy_of_whatsapp_image_2026-07-16_at_43604_pm_lv2ptm.jpg',
    title: 'Value-driven School Assemblies',
    description: 'Gatherings that bring the student body together to celebrate accomplishments, perform values-based skits, and hear from leaders.'
  },
  {
    id: 8,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1783752594/IMG_7022.JPG_j61yyk.jpg',
    title: 'Student Assembly Performance Presentations',
    description: 'Active learning, student speech assemblies, and performance showcases that build core public communication confidence.'
  },
  {
    id: 9,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1784198798/IMG_2037.JPG_ol998s.jpg',
    title: 'Primary Grade Exploration Corners',
    description: 'Nurturing initial sensory, cognitive, and collaborative milestones in young minds using specialized activity tools.'
  },
  {
    id: 10,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1784198805/IMG_2050.JPG_sz8a3t.jpg',
    title: 'Creative Hands-on Craft Sessions',
    description: 'Guided fine-art, model building, and multi-craft projects encouraging visual exploration and project-based growth.'
  },
  {
    id: 11,
    url: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786187498/IMG_4063_yhdphj.jpg',
    title: 'Collaborative Group Discussions',
    description: 'Students working together on collaborative classroom projects, sharing ideas and building peer-to-peer critical thinking skills.'
  }
];

export default function ActivitiesGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  return (
    <section 
      id="bomis-activities-gallery" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-[#F8FAFC] border-b border-gray-200 py-4 sm:py-6 lg:py-6 flex flex-col justify-center select-none overflow-hidden relative"
    >
      {/* Dynamic Grid Background Deco */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 sm:space-y-6">
        
        {/* Elegant Minimalist Header */}
        <div className="text-center relative max-w-3xl mx-auto">
          <h2 className="font-sans font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight">
            Campus Life Gallery
          </h2>
        </div>

        {/* 2x5 Grid - 5 pictures in a line on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 md:gap-5 pt-1">
          {galleryPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.015 }}
              onClick={() => setActiveIndex(index)}
              className="group cursor-pointer relative aspect-[1.5] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300"
            >
              {/* Image with Referrer Policy and Zoom on Hover */}
              <LazyImage
                imageSize="card"
                src={photo.url}
                alt={photo.title}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${photo.position || 'object-center'}`}
                referrerPolicy="no-referrer"
              />

            </motion.div>
          ))}
        </div>

      </div>

      {/* Expanded Lightbox Modal Overlay with Left/Right carousel support */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 bg-slate-950/92 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <button 
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/35 transition-all text-white flex items-center justify-center border border-white/20 z-55 cursor-pointer focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Carousel navigation controls */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all text-white flex items-center justify-center border border-white/15 z-55 cursor-pointer focus:outline-none"
              aria-label="Previous Glimpse"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 transition-all text-white flex items-center justify-center border border-white/15 z-55 cursor-pointer focus:outline-none"
              aria-label="Next Glimpse"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Modal Image Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-900/10 relative flex flex-col z-52 text-left"
            >
              {/* Image frame */}
              <div className="w-full aspect-[4/3] sm:aspect-[1.5] bg-slate-100 relative">
                <LazyImage
                  imageSize="card"
                  src={galleryPhotos[activeIndex].url}
                  alt={galleryPhotos[activeIndex].title}
                  className={`w-full h-full object-cover ${galleryPhotos[activeIndex].position || 'object-center'}`}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Informative text bar */}
              <div className="p-6 sm:p-8 bg-white space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded uppercase border border-orange-100">
                  <span>Photo {activeIndex + 1} of {galleryPhotos.length}</span>
                </div>
                <h3 className="font-sans font-black text-lg sm:text-xl md:text-2xl text-slate-900 tracking-tight leading-tight">
                  {galleryPhotos[activeIndex].title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-normal">
                  {galleryPhotos[activeIndex].description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
