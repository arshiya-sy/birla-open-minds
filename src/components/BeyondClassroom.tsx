import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { optimizeImageUrl, getImagePreset } from '../utils/imageOptimization';


interface ActivityCarouselProps {
  images: string[];
  interval?: number;
}

function ActivityCarousel({ images, interval = 3000 }: ActivityCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images, interval]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl bg-slate-100">
      {images.map((src, idx) => (
        <motion.img
          key={`${src}-${idx}`}
          src={optimizeImageUrl(src, { width: getImagePreset('card').defaultWidth })}
          alt="Activity image"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
          initial={{ opacity: idx === 0 ? 1 : 0 }}
          animate={{ opacity: idx === index ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          referrerPolicy="no-referrer"
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none z-10" />
      {/* Tiny indicators at the bottom */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex gap-1 z-20">
        {images.map((_, i) => (
          <div
            key={i}
            className={`w-1 h-1 rounded-full transition-all duration-300 ${
              i === index ? 'bg-orange-500 w-2.5' : 'bg-white/55'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function BeyondClassroom() {
  const activities = [
    { 
      text: 'Visual Arts', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786092966/WhatsApp_Image_2026-08-07_at_2.20.00_PM_l6qw5s.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786092965/WhatsApp_Image_2026-08-07_at_2.20.02_PM_1_lgzc3x.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786092462/WhatsApp_Image_2026-08-07_at_2.04.56_PM_hktb4n.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786092461/WhatsApp_Image_2026-08-07_at_2.04.55_PM_tairz3.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096152/IMG-20260807-WA0003.jpg_un5bns.jpg'
      ]
    },
    { 
      text: 'Co-curricular Activities', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096498/IMG_4129_z1egfi.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096498/IMG_4101_bhfnf2.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096500/IMG_4078_mxxjf4.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096502/IMG_4068_qxponf.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786101605/WhatsApp_Image_2026-08-07_at_4.29.09_PM_1_z8sfqy.jpg'
      ]
    },
    { 
      text: 'Dance & Rhythm', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783752631/IMG_1175repl_m8zra2.png',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1784013531/IMG_1149_hlkcay.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783752588/IMG_1451.JPG_knwzy3.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783752552/IMG_1459.JPG_j0q2h7.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096870/WhatsApp_Image_2026-08-07_at_3.28.37_PM_gikjbo.jpg'
      ]
    },
    { 
      text: 'Instrumental Music', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783752644/IMG_1376_kk1lxh.png',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786098483/IMG_1380_cbnvv3.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783752557/IMG_1366.JPG_masgpk.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786098352/WhatsApp_Image_2026-08-07_at_3.55.34_PM_eswtdw.jpg'
      ]
    },
    { 
      text: 'Professional Sports', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1785409102/IMG_7484_ulwhqi.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1785409102/820E0AD5-B8D2-4077-B0CC-DF1646CD96E9_owdiv5.png',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783489466/Skating_2_dqzpdh.png',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1783489444/Football_1_atoldv.png'
      ]
    },
    { 
      text: 'Yoga & Mindfulness', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1784013532/IMG_1444_dkhjhc.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1784013532/IMG_1431_ume8bb.jpg'
      ]
    },
    { 
      text: 'Martial Arts & Defense', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096868/WhatsApp_Image_2026-08-07_at_3.30.09_PM_xd6xg0.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096870/WhatsApp_Image_2026-08-07_at_3.29.01_PM_icgjsm.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096871/WhatsApp_Image_2026-08-07_at_3.28.28_PM_1_ajiy1p.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096880/WhatsApp_Image_2026-08-07_at_3.29.02_PM_1_jhur4t.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786096870/WhatsApp_Image_2026-08-07_at_3.29.02_PM_yib9t4.jpg'
      ]
    },
    { 
      text: 'TED-style Talks', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097166/WhatsApp_Image_2026-08-07_at_3.35.16_PM_wnzotg.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097168/WhatsApp_Image_2026-08-07_at_3.35.18_PM_i2ovhb.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097166/WhatsApp_Image_2026-08-07_at_3.35.18_PM_1_rxj153.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097166/WhatsApp_Image_2026-08-07_at_3.35.18_PM_3_hczjyf.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097165/WhatsApp_Image_2026-08-07_at_3.35.18_PM_2_m37qkb.jpg'
      ]
    },
    { 
      text: 'Leadership Labs', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786095089/WhatsApp_Image_2026-08-07_at_2.11.17_PM_1_dgger5.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786092964/WhatsApp_Image_2026-08-07_at_2.23.12_PM_dzaniz.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786092963/WhatsApp_Image_2026-08-07_at_2.22.19_PM_hvmq49.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786089482/WhatsApp_Image_2026-08-07_at_1.25.05_PM_q3vdfh.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097357/WhatsApp_Image_2026-08-07_at_3.39.02_PM_tzqoty.jpg'
      ]
    },
    { 
      text: 'Gymnastics', 
      images: [
        'https://res.cloudinary.com/dspezarxg/image/upload/v1781513149/IMG_9614.JPG_jyc2uu.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1781513149/IMG_9616.JPG_ltfxwy.jpg',
        'https://res.cloudinary.com/dspezarxg/image/upload/v1786097542/IMG_9624_wxmwqo.jpg'
      ]
    }
  ];

  return (
    <section 
      id="bomis-beyond-classroom-spaces" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white flex flex-col justify-center relative border-b border-gray-150 py-4 sm:py-6 lg:py-6 overflow-hidden select-none"
    >
      {/* Wave Top Divider */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none -mt-px">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[15px] sm:h-[20px] md:h-[25px] fill-white">
          <path d="M0,0 C240,95 480,120 720,120 C960,120 1200,95 1440,0 L1440,120 L0,120 Z" className="fill-white"></path>
        </svg>
      </div>

      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 right-5 w-80 h-80 bg-orange-100/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-5 w-80 h-80 bg-blue-100/10 rounded-full filter blur-3xl pointer-events-none" />

      {/* Title & Concept Header */}
      <div className="w-full max-w-[95%] xl:max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 z-10 space-y-1 text-left pt-2">
        <h2 className="font-display font-bold text-base sm:text-lg md:text-xl text-slate-950 tracking-tight">
          Beyond the Classroom: Passion Meets Purpose
        </h2>
        <p className="font-sans text-[11px] sm:text-xs text-slate-600 max-w-none leading-relaxed">
          Excellence at BOMIS is not confined to desks and chalkboards. We foster a lively co-curricular culture where physical development, analytical thinking, artistic exploration, and entrepreneurial spirits bloom side by side.
        </p>
      </div>

      {/* Core Grid of Co-curricular Avenues */}
      <div className="w-full max-w-[95%] xl:max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 z-10 my-3 md:my-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3.5 md:gap-4 justify-center">
          {activities.map((activity, idx) => (
            <div
              key={`av-${idx}`}
              className="border border-slate-200 p-1 rounded-xl bg-white shadow-[1px_1px_0px_0px_rgba(2,6,23,0.06)] hover:shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] hover:border-slate-950 transition-all duration-300 flex flex-col justify-between group cursor-default overflow-hidden h-auto max-w-[155px] sm:max-w-[175px] md:max-w-[195px] w-full mx-auto"
            >
              {/* Carousel Container - Aspect ratio changed to 4:3 to save vertical space */}
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg">
                <ActivityCarousel 
                  images={activity.images} 
                  interval={3000} 
                />
                
                {/* Index badge overlaid on top right of the carousel */}
                <div className="absolute top-1 right-1 bg-slate-950/85 backdrop-blur-xs text-white rounded px-1 py-0.5 font-mono text-[6px] sm:text-[7px] font-bold tracking-widest z-10">
                  0{idx + 1}
                </div>
              </div>

              {/* Bottom Card Title - h3 replaced with div to bypass index.css !important sizing */}
              <div className="flex items-center justify-center px-1 py-1 sm:py-1.5">
                <div className="font-sans font-extrabold text-[8.5px] min-[375px]:text-[9px] sm:text-[9.5px] md:text-[10px] lg:text-[10.5px] text-slate-950 group-hover:text-[#E03E1A] tracking-tight text-center leading-tight whitespace-normal break-words w-full px-0.5 transition-colors duration-200">
                  {activity.text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
