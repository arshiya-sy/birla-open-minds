import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';
import { 
  Play, 
  X, 
  MessageSquare, 
  User, 
  GraduationCap, 
  Heart, 
  Volume2,
  VolumeX,
  Quote
} from 'lucide-react';

interface Testimonial {
  id: string;
  category: 'Parent' | 'Student' | 'Teacher';
  name: string;
  role: string;
  quote: string;
  videoUrl: string;
  thumbnail: string;
  bgGradient: string;
  avatarColor: string;
}

export default function CommunityTestimonials() {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);
  const [muted, setMuted] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 'parent',
      category: 'Parent',
      name: 'Mrs. Vijayashree',
      role: 'Parent of Charvi 9A',
      quote: '“BOMIS isn’t just a school; it’s a nurturing ecosystem. My child has become more confident, expressive, and independent. The personalized attention is outstanding!”',
      videoUrl: 'https://res.cloudinary.com/dspezarxg/video/upload/v1786178509/IMG_4743_jax7et.mov',
      thumbnail: 'https://res.cloudinary.com/dspezarxg/video/upload/v1786178509/IMG_4743_jax7et.jpg',
      bgGradient: 'from-amber-500/10 to-orange-500/10 hover:border-amber-400',
      avatarColor: 'bg-amber-100 text-amber-700 border-amber-200'
    },
    {
      id: 'student',
      category: 'Parent',
      name: 'Mrs. Sanchita',
      role: 'Parent of Tanishi 8A (Sports Captain)',
      quote: '“BOMIS empowered me to explore both coding and theater without compromise. The teachers encourage us to think, question, and apply our learning in the real world.”',
      videoUrl: 'https://res.cloudinary.com/dspezarxg/video/upload/v1786178478/IMG_4744_mexbsp.mov',
      thumbnail: 'https://res.cloudinary.com/dspezarxg/video/upload/v1786178478/IMG_4744_mexbsp.jpg',
      bgGradient: 'from-blue-500/10 to-indigo-500/10 hover:border-blue-400',
      avatarColor: 'bg-blue-100 text-blue-700 border-blue-200'
    },
    {
      id: 'parent-2',
      category: 'Parent',
      name: 'Mrs. Smitasru',
      role: 'Parent of Kiaan Raj 5A',
      quote: '“BOMIS has been instrumental in shaping my daughter\'s character. The blend of academic excellence, sports infrastructure, and focus on practical learning is outstanding.”',
      videoUrl: 'https://res.cloudinary.com/dspezarxg/video/upload/v1786178483/IMG_4742_joyter.mov',
      thumbnail: 'https://res.cloudinary.com/dspezarxg/video/upload/v1786178483/IMG_4742_joyter.jpg',
      bgGradient: 'from-emerald-500/10 to-teal-500/10 hover:border-emerald-400',
      avatarColor: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    }
  ];

  return (
    <section 
      id="bomis-community-testimonials" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-slate-50 flex flex-col justify-center relative border-b border-gray-200 overflow-hidden py-4 sm:py-6 lg:py-6"
    >
      {/* Background Grid Lines Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.05] z-0" 
        style={{ 
          backgroundImage: `
            linear-gradient(to right, #85A2B9 1px, transparent 1px),
            linear-gradient(to bottom, #85A2B9 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px' 
        }}
      />

      {/* Decorative ambient background elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-blue-100/20 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-100/20 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Centered Premium Title */}
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-6 space-y-1">
          <h2 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-slate-950 uppercase tracking-tight">
            Hear from Our Community
          </h2>
          <div className="w-12 h-[3px] bg-[#85A2B9] mx-auto rounded-full" />
        </div>

        {/* 3-Column Testimonial Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 w-full max-w-4xl mx-auto justify-center justify-items-center animate-fade-in">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-xl border border-slate-200/60 p-3 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group shadow-[0_4px_12px_rgba(0,0,0,0.01)] select-none flex flex-col gap-2.5 w-full max-w-[280px] h-full"
            >
              {/* Quote header */}
              <div className="flex items-start justify-between border-b border-gray-100 pb-1.5 min-h-[44px]">
                <div className="space-y-0.5 text-left flex-1 min-w-0 pr-2">
                  <h3 className="font-display font-bold text-xs text-gray-900 pt-0.5 leading-tight truncate sm:whitespace-normal">{test.name}</h3>
                  <p className="text-[9.5px] text-gray-400 font-medium leading-none truncate">{test.role}</p>
                </div>
                <Quote className="w-4 h-4 text-[#85A2B9]/15 shrink-0 mt-0.5" />
              </div>

              {/* Video Play Container */}
              <div 
                onClick={() => setActiveVideo(test)}
                className="w-full aspect-[4/5] max-h-[250px] rounded-lg overflow-hidden relative bg-slate-900 border border-gray-100 shadow-3xs cursor-pointer group/video mt-auto"
              >
                <LazyImage 
                  src={test.thumbnail} 
                  alt={test.name} 
                  className="w-full h-full object-cover object-[center_12%] opacity-85 group-hover/video:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent"></div>

                {/* Play Button Icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 bg-white text-[#85A2B9] rounded-full flex items-center justify-center shadow-md group-hover/video:bg-[#85A2B9] group-hover/video:text-white transition-all duration-300 transform group-hover/video:scale-105">
                    <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom info banner */}
                <div className="absolute bottom-2 right-2.5 text-white text-[8px] font-mono tracking-wider">
                  <span className="text-white/90">Play &rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minimal Interactive Accent Line */}
        <div className="w-full h-[1px] bg-[#85A2B9]/10 mt-4"></div>

      </div>

      {/* LIGHTBOX VIDEO MODAL PLAYER */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6"
          >
            <div className="w-full max-w-[320px] sm:max-w-[350px] bg-gray-950 rounded-2xl border border-white/10 overflow-hidden relative shadow-2xl flex flex-col my-auto">
              
              {/* Modal Header */}
              <div className="flex items-center justify-between p-3 border-b border-white/10 text-white">
                <div className="space-y-0.5 text-left">
                  <h3 className="font-display font-medium text-xs">
                    {activeVideo.name}
                  </h3>
                  <p className="text-[9px] text-gray-400 font-medium">{activeVideo.role}</p>
                </div>
                <button 
                  onClick={() => setActiveVideo(null)}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer focus:outline-none"
                  style={{ touchAction: 'manipulation' }}
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Video Player element */}
              <div className="w-full aspect-[4/5] max-h-[320px] bg-black relative animate-fade-in">
                <video
                  src={activeVideo.videoUrl}
                  className="w-full h-full object-cover object-[center_12%]"
                  controls
                  autoPlay
                  loop
                  muted={muted}
                />

                {/* Mute toggle */}
                <div className="absolute top-3 right-3 z-10">
                  <button
                    onClick={() => setMuted(!muted)}
                    className="p-2 bg-black/60 hover:bg-black/80 rounded-full text-white backdrop-blur-xs transition-all cursor-pointer focus:outline-none border border-white/10"
                  >
                    {muted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
