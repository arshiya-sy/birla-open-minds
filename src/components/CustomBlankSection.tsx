import React from 'react';
import { motion } from 'motion/react';
import { optimizeBackgroundUrl } from '../utils/imageOptimization';

export default function CustomBlankSection() {
  const visionText = "At BOMIS, we believe that academic knowledge is as important as other creative skills for an individual to fit in a fast-moving and developing world. Hence, our vision and mission rely on igniting the spark in every child. Birla Open Minds International School, a centre of academic excellence, addresses the needs of the 21st century by preparing individuals who are highly skilled, career-oriented, economically independent, innovative and sensitive to the economy, society, and environment.";

  const missionText = "Birla Open Minds International School is a unique school community that works in collaboration with students and parents to provide quality education in a positive and supportive environment. The school achieves this goal by creating and implementing a world-class curriculum that ensures that children are healthy, safe, disciplined, engaged, supported, challenged and prepared for the rigours of the current century.";

  return (
    <div 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always flex flex-col bg-[size:auto_100%] lg:bg-[size:100%_auto] bg-center bg-no-repeat overflow-hidden justify-center py-6 sm:py-8 lg:py-6 relative select-none"
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.18)), url('${optimizeBackgroundUrl('https://res.cloudinary.com/dspezarxg/image/upload/v1785409088/IMG_9841_c9usm0.jpg')}')` }}
    >
      <section 
        id="bomis-philosophical-vision" 
        className="w-full max-w-6xl mx-auto z-10 px-6 sm:px-8 md:px-12 flex flex-col items-center justify-center relative overflow-visible"
      >
        {/* Side-by-side elegant cards */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          
          {/* Card 1: Vision (Dark Blue) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col bg-[#112447] rounded-[2rem] p-8 sm:p-10 md:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.5)] border border-white/5 relative overflow-hidden min-h-[320px] sm:min-h-[360px] justify-start text-left space-y-6"
          >
            {/* Header inside the card */}
            <div className="relative z-10">
              <h3 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase tracking-wider">
                VISION
              </h3>
            </div>

            {/* Content Text (Serif elegance, left-aligned) */}
            <div className="relative z-10 flex-1 flex items-start justify-start">
              <p className="font-serif text-[13px] sm:text-[14px] md:text-[15px] lg:text-base text-white/90 leading-[1.7] font-normal text-left max-w-xl">
                {visionText}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Mission (Vibrant Coral/Red) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col bg-[#E94E46] rounded-[2rem] p-8 sm:p-10 md:p-12 shadow-[0_15px_40px_rgba(233,78,70,0.25)] border border-white/10 relative overflow-hidden min-h-[320px] sm:min-h-[360px] justify-start text-left space-y-6"
          >
            {/* Header inside the card */}
            <div className="relative z-10">
              <h3 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase tracking-wider">
                MISSION
              </h3>
            </div>

            {/* Content Text (Serif elegance, left-aligned) */}
            <div className="relative z-10 flex-1 flex items-start justify-start">
              <p className="font-serif text-[13px] sm:text-[14px] md:text-[15px] lg:text-base text-white/95 leading-[1.7] font-normal text-left max-w-xl">
                {missionText}
              </p>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
