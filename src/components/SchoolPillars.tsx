import React from 'react';
import { motion } from 'motion/react';
import LazyImage from './LazyImage';

export default function SchoolPillars() {
  const pillars = [
    {
      num: "01",
      title: "Values",
      description: "We cultivate timeless human values such as honesty, respect, responsibility, and empathy. These are lived every day, guiding children to grow into conscientious individuals who contribute study and leadership to society.",
      image: "https://res.cloudinary.com/dspezarxg/image/upload/v1783752606/IMG_1572.JPG_d8iumm.jpg"
    },
    {
      num: "02",
      title: "Reason to Build Conviction",
      description: "Through inquiry-based learning, open dialogue, and critical thinking, students develop strong convictions rooted in understanding. We empower them with the clarity and confidence to stand by what’s right.",
      image: "https://res.cloudinary.com/dspezarxg/image/upload/v1783514421/School_3_tqbrlz.png"
    },
    {
      num: "03",
      title: "Loving Kindness with Firmness",
      description: "We believe children flourish in an environment of love and respect, balanced with clear expectations. Our approach combines warmth with wisdom to help children grow with inner strength and emotional intelligence.",
      image: "https://res.cloudinary.com/dspezarxg/image/upload/v1783420562/IMG_6581_1_vnbzn9.jpg"
    }
  ];

  return (
    <section 
      id="school-pillars-grid" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-[#FAF9F5] flex flex-col justify-center relative overflow-hidden select-none py-4 sm:py-6 lg:py-4 border-b border-slate-100"
    >
      {/* Editorial linear backdrop decor */}
      <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-slate-200/20 hidden xl:block" />
      <div className="absolute top-0 bottom-0 right-12 w-[1px] bg-slate-200/20 hidden xl:block" />

      <div className="w-full max-w-[90vw] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 z-10 space-y-3 sm:space-y-4 lg:space-y-4">
        
        {/* Editorial Section Header */}
        <div className="space-y-1 text-left border-b border-gray-200/80 pb-2 mb-2 md:mb-3">
          <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl lg:text-[26px] text-gray-950 tracking-tight leading-tight max-w-4xl">
            The Core Pillars of BOMIS
          </h2>
          <p className="font-sans text-xs sm:text-[13px] md:text-sm text-gray-700 font-normal leading-relaxed max-w-none w-full pt-0.5">
            At BOMIS, education is more than academics; it is about nurturing character, conviction, and compassion. Our foundation is built on three powerful pillars that shape every student’s journey:
          </p>
        </div>
    
        {/* Custom 3-Column Editorial Grid (No rounded shadow cards, no AI slop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 lg:gap-x-10 xl:gap-x-14 gap-y-4 md:gap-y-0 md:divide-x md:divide-slate-200/50">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="flex flex-col justify-between space-y-2.5 md:px-4 lg:px-6 xl:px-8 first:pl-0 last:pr-0 group text-left"
            >
              <div className="space-y-2.5">
 
                {/* Modern Editorial Double-Framed Picture Frame with safe padding to prevent ANY cropping */}
                <div className="relative aspect-[16/9] max-h-[160px] sm:max-h-[175px] md:max-h-[185px] w-full bg-white p-1 border border-slate-200 shadow-xs group-hover:shadow-sm transition-shadow duration-500 overflow-hidden rounded-md flex items-center justify-center">
                  <div className="w-full h-full relative bg-white flex items-center justify-center overflow-hidden rounded-sm">
                    <LazyImage 
                      src={pillar.image} 
                      alt={pillar.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-1000 ease-out select-none"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
  
                {/* Title & Description with custom typography styling */}
                <div className="space-y-1">
                  <h3 className="font-serif font-extrabold text-sm sm:text-base lg:text-[17px] text-slate-950 tracking-tight leading-tight group-hover:text-amber-800 transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[12px] md:text-[12.5px] leading-relaxed text-slate-600 font-normal">
                    {pillar.description}
                  </p>
                </div>
 
              </div>
            </motion.div>
          ))}
        </div>
 
      </div>
    </section>
  );
}
