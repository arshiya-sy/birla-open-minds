import React from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, Sparkles, Lightbulb, Compass, Palette, Cpu, Laptop, Handshake } from 'lucide-react';
import LazyImage from './LazyImage';

export default function GlobalAndNEP() {
  const nepPillars = [
    {
      title: "Skill-Driven",
      subtitle: "Not Rote-Driven",
      description: "Our classrooms shift the focus from memorization to critical thinking, creativity, communication, and collaboration - empowering learners to question, explore, and innovate.",
      bgColor: "bg-electric",
      textColor: "text-white",
      descColor: "text-white/95",
      rotation: "rotate-[-2deg] md:rotate-[-3deg]",
      stickerBg: "bg-gold",
      stickerBorder: "border-slate-950/15",
      stickerIcon: <Lightbulb className="w-3.5 h-3.5 text-slate-950" />,
      stickerRotation: "rotate-[6deg]"
    },
    {
      title: "Personalized Pathways",
      subtitle: "Foundational to Secondary",
      description: "We follow the NEP's 5+3+3+4 structure, offering age-appropriate experiences from Foundational Stage to Grade 12, with a strong focus on early literacy, numeracy, and life skills.",
      bgColor: "bg-arctic",
      textColor: "text-slate-950",
      descColor: "text-slate-900/95",
      rotation: "rotate-[3deg] md:rotate-[2deg] translate-y-1 md:translate-y-2",
      stickerBg: "bg-daredevil",
      stickerBorder: "border-slate-950/15",
      stickerIcon: <Compass className="w-3.5 h-3.5 text-white" />,
      stickerRotation: "rotate-[-8deg]"
    },
    {
      title: "Multi-Disciplinary",
      subtitle: "Holistic Learning",
      description: "At BOMIS, students experience academic integration with the arts, sports, and STEAM, embracing NEP’s call for a holistic, well-rounded education that caters to all types of learners.",
      bgColor: "bg-daredevil",
      textColor: "text-white",
      descColor: "text-white/95",
      rotation: "rotate-[-1deg] md:rotate-[-2deg]",
      stickerBg: "bg-arctic",
      stickerBorder: "border-slate-950/15",
      stickerIcon: <Palette className="w-3.5 h-3.5 text-slate-950" />,
      stickerRotation: "rotate-[12deg]"
    },
    {
      title: "Choice-Based Learning",
      subtitle: "Vocational Exploration",
      description: "From coding and robotics to performing arts, we offer students the freedom to explore their interests early on, helping them make informed choices in senior grades.",
      bgColor: "bg-royal",
      textColor: "text-slate-950",
      descColor: "text-slate-900/95",
      rotation: "rotate-[2deg] md:rotate-[3deg] translate-y-1 md:translate-y-2",
      stickerBg: "bg-gold",
      stickerBorder: "border-slate-950/15",
      stickerIcon: <Cpu className="w-3.5 h-3.5 text-slate-950" />,
      stickerRotation: "rotate-[-4deg]"
    },
    {
      title: "Technology-Enabled",
      subtitle: "Future-Ready Learning",
      description: "Blended learning, digital assessments, and interactive tools ensure students are AI-aware, tech-savvy, and future-ready - just as NEP 2020 envisions.",
      bgColor: "bg-mint",
      textColor: "text-slate-950",
      descColor: "text-slate-900/95",
      rotation: "rotate-[-3deg] md:rotate-[-1deg]",
      stickerBg: "bg-electric",
      stickerBorder: "border-slate-950/15",
      stickerIcon: <Laptop className="w-3.5 h-3.5 text-white" />,
      stickerRotation: "rotate-[15deg]"
    },
    {
      title: "Values & Well-Being",
      subtitle: "Character Building",
      description: "Our values-based education model nurtures empathy, emotional resilience, and civic responsibility, aligning with NEP’s vision of character-building alongside academics.",
      bgColor: "bg-electric",
      textColor: "text-white",
      descColor: "text-white/95",
      rotation: "rotate-[3deg] md:rotate-[1deg] translate-y-1",
      stickerBg: "bg-daredevil",
      stickerBorder: "border-slate-950/15",
      stickerIcon: <Handshake className="w-3.5 h-3.5 text-white" />,
      stickerRotation: "rotate-[-6deg]"
    }
  ];

  return (
    <div className="w-full flex flex-col">
      {/* SECTION 1: Dual Excellence Pathway Hero block */}
      <section 
        id="bomis-global-cbse" 
        className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white flex flex-col justify-center relative px-4 sm:px-8 md:px-12 lg:px-16 border-b border-gray-100 overflow-hidden select-none py-4 sm:py-6 lg:py-4"
      >
        {/* Elegant Background Image with gradient overlays for maximum text legibility */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <LazyImage 
            src="https://res.cloudinary.com/dspezarxg/image/upload/v1784198790/IMG_1982.JPG_izae9z.jpg" 
            alt="School Campus Background" 
            className="w-full h-full object-cover opacity-45"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/55 to-white/75" />
        </div>

        <div className="w-full max-w-[90vw] mx-auto z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            
            {/* LEFT COLUMN */}
            <div className="flex flex-col space-y-4 sm:space-y-6">
              
              {/* Display Headline */}
              <div className="space-y-2">
                <h2 className="font-sans font-black text-xl sm:text-2xl md:text-3xl lg:text-[38px] tracking-tight leading-[1.15] text-gray-950">
                  A Perfect Blend <br />
                  of CBSE Excellence & <br />
                  Global Perspective.
                </h2>
              </div>
 
              {/* Floating Tilted Outline Squares */}
              <div className="flex items-center gap-3 sm:gap-4 py-1">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 aspect-square shrink-0 rounded-2xl border-2 border-gray-150 rotate-[-8deg] bg-white/50 shadow-3xs transition-transform duration-300 hover:rotate-0 overflow-hidden">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1786088666/WhatsApp_Image_2026-08-07_at_1.13.22_PM_wftbaf.jpg"
                    alt="CBSE Learning Activity"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 aspect-square shrink-0 rounded-2xl border-2 border-gray-150 rotate-[6deg] bg-white/50 shadow-3xs transition-transform duration-300 hover:rotate-0 overflow-hidden">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1784200007/WhatsApp_Image_2026-07-16_at_4.36.04_PM_1_iilyiz.jpg"
                    alt="CBSE Interactive Class"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 aspect-square shrink-0 rounded-2xl border-2 border-gray-150 rotate-[-4deg] bg-white/50 shadow-3xs transition-transform duration-300 hover:rotate-0 overflow-hidden">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1784200906/WhatsApp_Image_2026-07-16_at_4.39.47_PM_gvs9c8.jpg"
                    alt="CBSE Innovation"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Bottom Left Profile Row - replacing avatar with CBSE logo */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-150">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border-2 border-gray-250 shadow-sm flex items-center justify-center overflow-hidden p-1.5 shrink-0">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1783507688/383672e0ba1561c8e56c934f227c6049_tf2nlz.png"
                    alt="CBSE Logo"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-sans font-extrabold text-gray-900 text-sm sm:text-base leading-tight">CBSE Affiliated</span>
                  <span className="font-sans text-xs text-slate-500 font-medium leading-normal">Central Board of Secondary Education</span>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col justify-start pt-0">
              
              {/* Top Paragraph Description */}
              <div className="text-left space-y-3">
                <p className="font-sans text-sm sm:text-base md:text-[17px] leading-relaxed text-gray-950 font-bold">
                  At BOMIS, we offer the best of both worlds: the academic strength and discipline of the CBSE curriculum, combined with international exposure that prepares students for a global future.
                </p>
                <p className="font-sans text-xs sm:text-sm md:text-[15px] leading-relaxed text-gray-700 font-normal">
                  Our students benefit from a structured, rigorous learning path that builds strong foundations in core subjects, while also engaging with global best practices, cross-cultural experiences, and 21st-century skills. Throughout their journey, we ensure they remain deeply rooted in Indian values, traditions, and ethics - developing into confident, compassionate, and culturally aware global citizens.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Dynamic NEP 2020 Key Pillars Card Grid */}
      <section 
        id="bomis-nep-pillars" 
        className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white py-4 sm:py-6 lg:py-4 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-gray-100 overflow-hidden flex flex-col justify-center select-none"
      >
        <div className="w-full max-w-[94vw] mx-auto z-10">
          {/* Header */}
          <div className="text-left space-y-1.5 max-w-full select-none mb-2 sm:mb-3 lg:mb-2">
            <h2 className="font-display text-lg sm:text-xl md:text-2xl lg:text-[26px] text-gray-950 font-black tracking-tight leading-snug">
              BOMIS & NEP 2020: Redefining Education for a New India
            </h2>
            <p className="font-sans text-xs sm:text-[12.5px] md:text-sm text-[#E03E1A] font-medium max-w-none w-full leading-relaxed">
              At Birla Open Minds International School, Bangalore, we don’t just follow NEP 2020 - we bring it to life. The National Education Policy 2020 envisions a learner-centric, flexible, and skills-driven education system and that’s exactly what we’ve been building for years. We are proud to be one of the frontrunners in implementing NEP 2020, nurturing students who are not just academically strong, but emotionally intelligent, creatively confident, and globally competitive.
            </p>
          </div>

          {/* Cards Grid - styling matching screenshot with generous rounded corners and organic touch */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-3 xl:gap-4 pt-1 pb-1 max-w-full mx-auto justify-items-stretch select-none">
            {nepPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="relative group w-full max-w-none"
              >
                {/* Playful Sticker Badge on Top */}
                <div className={`absolute -top-2.5 right-3 w-6 h-6 lg:w-5.5 lg:h-5.5 rounded-full border-2 ${pillar.stickerBorder} ${pillar.stickerBg} flex items-center justify-center text-xs lg:text-[10px] shadow-md z-20 ${pillar.stickerRotation} transform group-hover:scale-110 group-hover:rotate-0 transition-all duration-300`}>
                  <span>{pillar.stickerIcon}</span>
                </div>

                <div 
                  className={`p-2.5 sm:p-3 lg:p-2 xl:p-2.5 pt-3 sm:pt-3.5 lg:pt-2.5 xl:pt-3 pb-2.5 sm:pb-3 lg:pb-2 xl:pb-2.5 rounded-xl border-2 border-slate-900/10 shadow-sm flex flex-col justify-between text-left h-full transition-all duration-300 group-hover:-translate-y-1 ${pillar.bgColor} ${pillar.rotation}`}
                >
                  <div className="space-y-1 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Title & Subtitle */}
                      <div className="space-y-0.5">
                        <h3 className={`font-sans font-black text-[11px] sm:text-[11.5px] lg:text-[11px] xl:text-[12px] tracking-tight leading-none uppercase ${pillar.textColor}`}>
                          {pillar.title}
                        </h3>
                        <p className={`font-sans text-[7px] sm:text-[7.5px] lg:text-[7px] xl:text-[8px] font-black tracking-wider uppercase opacity-90 ${pillar.textColor}`}>
                          {pillar.subtitle}
                        </p>
                      </div>

                      {/* Dashed Separator */}
                      <div className="w-full h-[1px] bg-current opacity-20 my-1.5 lg:my-1 border-t border-dashed" />

                      {/* Description */}
                      <p className={`font-sans text-[9px] sm:text-[9.5px] lg:text-[9px] xl:text-[10px] lg:leading-normal xl:leading-relaxed font-normal ${pillar.descColor}`}>
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: NEP 2020 Final Quote Section */}
      <section 
        id="bomis-nep-quote" 
        className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always relative py-6 px-4 sm:px-6 md:px-12 lg:px-16 border-b border-gray-100 overflow-hidden flex flex-col justify-center items-center text-center select-none"
      >
        {/* Background Image with full opacity and no blue overlay shadow */}
        <div className="absolute inset-0 z-0">
          <LazyImage 
            src="https://res.cloudinary.com/dspezarxg/image/upload/v1786435076/WhatsApp_Image_2026-08-11_at_1.27.44_PM_ddwgw4.jpg" 
            alt="BOMIS Classroom" 
            className="w-full h-full object-cover object-center opacity-100"
            referrerPolicy="no-referrer"
          />
          {/* Subtle dark vignette to ensure readability of white text */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="w-full max-w-[92%] xl:max-w-[1400px] mx-auto z-10 flex flex-col items-center px-4 text-center my-auto">
          <h2 className="font-sans font-black text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white tracking-tight leading-snug max-w-4xl mx-auto text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] [hyphens:none] break-keep">
            NEP 2020 is not a distant reform at BOMIS, it’s the reality of every classroom, every project and every child’s journey.
          </h2>

          <div className="flex justify-center items-center gap-3 pt-4 sm:pt-5 drop-shadow-md">
            <span className="w-10 h-[2px] bg-[#E03E1A]" />
            <span className="text-xs sm:text-sm font-mono font-black tracking-widest uppercase text-white">
              The Birla Open Minds Philosophy
            </span>
            <span className="w-10 h-[2px] bg-[#E03E1A]" />
          </div>
        </div>
      </section>
    </div>
  );
}
