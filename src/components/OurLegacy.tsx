import React from 'react';
import { motion } from 'motion/react';
import LazyImage from './LazyImage';

interface CardItem {
  id: string;
  category: string;
  subtitle: string;
  title: string;
  message: string;
  bgImage: string;
  avatar: string;
}

export default function OurLegacy() {
  const cards: CardItem[] = [
    {
      id: 'vice-chairperson',
      category: 'LEADERSHIP',
      subtitle: 'Executive Voices',
      title: 'T.R. Bhanu Prabha',
      message: 'Empowering future-ready global leaders through persistent academic rigor and creative innovation.',
      bgImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786445055/WhatsApp_Image_2026-08-11_at_4.12.37_PM_w7tjrh.jpg',
      avatar: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786445055/WhatsApp_Image_2026-08-11_at_4.12.37_PM_w7tjrh.jpg'
    },
    // {
    //   id: 'principal',
    //   category: 'LEADERSHIP',
    //   subtitle: 'Executive Voices',
    //   title: 'U.P Binoy',
    //   message: 'Nurturing curiosity, character, and community to guide our students towards dynamic global futures.',
    //   bgImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786358060/U.P_Binoy_kdza25.jpg',
    //   avatar: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786358060/U.P_Binoy_kdza25.jpg'
    // }
  ];

  const paragraph1 = "Birla Open Minds International School, KR Puram, is part of the illustrious Birla Education ecosystem, an institution synonymous with excellence, trust, and innovation in education. Our legacy is built on the vision of creating schools that combine academic rigor with creative exploration, Indian values with global perspective, and structure with flexibility.";
  
  const paragraph2 = "Since our inception, we have grown into one of Bangalore’s most sought-after schools, attracting families who value holistic development, progressive teaching methods, and a strong sense of community. Our school is more than just a place of learning, it is a place of belonging, transformation, and lifelong memories.";

  const handleScrollToForm = () => {
    const formElement = document.getElementById('admission-enquiry-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="bomis-legacy-history" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white flex flex-col justify-center relative overflow-hidden py-4 sm:py-6 lg:py-4 border-b border-slate-100"
    >
      <div className="w-full max-w-[90vw] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 z-10 space-y-4 sm:space-y-6">
        
        {/* Narrative & Executive Voices Split Grid (With aligned column headers) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          
          {/* LEFT SIDE: Narrative Paragraphs & Header */}
          <div className="lg:col-span-6 space-y-4 text-left flex flex-col justify-between h-full">
            <div>
              <div className="space-y-1 border-b border-gray-200/80 pb-2">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-[32px] text-gray-950 tracking-tight leading-tight max-w-4xl">
                  Our Legacy &amp; History
                </h2>
                <p className="font-sans text-xs sm:text-sm md:text-base text-[#1E60E2] font-semibold leading-relaxed max-w-5xl pt-0.5">
                  Excellence, trust, and innovation passed down through generations of academic leadership.
                </p>
              </div>

              <div className="space-y-3 pt-3">
                <p className="font-sans text-slate-700 text-xs sm:text-sm md:text-[14px] lg:text-[15px] leading-relaxed font-normal">
                  {paragraph1}
                </p>
                <p className="font-sans text-slate-600 text-xs sm:text-sm md:text-[14px] lg:text-[15px] leading-relaxed font-normal">
                  {paragraph2}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Executive Voices & Header */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1 border-b border-gray-200/80 pb-2">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-[32px] text-gray-950 tracking-tight leading-tight max-w-4xl">
                Executive Voices
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-base text-[#1E60E2] font-semibold leading-relaxed max-w-5xl pt-0.5">
                Messages from Vice Chairperson
              </p>
              {/* <p className="font-sans text-xs sm:text-sm md:text-base text-[#1E60E2] font-semibold leading-relaxed max-w-5xl pt-0.5">
                Messages from Vice Chairperson &amp; Principal
              </p> */}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-md">
              {cards.map((card) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-slate-200 p-2.5 rounded-xl shadow-xs flex flex-col justify-between transition-all duration-300 relative group hover:shadow-md hover:border-blue-300 max-w-xs"
                >
                  <div className="space-y-1.5">
                    {/* Photo with zoom on hover, compact square aspect ratio */}
                    <div className="w-full aspect-square max-h-[140px] sm:max-h-[150px] bg-slate-100 overflow-hidden rounded-lg relative">
                      <LazyImage 
                        src={card.avatar} 
                        alt={card.title} 
                        className={`w-full h-full object-cover group-hover:scale-104 duration-500 transition-transform ${
                          card.id === 'principal' ? 'object-[center_28%]' : 'object-top'
                        }`}
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Quotation text */}
                    <div className="relative text-left pt-0.5">
                      <p className="font-sans text-[11px] sm:text-[11.5px] text-slate-700 leading-snug font-medium italic">
                        "{card.message}"
                      </p>
                    </div>
                  </div>

                  <div className="text-left pt-1.5 mt-1.5 border-t border-slate-100">
                    <h4 className="font-display font-bold text-xs sm:text-[13px] text-slate-950">
                      {card.title}
                    </h4>
                    <span className="text-[9px] font-extrabold text-[#1E60E2] uppercase tracking-wider block mt-0.5">
                      {card.id === 'vice-chairperson' ? 'Vice Chairperson' : 'Principal'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
