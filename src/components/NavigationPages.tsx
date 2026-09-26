import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import chalkboardBg from '../assets/images/green_chalkboard_bg_1786697494020.webp';
import LazyImage from './LazyImage';
import { 
  ArrowLeft, Calendar, MapPin, Phone, Mail, Award, CheckCircle, Clock, 
  BookOpen, GraduationCap, ShieldAlert, Dumbbell, Palette, Users, 
  ChevronRight, HelpCircle, Heart, DollarSign, Download, Trophy, FileText, Briefcase,
  Linkedin, Twitter, Globe, X
} from 'lucide-react';

interface NavigationPagesProps {
  sectionKey: string;
  onClose: () => void;
  onOpenModal: (type: 'calendar' | 'careers' | 'store' | 'donate' | 'tour' | 'contact' | 'search' | 'virtual-tour') => void;
}

// Public path to the single, official Mandatory Disclosure PDF (contains links to all
// individual statutory certificates). This file does not exist yet.
// TODO: Add final Mandatory Disclosure PDF when provided by school.
// Once available, simply drop it at: public/documents/mandatory-disclosure.pdf
// No further code changes are needed — the button below will start working automatically.
const MANDATORY_DISCLOSURE_PDF = '/documents/mandatory-disclosure.pdf';

const HorizontalChalkboardBackground = ({ sectionIdx }: { sectionIdx: number }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Base Deep Green Chalkboard Color */}
      <div className="absolute inset-0 bg-[#1E4835]" />

      {/* High-Resolution Horizontal Chalkboard Texture Image with Dust & Vignette */}
      <LazyImage 
        src={chalkboardBg}
        alt="Green Chalkboard Classroom Background"
        className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-screen"
      />

      {/* Dark Vignette & Chalk Smudge Overlay */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#133526]/40 to-[#0A1F16]/80" />

      {/* SVG Hand-Drawn Chalk Illustrations (Lightbulb, Pencil, Paper Plane with Dotted Trail, Chalk Box) */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="chalkDustGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Chalk Lightbulb (Left side, matching reference) */}
        <g 
          className="chalk-lightbulb"
          stroke="#FFFFFF" 
          strokeWidth="3.2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          opacity="0.88"
          filter="url(#chalkDustGlow)"
        >
          {/* Bulb Outline */}
          <path d="M 120 280 C 80 240 80 180 120 140 C 160 100 220 100 260 140 C 300 180 300 240 260 280 C 245 295 240 315 240 335 L 140 335 C 140 315 135 295 120 280 Z" strokeDasharray="300" />
          {/* Inner Filament Loop */}
          <path d="M 170 335 L 170 230 C 170 205 180 195 190 195 C 200 195 210 205 210 230 L 210 335" strokeWidth="2.5" />
          <path d="M 170 240 Q 190 220 210 240" strokeWidth="2" />
          {/* Screw Base */}
          <line x1="145" y1="348" x2="235" y2="348" strokeWidth="3" />
          <line x1="150" y1="360" x2="230" y2="360" strokeWidth="3" />
          <line x1="160" y1="372" x2="220" y2="372" strokeWidth="3" />
          <path d="M 175 372 C 175 385 205 385 205 372" strokeWidth="2.5" />
          {/* Idea Glow Rays */}
          <line x1="190" y1="70" x2="190" y2="40" strokeWidth="2.5" />
          <line x1="280" y1="95" x2="305" y2="70" strokeWidth="2.5" />
          <line x1="325" y1="180" x2="355" y2="180" strokeWidth="2.5" />
          <line x1="100" y1="95" x2="75" y2="70" strokeWidth="2.5" />
          <line x1="55" y1="180" x2="25" y2="180" strokeWidth="2.5" />
        </g>

        {/* 2. Chalk Pencil (Top Right, matching reference) */}
        <g 
          className="chalk-pencil"
          stroke="#FFFFFF" 
          strokeWidth="3.2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          opacity="0.88"
          transform="translate(1180, 50) rotate(28)"
          filter="url(#chalkDustGlow)"
        >
          {/* Pencil Body */}
          <polygon points="0,0 28,-14 28,140 0,154" fill="none" strokeWidth="3" />
          <polygon points="28,-14 56,0 56,154 28,140" fill="none" strokeWidth="3" />
          <line x1="28" y1="-14" x2="28" y2="140" strokeWidth="2.5" />
          {/* Sharpened Wood & Graphite Tip */}
          <polygon points="0,0 28,-50 56,0" fill="none" strokeWidth="3" />
          <polygon points="14,-25 28,-50 42,-25" fill="#FFFFFF" opacity="0.6" strokeWidth="2" />
          {/* Eraser & Metal Ferrule */}
          <line x1="0" y1="125" x2="56" y2="125" strokeWidth="2.5" />
          <line x1="0" y1="135" x2="56" y2="135" strokeWidth="2.5" />
          <path d="M 0 154 Q 28 175 56 154" strokeWidth="3" />
          {/* Hand-drawn chalk underline accent */}
          <path d="M -30 180 Q 30 170 90 190" strokeWidth="2.5" />
        </g>

        {/* 3. Paper Airplane with Curved Dotted Flight Trail (Bottom Left, matching reference) */}
        <g 
          className="chalk-paper-plane"
          opacity="0.9"
          filter="url(#chalkDustGlow)"
        >
          {/* Dotted / Dashed Curving Flight Path */}
          <path 
            d="M 50 780 C 90 730 150 700 220 730 C 290 760 360 740 320 670 C 290 620 200 620 180 660 C 160 700 200 740 260 720 C 310 700 370 610 400 560" 
            stroke="#FFFFFF" 
            strokeWidth="2.8" 
            strokeDasharray="9 7" 
            strokeLinecap="round" 
            fill="none" 
          />
          {/* Origami Paper Airplane Wings */}
          <g transform="translate(370, 520) rotate(-22)">
            <polygon points="0,0 90,-45 40,65" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinejoin="round" />
            <line x1="0" y1="0" x2="40" y2="65" stroke="#FFFFFF" strokeWidth="3" />
            <polygon points="0,0 90,-45 65,-25" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="0,0 40,65 25,35" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        </g>
      </svg>

      {/* Natural Solid Wooden Frame along all 4 Outer Edges (Matching Reference Image) */}
      <div className="absolute inset-0 border-[10px] sm:border-[14px] md:border-[18px] border-[#C89666] shadow-[inset_0_4px_16px_rgba(0,0,0,0.7),0_10px_30px_rgba(0,0,0,0.8)] pointer-events-none" />
      {/* Inner Frame Golden Bevel Highlight */}
      <div className="absolute inset-[10px] sm:inset-[14px] md:inset-[18px] border border-[#E9C496]/40 pointer-events-none" />
    </div>
  );
};

function FacultyAndStaffPage({ sectionKey }: { sectionKey: string }) {
  // Page-wise manual scroll layout without auto-jump scripts

  const teamSections = [
    {
      sectionId: "management",
      title: "The BOMIS Team",
      description: "Management",
      members: [
        {
          name: "T.R. Bhanu Prabha",
          role: "Vice Chairperson",
          roleColor: "text-[#EF4444]",
          degrees: "Visionary Leader",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786445055/WhatsApp_Image_2026-08-11_at_4.12.37_PM_w7tjrh.jpg",
          bio: "Empowering future-ready global leaders through persistent academic rigor, values, and creative innovation."
        },
        {
          name: "VM Krishnamurthy",
          role: "Managing Director",
          roleColor: "text-[#3B82F6]",
          degrees: "Executive Leadership",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786445070/WhatsApp_Image_2026-08-11_at_4.12.37_PM_1_hbb6sc.jpg",
          bio: "Steering administrative and operational excellence, ensuring holistic development and future-ready educational infrastructure."
        }
      ]
    },
    {
      sectionId: "administration",
      title: "Administration",
      description: "Experienced academic leaders and coordinators directing daily school operations, academic quality, and school standards.",
      members: [
        {
          name: "U. P. Binoy",
          role: "Principal",
          roleColor: "text-[#EF4444]",
          degrees: "M.A., B.Ed. (English), Certified Trainer – DoPT, Govt. of India",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358060/U.P_Binoy_kdza25.jpg",
          bio: "Brings years of experience in education and leadership, with a strong focus on helping students and teachers grow."
        },
        {
          name: "Satyarekha R",
          role: "Sr. Academic Coordinator",
          roleColor: "text-[#10B981]",
          degrees: "B.Tech (Industrial Biotechnology), M.Tech (Biotechnology)",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358044/IMG_9777_ebpbdc.jpg",
          bio: "Believes in creating meaningful learning experiences while supporting teachers and students to achieve their best."
        },
        {
          name: "Kaviya R",
          role: "Sr. Academic Coordinator",
          roleColor: "text-[#3B82F6]",
          degrees: "B.Tech, M.Tech (Information Technology)",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358047/Kaviya_R_ukye7z.jpg",
          bio: "Passionate about making learning more engaging through technology, thoughtful planning, and strong academic support."
        }
      ]
    },
    {
      sectionId: "highschool",
      title: "High School Faculty (Senior Employees & HODs)",
      description: "Senior educators and Heads of Departments directing subject mastery, board preparation, and advanced academic rigor.",
      members: [
        {
          name: "Pramila Shamraj",
          role: "Facilitator & SME – English",
          roleColor: "text-[#EC4899]",
          degrees: "M.A., B.Ed., TESOL, Ph.D. (Ongoing)",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786445595/IMG_9704_ldre7c.jpg",
          bio: "Helps students become confident communicators by making English learning enjoyable, simple, and meaningful."
        },
        {
          name: "Neethu Vinod Kumar",
          role: "PGT – Chemistry",
          roleColor: "text-[#EF4444]",
          degrees: "M.Sc. Chemistry, B.Ed., M.Ed. (Pursuing), CSIR-JRF-NET, GATE",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358058/Neethu_Vinod_Kumar_ro4n8o.jpg",
          bio: "Makes Science interesting by connecting classroom concepts with real-life experiences and encouraging students to ask questions."
        },
        {
          name: "Rahul Anthony Raj J",
          role: "Mathematics Teacher",
          roleColor: "text-[#10B981]",
          degrees: "M.Sc. Mathematics, B.Ed. Mathematics & Physical Science",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358050/Rahul_Anthony_Raj_oawxwm.jpg",
          bio: "Helps students enjoy Mathematics by making concepts easy to understand and encouraging them to think and solve problems confidently."
        },
        {
          name: "Nanjundeshwara R",
          role: "PGT – Kannada",
          roleColor: "text-[#8B5CF6]",
          degrees: "M.A., B.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358055/Nanjundeshwara_R_koys4h.jpg",
          bio: "Encourages students to discover the beauty of Kannada through language, literature, creativity, and everyday learning."
        },
        {
          name: "Chandana A",
          role: "Teacher – Physics & Mathematics",
          roleColor: "text-[#10B981]",
          degrees: "B.Sc. Physics, Mathematics & Computers, B.Ed., M.Sc. Physics (Pursuing)",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358052/Chandana._A_yxwro0.jpg",
          bio: "Makes learning interactive and relatable while helping students build strong concepts and confidence in Physics and Mathematics."
        },
        {
          name: "Priya S",
          role: "English Facilitator",
          roleColor: "text-[#EC4899]",
          degrees: "M.A., B.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358034/Priya_s_ivrmvn.jpg",
          bio: "Encourages students to express themselves confidently while developing a genuine interest in reading, writing, and English."
        }
      ]
    },
    {
      sectionId: "middleschool",
      title: "Middle School Faculty",
      description: "Subject matter experts shaping analytical reasoning, linguistic mastery, and science exploration.",
      members: [
        {
          name: "Amreen Saba",
          role: "Hindi Facilitator & SME",
          roleColor: "text-[#8B5CF6]",
          degrees: "DPTT, B.A., B.Ed. – Hindi & English Pedagogy",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786445728/Amreen_Saba_ygnweu.jpg",
          bio: "Makes Hindi learning lively and engaging through stories, literature, creativity, and meaningful classroom experiences."
        },
        {
          name: "Kousalya Prasad",
          role: "Facilitator – Kannada",
          roleColor: "text-[#8B5CF6]",
          degrees: "B.A. Kannada",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358068/Kousalya_Prasad_urgidj.jpg",
          bio: "Helps students connect with Kannada through stories, activities, conversations, and a love for the language."
        },
        {
          name: "Punita Rawat",
          role: "Hindi Facilitator",
          roleColor: "text-[#3B82F6]",
          degrees: "B.A. Hindi, M.A. English, B.Ed. Hindi",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358051/Punita_Rawat_zjewmz.jpg",
          bio: "Creates a friendly classroom where students can learn Hindi confidently through stories, conversations, and creative activities."
        },
        {
          name: "Navya P V",
          role: "Social Science Facilitator & SME",
          roleColor: "text-[#EF4444]",
          degrees: "M.A. Development Economics, B.A. Economics, B.Ed., DCA",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786554889/WhatsApp_Image_2026-08-12_at_10.42.26_PM_1_mlwlsc.jpg",
          bio: "Connects Social Science with everyday life, helping students understand concepts through activities and real-world examples."
        },
        {
          name: "Monalisa Pallai",
          role: "PRT – Social Science",
          roleColor: "text-[#8B5CF6]",
          degrees: "PG Economics, B.Ed., D.El.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358036/Monalisa_Pallai_dkmskn.jpg",
          bio: "Creates a welcoming classroom where students feel comfortable asking questions, sharing ideas, and learning together."
        }
      ]
    },
    {
      sectionId: "primaryschool",
      title: "Primary School Faculty",
      description: "Dedicated teachers building strong numeracy, literacy, and scientific inquiry skills in primary years.",
      members: [
        {
          name: "Jancy Prabha N",
          role: "Primary English Facilitator",
          roleColor: "text-[#EF4444]",
          degrees: "B.A., B.Ed., PG Diploma in Pre & Primary Teacher Training",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358060/Jancy_Prabha._N_mzp8si.jpg",
          bio: "Helps young learners find their voice by building confidence, communication skills, and a love for English."
        },
        {
          name: "Babita Yadav",
          role: "PRT – Science",
          roleColor: "text-[#10B981]",
          degrees: "B.Com, B.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358055/Babita_Yadav_xlujik.jpg",
          bio: "Makes Science fun and easy to explore through hands-on activities, questions, and examples from everyday life."
        },
        {
          name: "Mary Pariyanka P.",
          role: "Facilitator – Kannada & Mathematics",
          roleColor: "text-[#EC4899]",
          degrees: "UG in Mathematics",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358048/Mary_Pariyanka_P_dafcvu.jpg",
          bio: "Helps children build strong foundations in language and numeracy through fun, interactive, and engaging activities."
        },
        {
          name: "Archana P V",
          role: "Facilitator – Mathematics",
          roleColor: "text-[#3B82F6]",
          degrees: "M.Sc. Chemistry, B.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358057/Archana_PV_azri6k.jpg",
          bio: "Makes Mathematics easier to understand by connecting concepts with activities and situations children see around them."
        },
        {
          name: "Priya Singh",
          role: "Hindi Facilitator",
          roleColor: "text-[#3B82F6]",
          degrees: "M.Com., B.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358060/Priya_Singh_c7g1xj.jpg",
          bio: "Encourages children to learn with confidence while developing kindness, creativity, independence, and a positive attitude towards learning."
        }
      ]
    },
    {
      sectionId: "preprimary",
      title: "Pre-Primary Faculty",
      description: "Nurturing early childhood educators building strong foundations through play, stories, and activities.",
      members: [
        {
          name: "Usha Kiran S",
          role: "Pre-Primary Facilitator",
          roleColor: "text-[#EF4444]",
          degrees: "B.A. English Literature, Diploma in Montessori, PG Diploma in Pre-Primary",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358045/Usha_Kiran_S_okfr0g.jpg",
          bio: "Creates a warm and happy classroom where little learners can explore, play, ask questions, and grow with confidence."
        },
        {
          name: "Rose Mary",
          role: "Facilitator – Pre-Primary",
          roleColor: "text-[#10B981]",
          degrees: "B.Com.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358055/Rose_Mary_obc1n6.jpg",
          bio: "Helps young children learn through play, stories, creativity, and a caring classroom environment."
        },
        {
          name: "Madhulata Kumari",
          role: "Facilitator – Pre-Primary",
          roleColor: "text-[#8B5CF6]",
          degrees: "M.Com. (Accounts)",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358036/Madhulata_Kumari_aob4gr.jpg",
          bio: "Makes early learning joyful through play, stories, creative activities, and plenty of opportunities for children to explore."
        },
        {
          name: "B. Mary Aswini",
          role: "Facilitator – Pre-Primary",
          roleColor: "text-[#EC4899]",
          degrees: "B.Sc. Chemistry, B.Ed.",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358045/B._Mary_Aswini_n2su2u.jpg",
          bio: "Creates a fun and nurturing space where children learn through play, stories, music, and creative activities."
        },
        {
          name: "Prasanthi Gogula",
          role: "Pre-Primary Teacher",
          roleColor: "text-[#3B82F6]",
          degrees: "B.Sc. Computers, NTT Certified",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786697056/WhatsApp_Image_2026-08-14_at_2.11.10_PM_1_itlmkz.jpg",
          bio: "Makes learning fun and engaging through stories, activities, and playful experiences that help children build strong foundations."
        }
      ]
    },
    {
      sectionId: "extracurricular",
      title: "Specialist & Co-Curricular Faculty",
      description: "Professional coaches and instructors training student wellness, physical conditioning, artistic expression, and literacy.",
      members: [
        {
          name: "Rakshith S",
          role: "Dance Facilitator",
          roleColor: "text-[#EC4899]",
          degrees: "Masters in Performing Arts",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786358037/Rakshith_S_fcsnzb.jpg",
          bio: "Encourages children to express themselves through dance while building confidence, creativity, discipline, and a love for culture."
        },
        {
          name: "G. Rati Devi",
          role: "Physical Education Teacher",
          roleColor: "text-[#3B82F6]",
          degrees: "Master’s in Physical Education (Games & Sports)",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786554888/WhatsApp_Image_2026-08-12_at_10.42.26_PM_gnoy46.jpg",
          bio: "Encourages children to stay active, work as a team, and discover the joy of sports and fitness."
        },
        {
          name: "Thrivikram KV",
          role: "PE Teacher",
          roleColor: "text-[#EF4444]",
          degrees: "Yoga & Sports Certifications",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786555348/WhatsApp_Image_2026-08-12_at_10.51.48_PM_geonbb.jpg",
          bio: "Helps children build confidence, discipline, and teamwork through yoga, sports, and physical activities."
        },
        {
          name: "Hyacinth Michael",
          role: "Librarian – Life Skills & Public Speaking",
          roleColor: "text-[#10B981]",
          degrees: "Bachelor of Computer Applications",
          image: "https://res.cloudinary.com/dspezarxg/image/upload/v1786448090/Hyancith_hn11zm.jpg",
          bio: "Encourages children to read, express themselves confidently, and develop important life skills along the way."
        }
      ]
    }
  ];

  return (
    <div className="space-y-0 text-center bg-[#0B0C10] text-white min-h-screen snappy-scroll-parent">
      {/* Page-wise Sequential Department Landing Page Sections */}
      <div className="w-full">
        {teamSections.map((sect, sectIdx) => (
          <section 
            key={sect.sectionId} 
            id={sect.sectionId} 
            className="relative w-full py-4 sm:py-5 lg:py-4 px-3 sm:px-6 md:px-8 lg:px-10 bg-[#0B0C10] border-b border-stone-800/80 flex flex-col justify-center items-center snappy-section snap-start snap-always min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] scroll-mt-0 overflow-hidden"
          >
            {/* Authentic Horizontal Green Chalkboard Background matching reference image */}
            <HorizontalChalkboardBackground sectionIdx={sectIdx} />

            <div className="relative z-10 max-w-[1600px] mx-auto space-y-2 sm:space-y-2.5 md:space-y-3 w-full flex flex-col items-center justify-center">
              {/* Section Header */}
              <div className="max-w-3xl mx-auto text-center space-y-0.5 shrink-0">
                <h3 className="font-display font-black text-lg sm:text-xl md:text-2xl lg:text-[26px] text-white uppercase tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] leading-tight">
                  {sect.title}
                </h3>
                <div className="w-14 h-1 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 mx-auto rounded-full my-1 shadow-[0_0_14px_rgba(251,191,36,0.9)]" />
                {sect.description && (
                  <p className="text-xs sm:text-[12.5px] font-medium text-stone-200 uppercase tracking-wider max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {sect.description}
                  </p>
                )}
              </div>

              {/* Dynamic Center-aligned Layout */}
              {(() => {
                const count = sect.members.length;
                let cardWidthClass = "w-full max-w-[280px] sm:w-[calc(50%-0.75rem)] sm:max-w-none lg:w-[calc(25%-0.75rem)] lg:max-w-[275px]";
                let gapClass = "gap-2.5 sm:gap-3.5";
                let imgSizeClass = "w-16 h-16 sm:w-18 sm:h-18";
                
                if (count === 6) {
                  cardWidthClass = "w-full max-w-[260px] sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.5rem)] lg:w-[calc(16.666%-0.4rem)] lg:max-w-[215px] xl:max-w-[235px] 2xl:max-w-[245px]";
                  gapClass = "gap-2 sm:gap-2 lg:gap-1.5 xl:gap-2.5 2xl:gap-3";
                  imgSizeClass = "w-13 h-13 sm:w-15 sm:h-15 xl:w-16 xl:h-16 2xl:w-18 2xl:h-18";
                } else if (count === 5) {
                  cardWidthClass = "w-full max-w-[270px] sm:w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.6rem)] lg:w-[calc(20%-0.5rem)] lg:max-w-[245px] xl:max-w-[265px]";
                  gapClass = "gap-2 sm:gap-2.5 lg:gap-2 xl:gap-2.5 2xl:gap-3.5";
                  imgSizeClass = "w-15 h-15 sm:w-16 sm:h-16 xl:w-18 xl:h-18 2xl:w-20 2xl:h-20";
                } else if (count === 4) {
                  cardWidthClass = "w-full max-w-[280px] sm:w-[calc(50%-0.6rem)] lg:w-[calc(25%-0.6rem)] lg:max-w-[270px] xl:max-w-[290px]";
                  gapClass = "gap-2.5 sm:gap-3 lg:gap-3 xl:gap-4";
                  imgSizeClass = "w-16 h-16 sm:w-18 sm:h-18 xl:w-20 xl:h-20";
                } else if (count === 3) {
                  cardWidthClass = "w-full max-w-[300px] sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-0.75rem)] lg:max-w-[310px] xl:max-w-[330px]";
                  gapClass = "gap-3 sm:gap-4 lg:gap-5";
                  imgSizeClass = "w-18 h-18 sm:w-20 sm:h-20 xl:w-22 xl:h-22";
                } else if (count === 2) {
                  cardWidthClass = "w-full max-w-[330px] sm:w-[calc(50%-1rem)] lg:max-w-[340px] xl:max-w-[370px]";
                  gapClass = "gap-3.5 sm:gap-5 lg:gap-6";
                  imgSizeClass = "w-20 h-20 sm:w-22 sm:h-22 xl:w-26 xl:h-26";
                }

                return (
                  <div className={`flex flex-wrap lg:flex-nowrap justify-center ${gapClass} max-w-[1600px] mx-auto w-full items-stretch px-1 sm:px-3`}>
                    {sect.members.map((teacher, memberIdx) => (
                      <div 
                        key={memberIdx} 
                        className={`${cardWidthClass} relative z-10 overflow-hidden bg-[#0e271c]/85 sm:bg-[#123124]/90 backdrop-blur-md border border-white/25 hover:border-amber-300/90 rounded-xl ${count >= 6 ? 'p-1.5 sm:p-2 xl:p-2.5' : count === 5 ? 'p-2 sm:p-2.5 xl:p-3' : 'p-2.5 sm:p-3.5'} shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_25px_60px_rgba(251,191,36,0.3)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group justify-between space-y-1`}
                      >
                        {/* Top part: Image + Typographic details */}
                        <div className="flex flex-col items-center text-center space-y-1 w-full">
                          {/* Perfect Round Circle Image */}
                          <div className={`relative ${imgSizeClass} rounded-full overflow-hidden bg-stone-900 ring-2 ring-amber-300/70 group-hover:ring-amber-200 transition-all duration-300 shadow-xl shrink-0`}>
                            <LazyImage
                              src={teacher.image}
                              alt={teacher.name}
                              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                                teacher.name.includes("Binoy") ? 'object-[center_28%]' : 'object-top'
                              }`}
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Typographic details */}
                          <div className="space-y-0.5 w-full">
                            <h5 className="font-display font-bold text-white text-[11px] sm:text-xs xl:text-[13px] leading-tight drop-shadow-md">
                              {teacher.name}
                            </h5>
                            <span className="text-[9px] sm:text-[9.5px] xl:text-[10px] 2xl:text-[10.5px] font-extrabold tracking-wider uppercase text-amber-300 block drop-shadow-sm leading-tight">
                              {teacher.role}
                            </span>
                            <span className="text-[8.5px] sm:text-[9px] xl:text-[9.5px] font-medium text-stone-200 block uppercase tracking-wide leading-tight line-clamp-2">
                              {teacher.degrees}
                            </span>
                          </div>
                        </div>

                        {/* Bottom part: Bio description */}
                        <p className="text-[8.5px] sm:text-[9px] xl:text-[9.5px] 2xl:text-[10px] text-stone-100/95 w-full leading-tight font-normal pt-1 border-t border-white/20 drop-shadow-sm line-clamp-3">
                          {teacher.bio}
                        </p>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function NavigationPages({ sectionKey, onClose, onOpenModal }: NavigationPagesProps) {
  const [successMsg, setSuccessMsg] = useState(false);
  const [feedback, setFeedback] = useState({ name: '', email: '', phone: '', grade: 'K1', message: '' });
  const [activeTeacherPage, setActiveTeacherPage] = useState(1);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct email content for direct sending
    const subject = `Admission Message/Inquiry - ${feedback.name}`;
    const body = `Parent's Name: ${feedback.name}\nKid's Grade Selection: ${feedback.grade}\nContact Number: ${feedback.phone}\nEmail Address: ${feedback.email}\nMessage: ${feedback.message}`;
    const mailtoUrl = `mailto:admissions.krpuram@birlaopenminds.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open mail client
    window.location.href = mailtoUrl;

    setSuccessMsg(true);
    setFeedback({ name: '', email: '', phone: '', grade: 'Elementary (Grades 1-5)', message: '' });
    setTimeout(() => setSuccessMsg(false), 5000);
  };

  // Helper to extract category & page title from sectionKey (e.g. "About - Why LCS?")
  const [category, title] = sectionKey.includes(' - ') ? sectionKey.split(' - ') : ['', sectionKey];

  // Specific content mapping to render different high-quality components based on the link
  const renderPageContent = () => {
    switch (sectionKey) {
      // ==================== ABOUT CHANNEL ====================
      case 'About - Why Birla Open Minds?':
      case 'About - Why LCS?':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-gray-950 uppercase tracking-tight">
                  The Birla Open Minds Distinction
                </h3>
                <p className="text-gray-650 leading-relaxed font-light font-sans">
                  Birla Open Minds International School K R Puram, Bengaluru has been revolutionising education for students across the country. Our focus is to provide academic rigor, experiential child-led learning paths, and modern global citizenship, backed by more than a decade of rich Educational heritage.
                </p>
                <div className="space-y-4">
                  {[
                    { subtitle: 'Exceptional Academics', text: 'Innovative research-based syllabus integrated with CBSE & global benchmarking standards.' },
                    { subtitle: 'Low Student-Teacher Ratio', text: 'Personalized attention with small class sizes and excellent mentor support.' },
                    { subtitle: '100% University Placement', text: 'Our graduates transition to premium universities and global design institutes.' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-sans font-bold text-sm text-gray-900">{item.subtitle}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed font-light">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-150">
                <LazyImage 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800" 
                  alt="Students smiling inside classroom" 
                  className="w-full h-80 object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Quote Block */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center italic text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
              "Enrolling our children here was the best decision we made. They are not simply studying science and math; they are experiencing cooperative, project-led learning under mentors who truly guide as active, dedicated partners."
              <span className="block mt-4 text-xs font-bold uppercase tracking-wider text-orange-600 font-sans not-italic">
                — The Hegde Family (Bengaluru)
              </span>
            </div>
          </div>
        );

      case 'About - Mission and Vision':
        return (
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight">
                Our Vision & Mission
              </h3>
              <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                Guiding young minds to realize their maximum potential through a progressive, globally integrated curriculum.
              </p>
            </div>

            {/* Vision and Mission Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-[#FEFDF9] to-[#FFFDF5] border border-orange-100 p-8 rounded-2xl space-y-4 shadow-xs relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-orange-50 rounded-full opacity-50 blur-xl"></div>
                <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center font-sans font-bold text-lg">
                  01
                </div>
                <h4 className="font-display font-extrabold text-xl text-gray-900 uppercase tracking-tight">
                  Our Vision
                </h4>
                <p className="text-gray-650 text-sm leading-relaxed font-light">
                  To become a leading global center of learning that fosters future-ready, compassionate leaders who are equipped with the intellectual rigor, creative competence, and moral courage to positively shape our world.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#F5F9FC] to-[#F1F6FA] border border-blue-100 p-8 rounded-2xl space-y-4 shadow-xs relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-blue-50 rounded-full opacity-50 blur-xl"></div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-sans font-bold text-lg">
                  02
                </div>
                <h4 className="font-display font-extrabold text-xl text-gray-900 uppercase tracking-tight">
                  Our Mission
                </h4>
                <p className="text-gray-650 text-sm leading-relaxed font-light">
                  To deliver a modern, learner-centric, and experiential education. We strive to provide a safe, nurturing, and high-fidelity environment where collaborative curiosity, critical thinking, environmental stewardship, and design-led solutions flourish.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="space-y-6">
              <h4 className="font-display font-extrabold text-lg text-gray-900 uppercase tracking-tight text-center">
                Our Core Pillars & Values
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: "Compassion", desc: "Developing empathy, kindness, and respect for other perspectives and cultures." },
                  { value: "Rigor", desc: "Ensuring deep academic inquiry, high standards of execution, and critical analysis." },
                  { value: "Innovation", desc: "Encouraging playful curiosity, design-led thinking, and scientific creativity." },
                  { value: "Integrity", desc: "Cultivating honesty, strong ethical frameworks, and accountability in actions." }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-xl border border-gray-150 shadow-2xs space-y-2 text-center md:text-left">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mx-auto md:mx-0"></div>
                    <h5 className="font-sans font-bold text-sm text-gray-900">{item.value}</h5>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'About - Testimonials and Reviews':
        return (
          <div className="space-y-12">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              Parent, Alumni & Mentor Sentiments
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  quote: "Sports and wellness clubs taught my son positive leadership and mental stamina. The coaches here are superb motivators.", 
                  author: "Mr. Rajeev Kumar, Middle School Parent", 
                  role: "K R Puram Resident",
                  tags: ["Sports & Health", "Character"]
                },
                { 
                  quote: "Thanks to the early years exploratory program, our daughter has developed marvelous vocabulary and logical reasoning way ahead of her age.", 
                  author: "Mrs. Megha Sharma, Early Years Parent", 
                  role: "Alumni Class of 2018",
                  tags: ["Early Years", "K-5 Foundations"]
                },
                { 
                  quote: "The interactive projects and focus on profile building saved my child so much hassle during college applications. Highly recommended!", 
                  author: "Dr. Ananya Rao, High School Parent", 
                  role: "Co-founding Director, BioTech Innovators",
                  tags: ["Profile Prep", "High School"]
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between space-y-4">
                  <p className="text-sm text-gray-650 italic leading-relaxed">"{item.quote}"</p>
                  <div className="border-t border-gray-100 pt-3 flex flex-col">
                    <span className="font-bold text-xs text-slate-900">{item.author}</span>
                    <span className="text-[10px] text-gray-400 font-medium">{item.role}</span>
                    <div className="flex gap-1.5 mt-2.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[9px] bg-slate-50 text-orange-600 font-extrabold px-2 py-0.5 rounded border border-slate-100 uppercase tracking-widest">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick interactive sentiment submit */}
            <div className="bg-slate-950 text-white rounded-2xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-md">
              <div className="md:col-span-7 space-y-2">
                <h4 className="font-sans font-bold text-lg text-white">Share Your Birla Open Minds Experience</h4>
                <p className="text-xs text-slate-300 font-light leading-relaxed">Are you a current family or proud alumni? Help prospective Bengaluru parents understand the impact of our progressive academic community.</p>
              </div>
              <div className="md:col-span-5 flex justify-end">
                <button 
                  onClick={() => alert("Thank you! Review submission is currently enabled for verified Parent Portals. Please log in to complete your submission.")}
                  className="px-6 py-3 bg-white text-gray-950 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-neutral-50 transition-colors focus:outline-none"
                >
                  Submit Parent Review
                </button>
              </div>
            </div>
          </div>
        );

      case 'About - Our Community':
        return (
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight">
                Our School Community
              </h3>
              <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                At Birla Open Minds, we believe that education is a collective journey. We are a thriving ecosystem of passionate mentors, engaged parents, vibrant students, and inspiring partners.
              </p>
            </div>

            {/* Three key pillars of the community */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Collaborative Parents",
                  description: "Our active Parent-Teacher Association (PTA) ensures close alignment between learning at school and support at home. Weekly check-ins, workshops, and joint sports events keep us connected.",
                  icon: Users,
                  color: "text-orange-600 bg-orange-50"
                },
                {
                  title: "Vibrant Student Councils",
                  description: "Our young leaders organize events, head student-led clubs, and initiate sustainability projects, fostering a highly dynamic campus atmosphere where every voice counts.",
                  icon: GraduationCap,
                  color: "text-blue-600 bg-blue-50"
                },
                {
                  title: "Global Alumni Networks",
                  description: "Our graduates pursue careers in major colleges globally, often returning to mentor younger cohorts, host career camps, and provide industrial exposure.",
                  icon: Award,
                  color: "text-emerald-600 bg-emerald-50"
                }
              ].map((pill, idx) => {
                const IconComponent = pill.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-150 rounded-2xl p-6 space-y-4 shadow-3xs flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${pill.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h4 className="font-sans font-extrabold text-gray-900 text-sm">{pill.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-light">{pill.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Community Engagement Stats */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { label: "Happy Families", value: "1,200+" },
                { label: "Active School Clubs", value: "18+" },
                { label: "Community Service Hours", value: "5,000+" },
                { label: "Global University Partners", value: "45+" }
              ].map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-2xl sm:text-3xl font-display font-black text-gray-950">{stat.value}</p>
                  <p className="text-xs text-gray-400 font-sans uppercase font-bold tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'About - Faculty & Staff':
      case 'About - Faculty & Staff Overview':
      case 'About - Management':
      case 'About - Administration':
      case 'About - High School Faculty':
      case 'About - Middle School Faculty':
      case 'About - Primary School Faculty':
      case 'About - Pre-Primary Faculty':
      case 'About - Specialist & Co-Curricular Faculty':
      case 'About - Specialist Faculty':
        return <FacultyAndStaffPage sectionKey={sectionKey} />;

      case 'About - Blog':
        return (
          <div className="space-y-8">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              Insights & Stories from Birla Open Minds
            </h3>
            <p className="text-gray-650 text-sm md:text-base leading-relaxed text-center max-w-2xl mx-auto font-light">
              Explore educational guides, athletics records, and academic highlights published weekly by our administration.
            </p>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 text-center max-w-2xl mx-auto space-y-4 py-12">
              <BookOpen className="w-8 h-8 text-orange-600 mx-auto" />
              <h4 className="font-sans font-bold text-gray-900 text-base">Interact with the Blog Panel Below</h4>
              <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                We have also fully prepared and embedded our interactive, customizable Article Hub further down! Feel free to scroll directly to the Blog listings or explore other pages.
              </p>
              <button 
                onClick={() => {
                  document.getElementById('lcs-blog-section')?.scrollIntoView({ behavior: 'smooth' });
                  onClose();
                }}
                className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors"
              >
                Go directly to Blog panel
              </button>
            </div>
          </div>
        );

      case 'About - Mandatory Disclosure':
        return (
          <div className="space-y-8 max-w-3xl mx-auto text-center font-sans">
            <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light">
              As required by regulatory guidelines, Birla Open Minds International School (BOMIS)
              publishes its Mandatory Disclosure document below, along with the school's statutory
              registration, recognition, and safety certificates.
            </p>
            <div className="flex justify-center pt-4">
              <a
                href={MANDATORY_DISCLOSURE_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all focus:outline-none cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Mandatory Disclosure</span>
              </a>
            </div>
          </div>
        );

      case 'About - Careers':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 border border-slate-100 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Join our faculty</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Invest Your Talent under Birla Edutech
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                  Educators at Birla Open Minds don't just instruct; they guide. If you are a certified educator holding a deep passion for modern integrated child-led teaching, we invite you to explore active openings for the upcoming academic cohort.
                </p>
                <div className="space-y-2 text-xs text-gray-600 font-medium">
                  <p>✔ Comprehensive health wellness coverage and allowances.</p>
                  <p>✔ Ward tuition fee concessions and school benefits.</p>
                  <p>✔ Regular national and international training workshops.</p>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-500">Active Openings</h4>
                <div className="space-y-3">
                  {[
                    { role: "Middle School Science Educator", type: "Full-Time (M.Sc. / B.Ed. preferred)" },
                    { role: "Primary Stage Assistant Mentor", type: "Full-Time (Early childhood degrees)" },
                    { role: "Executive Robotics & AI Club Mentor", type: "Full-Time (C.S. / Tech majors)" }
                  ].map((job, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-gray-150 flex justify-between items-center hover:shadow-xs transition-shadow">
                      <div>
                        <h5 className="font-sans font-bold text-gray-900 text-xs md:text-sm">{job.role}</h5>
                        <span className="text-[10px] text-gray-400 font-medium">{job.type}</span>
                      </div>
                      <button 
                        onClick={() => onOpenModal('careers')}
                        className="px-3.5 py-1.5 bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg hover:bg-orange-700 transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      // ==================== ADMISSIONS CHANNEL ====================
      case 'Admissions - Admissions':
        return (
          <div className="space-y-12">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              Simple Enrollment Procedures
            </h3>
            
            {/* Step Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Submit Inquiry", text: "Submit a simple web inquiry detailing your children's grades and schooling history." },
                { step: "02", title: "Campus Walkthrough", text: "Schedule a personalized physical walk-through of state-of-the-art lockers, labs & playfields." },
                { step: "03", title: "Student Interaction", text: "Conduct a basic child-focused assessment and conversation to ensure customized support." },
                { step: "04", title: "Seat Confirmation", text: "Post document evaluations, pay the admissions fees to secure prioritized grade placement." }
              ].map((step, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-150 transition-all hover:bg-slate-50 relative group">
                  <span className="absolute top-4 right-4 text-3xl font-display font-bold text-slate-100 group-hover:text-slate-200 transition-colors select-none">{step.step}</span>
                  <div className="space-y-2 pt-4">
                    <h4 className="font-sans font-bold text-gray-900 text-base">{step.title}</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4">
              <button 
                onClick={() => onOpenModal('tour')}
                className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
              >
                Inquire & Book Campus Visit
              </button>
            </div>
          </div>
        );

      case 'Admissions - Contact Admissions':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Info Desk */}
              <div className="md:col-span-5 space-y-6 bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-2xl font-sans">
                <h4 className="font-sans font-bold text-gray-950 text-lg border-b border-gray-200/50 pb-2 font-display uppercase tracking-wider">Direct Directory</h4>
                <div className="space-y-4 text-xs md:text-sm text-gray-650 font-medium">
                  <div className="space-y-0.5">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest block">Admissions Desk Email</span>
                    <a href="mailto:admissions.krpuram@birlaopenminds.com" className="text-blue-900 font-bold hover:underline">admissions.krpuram@birlaopenminds.com</a>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest block">Admissions Phone Line</span>
                    <a href="tel:+918105466633" className="text-gray-950 font-bold hover:text-blue-900">+91 81054 66633</a>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest block">Office Hours</span>
                    <p className="text-gray-950 font-semibold leading-relaxed">Monday – Saturday: 8:30 AM – 4:30 PM</p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest block">Address</span>
                    <p className="text-gray-950 font-semibold leading-relaxed">
                      No. 50/1, Hebron Enclave Road, Kithagnur Main Road, Margondanahalli, Bengaluru, Karnataka 560036
                    </p>
                  </div>
                </div>
              </div>

              {/* Instant message contact sheet */}
              <div className="md:col-span-7 bg-white border border-gray-150 p-6 md:p-8 rounded-2xl shadow-xs">
                <h4 className="font-sans font-bold text-gray-950 text-lg mb-4">Send a Message to Admissions</h4>
                {successMsg ? (
                  <div className="p-6 bg-blue-50 border border-blue-100 text-blue-800 rounded-xl text-center space-y-2">
                    <CheckCircle className="w-8 h-8 text-blue-600 mx-auto" />
                    <p className="text-sm font-bold">Inquiry Transmitted Successfully</p>
                    <p className="text-xs text-blue-700/80">Thank you! Your enquiry has been formatted and routed directly to <strong className="font-semibold text-blue-900">admissions.krpuram@birlaopenminds.com</strong>. We will get in touch with you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Parent's Name</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Parent's Name" 
                          value={feedback.name}
                          onChange={(e) => setFeedback({...feedback, name: e.target.value})}
                          className="w-full border border-gray-250 p-3 rounded-lg text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Mail Address</label>
                        <input 
                          type="email" 
                          required
                          placeholder="parent@domain.com" 
                          value={feedback.email}
                          onChange={(e) => setFeedback({...feedback, email: e.target.value})}
                          className="w-full border border-gray-250 p-3 rounded-lg text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Contact Number</label>
                        <input 
                          type="tel" 
                          required
                          placeholder="+91 99999-99999" 
                          value={feedback.phone}
                          onChange={(e) => setFeedback({...feedback, phone: e.target.value})}
                          className="w-full border border-gray-250 p-3 rounded-lg text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Kids Grade Selection Option</label>
                        <select 
                          value={feedback.grade}
                          onChange={(e) => setFeedback({...feedback, grade: e.target.value})}
                          className="w-full border border-gray-250 p-3 rounded-lg text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 bg-white"
                        >
                          <option value="K1">K1</option>
                          <option value="K2">K2</option>
                          <option value="Grade 1">Grade 1</option>
                          <option value="Grade 2">Grade 2</option>
                          <option value="Grade 3">Grade 3</option>
                          <option value="Grade 4">Grade 4</option>
                          <option value="Grade 5">Grade 5</option>
                          <option value="Grade 6">Grade 6</option>
                          <option value="Grade 7">Grade 7</option>
                          <option value="Grade 8">Grade 8</option>
                          <option value="Grade 9">Grade 9</option>
                          <option value="Grade 10">Grade 10</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Message</label>
                      <textarea 
                        required
                        placeholder="Additional details, questions, or message..." 
                        rows={3}
                        value={feedback.message}
                        onChange={(e) => setFeedback({...feedback, message: e.target.value})}
                        className="w-full border border-gray-250 p-3 rounded-lg text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 resize-none"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button 
                        type="submit" 
                        className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer w-full sm:w-auto"
                      >
                        Send Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>

            </div>
          </div>
        );

      case 'Admissions - Tuition':
        return (
          <div className="space-y-12">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              Tuition Schedule & Fee Clearances
            </h3>
            
            {/* Table structure as requested for tuition transparency */}
            <div className="overflow-x-auto rounded-2xl border border-gray-150 shadow-xs bg-white">
              <table className="w-full text-left font-sans text-sm md:text-base border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-150 text-[10px] uppercase font-extrabold tracking-widest text-black">
                    <th className="p-4 md:p-5">Grade Level Category</th>
                    <th className="p-4 md:p-5">Annual Tuition</th>
                    <th className="p-4 md:p-5">Quarterly Installment</th>
                    <th className="p-4 md:p-5">Sibling Concession</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs md:text-sm text-gray-700">
                  {[
                    { grade: "Early Years (Pre-K to K2)", annual: "₹1,85,000", monthly: "₹46,250", discount: "5% concession" },
                    { grade: "Elementary (Grades 1-5)", annual: "₹2,10,000", monthly: "₹52,500", discount: "5% concession" },
                    { grade: "Middle School (Grades 6-8)", annual: "₹2,35,000", monthly: "₹58,750", discount: "10% concession" },
                    { grade: "Senior High (Grades 9-12)", annual: "₹2,65,000", monthly: "₹66,250", discount: "10% concession" }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="p-4 md:p-5 font-bold text-gray-905">{row.grade}</td>
                      <td className="p-4 md:p-5 font-semibold text-orange-600">{row.annual}</td>
                      <td className="p-4 md:p-5 text-gray-500">{row.monthly}</td>
                      <td className="p-4 md:p-5 text-slate-600 font-medium">{row.discount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Inclusions note */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-2 text-xs md:text-sm text-gray-650 leading-relaxed max-w-3xl mx-auto">
              <span className="font-extrabold text-black block">Included with Tuition:</span>
              <p>All digital resource materials, STEM laboratory tools, playfield access, smart classroom modules, and on-premises nurse care. No hidden development charges apply for registered students.</p>
            </div>
          </div>
        );

      case 'Admissions - Scholarships':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  <span>Excellence Scholarships</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Merit & Co-Curricular Scholarship Programs
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light">
                  Birla Open Minds International School is pleased to offer excellence scholarships resources, designed to appreciate and support students who show phenomenal academic results, athletic supremacy, or outstanding creative arts mastery.
                </p>
                
                <div className="space-y-3">
                  {[
                    { title: "Academic Board Achievers", text: "Waiver benefits provided to top-scoring board applicants based on interactions." },
                    { title: "Elite Sports Prodigy Awards", text: "Special reductions for state-level or national players in tennis, basketball, chess, or track." }
                  ].map((sch, i) => (
                    <div key={i} className="flex gap-2 bg-white border border-gray-150 p-4 rounded-xl shadow-3xs">
                      <CheckCircle className="w-5 h-5 text-orange-600 shrink-0 select-none" />
                      <div>
                        <h4 className="font-bold text-xs uppercase text-gray-900">{sch.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mt-1 font-light">{sch.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 space-y-4 font-sans">
                <h4 className="font-sans font-bold text-gray-900 font-display uppercase tracking-tight">How to Apply:</h4>
                <div className="space-y-3 text-xs text-gray-650">
                  <p className="flex gap-2">
                    <span className="bg-orange-600 text-white w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold font-display">1</span>
                    <span>Download and fill the scholarship application dossier.</span>
                  </p>
                  <p className="flex gap-2">
                    <span className="bg-orange-600 text-white w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold font-display">2</span>
                    <span>Submit your student portfolio showing academic or athletic honors certificates.</span>
                  </p>
                  <p className="flex gap-2">
                    <span className="bg-orange-600 text-white w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold font-display">3</span>
                    <span>Attend the interactive offline assessment session with the evaluation board.</span>
                  </p>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <button 
                    onClick={() => alert("Redirecting to scholarship criteria booklet files. For active updates, contact admissions via our helpline.")}
                    className="w-full py-3 bg-black hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Download Scholarship Guidance Booklet
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Admissions - Schedule a Tour':
        return (
          <div className="space-y-8">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              Inquire & Experience Our Campus Firsthand
            </h3>
            <p className="text-gray-650 text-sm md:text-base leading-relaxed text-center max-w-2xl mx-auto font-light">
              Walk our beautiful Bengaluru corridors, inspect smart digital classrooms, and see our laboratories alongside an Admissions Coordinator.
            </p>
            <div className="bg-gray-55 border border-gray-100 rounded-2xl p-6 text-center max-w-2xl mx-auto space-y-4 py-12">
              <Calendar className="w-8 h-8 text-orange-600 mx-auto" />
              <h4 className="font-sans font-bold text-gray-900 text-base">Utilize the Booking Terminal Below</h4>
              <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                Our beautiful interactive scheduling widget is embedded at the very bottom of the page! Tap below to jump directly to the slot booking terminal.
              </p>
              <button 
                onClick={() => {
                  document.getElementById('schedule-campus-tour-section')?.scrollIntoView({ behavior: 'smooth' });
                  onClose();
                }}
                className="px-5 py-2.5 bg-orange-600 hover:bg-orange-705 text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
              >
                Go directly to Booking terminal
              </button>
            </div>
          </div>
        );

      // ==================== ACADEMICS CHANNEL ====================
      case 'Academics - Academics':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight">
                  Academic Philosophy & Curriculum
                </h3>
                
                <p className="text-gray-800 text-sm md:text-base leading-relaxed font-medium">
                  By blending global teaching practices with NEP’s visionary framework, BOMIS is shaping a new generation of learners who are curious, confident, and courageous - ready to lead India and the world.
                </p>

                <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="font-sans font-bold text-sm text-gray-900">
                    Our Approach: The 5E Model for Lifelong Learning
                  </h4>
                  <p className="text-xs text-gray-650 leading-relaxed font-normal">
                    At BOMIS, we follow the globally acclaimed 5E Model: <span className="font-bold text-orange-600">Engage, Explore, Explain, Elaborate, Evaluate</span> - to spark curiosity and foster meaningful learning.
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    This student-centred approach encourages children to ask questions, investigate ideas, think critically, and connect knowledge to real-world situations. Through hands-on experiences and reflective learning, we nurture not just academic growth but a lifelong love for learning.
                  </p>
                </div>

                <div className="space-y-3 bg-orange-50/35 p-5 sm:p-6 rounded-2xl border border-orange-100/60">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-700 block">
                    Beyond the Classroom: Passion Meets Purpose
                  </span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { text: 'Visual Arts', color: 'bg-[#85A2B9]/5 text-[#85A2B9] border border-[#85A2B9]/15' },
                      { text: 'Theatre', color: 'bg-[#EA580C]/5 text-[#EA580C] border border-[#EA580C]/15' },
                      { text: 'Dance', color: 'bg-[#85A2B9]/5 text-[#85A2B9] border border-[#85A2B9]/15' },
                      { text: 'Music', color: 'bg-[#EA580C]/5 text-[#EA580C] border border-[#EA580C]/15' },
                      { text: 'Sports', color: 'bg-[#85A2B9]/5 text-[#85A2B9] border border-[#85A2B9]/15' },
                      { text: 'Yoga', color: 'bg-[#EA580C]/5 text-[#EA580C] border border-[#EA580C]/15' },
                      { text: 'Martial Arts', color: 'bg-[#85A2B9]/5 text-[#85A2B9] border border-[#85A2B9]/15' },
                      { text: 'TED-style talks', color: 'bg-[#EA580C]/5 text-[#EA580C] border border-[#EA580C]/15' },
                      { text: 'Leadership Labs', color: 'bg-[#85A2B9]/5 text-[#85A2B9] border border-[#85A2B9]/15' },
                      { text: 'Entrepreneurship Clubs', color: 'bg-[#EA580C]/5 text-[#EA580C] border border-[#EA580C]/15' }
                    ].map((activity, idx) => (
                      <span
                        key={`nav-act-${idx}`}
                        className={`${activity.color} px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold shadow-2xs select-none`}
                      >
                        {activity.text}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md">
                <LazyImage 
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800" 
                  alt="High quality science labs" 
                  className="w-full h-[450px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        );

      case 'Academics - Elementary (K-5)':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-md md:order-last">
                <LazyImage 
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800" 
                  alt="Elementary classroom learning activities" 
                  className="w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Grades K-5 Curriculum</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Igniting Early Discovery in Kids
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                  Our K-5 program provides elementary students with a safe, joyous, and academically rigorous framework. We utilize classic sensory teaching materials, theme-based spelling lessons, and mental math approaches to foster lifetime educational curiosity.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 font-medium font-sans">
                  <p>✔ Concept-oriented Singapore mathematics.</p>
                  <p>✔ Active physical coordination games.</p>
                  <p>✔ Music, performing arts and sensory drawing.</p>
                  <p>✔ Weekly STEM exploration club tasks.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Academics - Middle (6-8)':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-md">
                <LazyImage 
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800" 
                  alt="Middle school students classroom writing" 
                  className="w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Grades 6-8 Curriculum</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Navigating Years of Critical Pacing
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                  Middle school curriculum focuses on academic accountability, progressive coding, and cooperative learning. Students engage with foundational science lab work, global geography, digital citizenship, and debate activities.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 font-medium font-sans">
                  <p>✔ Technology labs & block coding projects.</p>
                  <p>✔ Robotics challenges and digital literacy.</p>
                  <p>✔ Active Student Council & Green Forums.</p>
                  <p>✔ Fluid foreign languages & vocal/art academies.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Academics - High School 9-12':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-md md:order-last">
                <LazyImage 
                  src="https://images.unsplash.com/photo-1510070112810-d4e9a46d9e91?auto=format&fit=crop&q=80&w=800" 
                  alt="High school secondary preparatory students" 
                  className="w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Grades 9-12 University Prep</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Shaping Leaders Configured for Excellence
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                  The high school stream nurtures senior students to excel in premier colleges and modern entrepreneurial careers. We offer specialized science, commerce, and arts subjects, alongside career advice and portfolio guidance.
                </p>
                <div className="space-y-3 font-sans">
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                    <span className="font-bold text-xs uppercase text-orange-600">Advanced Streams & Electives</span>
                    <p className="text-xs text-gray-505 font-light leading-relaxed mt-1">Comprehensive combinations spanning Physics, Chemistry, Math, Biology, Economics, Entrepreneurship, Computer Science, and Design.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                    <span className="font-bold text-xs uppercase text-orange-600">Unified Portfolio Building</span>
                    <p className="text-xs text-gray-505 font-light leading-relaxed mt-1">Dedicated mentorship on profile writing, global challenge examinations, and research internship opportunities.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Academics - Arts Program':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-md">
                <LazyImage 
                  src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800" 
                  alt="Children fine arts and oil drawing" 
                  className="w-full h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Creative Expressive Arts</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Enriching Imaginations with Visual & Stage Arts
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                  Whether through canvas paintings, digital design, keyboard and vocal masterclasses, or modern theatre performances, our programs cultivate student artistic gifts to promote aesthetic confidence.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 font-medium font-sans">
                  <p>✔ Annual high school creative theatre play.</p>
                  <p>✔ Individual keyboard & instrumental guidance.</p>
                  <p>✔ Interactive graphic and digital design modules.</p>
                  <p>✔ Spring campus cultural and exhibition fest.</p>
                </div>
              </div>
            </div>
          </div>
        );

      // ==================== ATHLETICS CHANNEL ====================
      case 'Athletics - Athletics':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 border border-slate-100 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="inline-flex gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold rounded uppercase tracking-wider">
                  <Dumbbell className="w-3.5 h-3.5" />
                  <span>BOMIS Sports Core</span>
                </div>
                <h3 className="font-display font-black text-2xl text-gray-950 uppercase tracking-tight">
                  Dynamic Sports Performance & Health
                </h3>
                <p className="text-gray-650 text-sm md:text-base leading-relaxed font-light font-sans">
                  Sports at Birla Open Minds build fitness, positive teamwork, and mental resilience. Competing across standard inter-school brackets, our athletes focus on skill improvement, training, and positive motivation.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs text-black font-bold font-sans">
                  <div>• Synthetic Turf Football</div>
                  <div>• Indoor Basketball Courts</div>
                  <div>• Professional Cricket Academy</div>
                  <div>• Track & Field Sprints</div>
                  <div>• Badminton & Table Tennis</div>
                  <div>• Chess & Analytical Mind Games</div>
                </div>
              </div>
              <div className="space-y-4 font-sans">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-500">Program Highlights</h4>
                {[
                  { text: "Outstanding records across various state-level school tournaments.", icon: Trophy },
                  { text: "Premium green pitches and indoor multi-activity arenas.", icon: Award },
                  { text: "Experienced coaches overseeing fitness, nutrition, and safety.", icon: CheckCircle }
                ].map((hl, i) => (
                  <div key={i} className="flex gap-2 bg-white p-4 rounded-xl border border-gray-150">
                    <hl.icon className="w-5 h-5 text-orange-600 shrink-0 select-none" />
                    <span className="text-xs font-semibold text-gray-700 leading-relaxed">{hl.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'Athletics - Athletics Calendar':
        return (
          <div className="space-y-12">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              Sports Fixtures & Activity Matchups
            </h3>
            
            {/* Calendar Event List */}
            <div className="space-y-4 max-w-4xl mx-auto">
              {[
                { date: "Oct 12, 2026", sport: "Interschool Football", matchup: "BOMIS Bengaluru vs. Greenwood Titans", time: "3:00 PM (Home Turf)", location: "BOMIS Football Ground", status: "Home Opener" },
                { date: "Oct 15, 2026", sport: "Girls Under-16 Basketball", matchup: "BOMIS Girls vs. Phoenix Academy", time: "4:30 PM (Indoor Arena)", location: "BOMIS Basketball Court", status: "In-League" },
                { date: "Oct 19, 2026", sport: "Boys Junior Cricket", matchup: "BOMIS Under-14 vs. Whitefield International", time: "2:00 PM (Away Match)", location: "Whitefield Playgrounds", status: "District Bracket" }
              ].map((ev, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-xs transition-shadow">
                  <div className="flex gap-4 items-center">
                    <div className="bg-orange-50 text-orange-600 text-center p-3 rounded-xl border border-orange-100 shrink-0 min-w-[70px] font-sans">
                      <span className="text-[10px] font-extrabold uppercase block tracking-wider">Date</span>
                      <span className="text-xs font-bold leading-none block mt-1">{ev.date.split(',')[0]}</span>
                    </div>
                    <div className="space-y-1 font-sans">
                      <span className="text-[10px] bg-slate-50 text-orange-600 font-extrabold px-2 py-0.5 rounded border border-slate-100 uppercase tracking-wide inline-block">{ev.sport}</span>
                      <h4 className="font-bold text-sm md:text-base text-gray-950 leading-snug">{ev.matchup}</h4>
                      <div className="flex gap-3 text-[11px] text-gray-400 font-medium">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{ev.time}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{ev.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="self-end sm:self-center">
                    <span className="px-3 py-1 bg-blue-50 text-blue-800 border border-blue-100 text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-full font-sans">{ev.status}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <button 
                onClick={() => onOpenModal('calendar')}
                className="px-6 py-3 border border-orange-600 hover:bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer"
              >
                Launch Unified Calendar Modal
              </button>
            </div>
          </div>
        );

      // ==================== DEFAULT FALLBACK FAQs CHANNEL ====================
      default:
        // Accordion FAQ generator for generic info matching current selections
        return (
          <div className="space-y-8 max-w-4xl mx-auto font-sans">
            <h3 className="font-display font-black text-2xl md:text-3xl text-gray-950 uppercase tracking-tight text-center">
              {title} Guidance Portal
            </h3>
            
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <div className="flex gap-3 items-start bg-white p-5 rounded-xl border border-gray-150">
                <HelpCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5 select-none" />
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-gray-950">How do we connect with coordinators regarding these policies?</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    Our administrative desks remain open from 8:30 AM to 4:00 PM, Monday through Saturday. You can phone our principal front office at (727) 461-3311 to secure live support and query solutions.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start bg-white p-5 rounded-xl border border-gray-150">
                <FileText className="w-5 h-5 text-orange-600 shrink-0 mt-0.5 select-none" />
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-gray-950">Where can we retrieve digital handbook booklets?</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    All core parent-student files, guidelines, lunch calendars, code of conduct worksheets, and uniform matrices can be downloaded directly within the Parent Portal panel or sent to your emails.
                  </p>
                </div>
              </div>
            </div>

            {/* General contact bar */}
            <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-gray-400 font-light max-w-md">An initiative of Birla Edutech Limited fostering progressive minds.</span>
              <button 
                onClick={() => onOpenModal('contact')}
                className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold uppercase tracking-widest rounded-lg cursor-pointer"
              >
                Inquire With General Office
              </button>
            </div>
          </div>
        );
    }
  };

  const formatSentenceCase = (str: string) => {
    if (!str) return '';
    const text = str.trim();
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };

  const isFacultyPage = 
    title.toLowerCase().includes('faculty') || 
    title.toLowerCase().includes('staff') || 
    title.toLowerCase().includes('management') || 
    title.toLowerCase().includes('administration');

  return (
    <div id="lcs-navigation-page-container" className={`w-full min-h-[90vh] select-none ${isFacultyPage ? 'bg-[#0B0C10] p-0 relative' : 'bg-white pt-1 sm:pt-2 pb-12 px-2 sm:px-4 md:px-8'}`}>
      <div className={`w-full mx-auto ${isFacultyPage ? 'space-y-0' : 'max-w-[96%] xl:max-w-[1536px] space-y-2 sm:space-y-3'}`}>
        
        {/* Dynamic Navigation Top header with close cross button */}
        {!isFacultyPage && (
          <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
            <div className="space-y-1">
              <h1 className="font-display font-black text-xl sm:text-2xl md:text-3.5xl text-gray-950 tracking-tighter leading-none">
                {formatSentenceCase(title)}
              </h1>
            </div>
            
            <button
              onClick={onClose}
              aria-label="Close page"
              className="p-2 sm:p-2.5 text-gray-700 hover:text-gray-950 hover:bg-gray-100 rounded-full transition-all focus:outline-none cursor-pointer border border-gray-200/80 shadow-xs ml-auto"
              title="Close"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        )}

        {/* Floating Close Button specifically for Faculty & Staff full bleed page */}
        {isFacultyPage && (
          <button
            onClick={onClose}
            aria-label="Close page"
            className="fixed top-4 right-4 sm:top-6 sm:right-8 z-50 p-2.5 sm:p-3 bg-stone-900/90 hover:bg-black text-white rounded-full transition-all focus:outline-none cursor-pointer shadow-2xl border border-stone-700/80 backdrop-blur-md hover:scale-105"
            title="Close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Content Rendered dynamically for this sub-page */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full animate-fade-in"
        >
          {renderPageContent()}
        </motion.div>

        {/* Bottom Exit Bar */}
        <div className={`pt-12 pb-6 border-t flex justify-center ${isFacultyPage ? 'border-stone-800 bg-[#0B0C10]' : 'border-gray-100'}`}>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all focus:outline-none cursor-pointer border border-stone-700"
          >
            <ArrowLeft className="w-4 h-4 text-orange-400" />
            <span>Exit & Back to Homepage</span>
          </button>
        </div>

      </div>
    </div>
  );
}
