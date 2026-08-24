import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';
import { 
  ChevronLeft, 
  ChevronRight, 
  Laptop, 
  Beaker, 
  Music, 
  Activity, 
  Cpu, 
  BookOpen, 
  Compass, 
  Users, 
  ArrowUpRight,
  X
} from 'lucide-react';


const slideVariants = {
  enter: (direction: 'left' | 'right') => ({
    x: direction === 'right' ? 240 : -240,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      x: { type: 'spring', stiffness: 220, damping: 26 },
      opacity: { duration: 0.35, ease: 'easeOut' },
      filter: { duration: 0.35, ease: 'easeOut' }
    }
  },
  exit: (direction: 'left' | 'right') => ({
    x: direction === 'right' ? -240 : 240,
    opacity: 0,
    filter: 'blur(4px)',
    transition: {
      x: { type: 'spring', stiffness: 220, damping: 26 },
      opacity: { duration: 0.3, ease: 'easeIn' },
      filter: { duration: 0.3, ease: 'easeIn' }
    }
  })
};

interface InfraItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tagline: string;
  badge: string;
  icon: React.ReactNode;
  themeColor: string;
}

const subImagesMap: Record<string, string[]> = {
  'smart-classrooms': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099964/WhatsApp_Image_2026-08-07_at_4.22.02_PM_1_xzbz2l.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099965/WhatsApp_Image_2026-08-07_at_4.22.02_PM_xjhixc.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099964/WhatsApp_Image_2026-08-07_at_4.22.03_PM_jtf52r.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099966/WhatsApp_Image_2026-08-07_at_4.22.01_PM_hnq8ck.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099966/WhatsApp_Image_2026-08-07_at_4.22.01_PM_1_udvokw.jpg'
  ],
  'science-labs': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101604/WhatsApp_Image_2026-08-07_at_4.29.07_PM_1_lupc1v.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101604/WhatsApp_Image_2026-08-07_at_4.29.10_PM_1_khsjdt.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101605/WhatsApp_Image_2026-08-07_at_4.29.09_PM_1_z8sfqy.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101605/WhatsApp_Image_2026-08-07_at_4.29.07_PM_pgub6w.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101605/WhatsApp_Image_2026-08-07_at_4.29.09_PM_vepq7e.jpg'
  ],
  'performing-arts': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101678/WhatsApp_Image_2026-08-07_at_4.33.55_PM_cdecw3.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101873/IMG_1151_n7jnvl.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101873/IMG_1173_gvja22.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101879/IMG_1176_ulc3hy.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101872/IMG_1453_eecocv.jpg'
  ],
  'sports-complex': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1783489460/Football_2_czvmms.png',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1783489443/Basketball_2_psfzki.png',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1783489440/Extra_1_thota0.png',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1785409102/820E0AD5-B8D2-4077-B0CC-DF1646CD96E9_owdiv5.png',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1781513149/IMG_9614.JPG_jyc2uu.jpg'
  ],
  'it-labs': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101722/WhatsApp_Image_2026-08-07_at_4.35.53_PM_pb2smz.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101710/WhatsApp_Image_2026-08-07_at_4.35.55_PM_hja4qk.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101722/WhatsApp_Image_2026-08-07_at_4.35.52_PM_u4gbwf.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786095089/WhatsApp_Image_2026-08-07_at_2.11.17_PM_qa1aet.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099965/WhatsApp_Image_2026-08-07_at_4.22.02_PM_xjhixc.jpg'
  ],
  'library': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101691/WhatsApp_Image_2026-08-07_at_4.38.06_PM_h7kcp5.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101689/WhatsApp_Image_2026-08-07_at_4.37.47_PM_l3dg2b.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101688/WhatsApp_Image_2026-08-07_at_4.37.45_PM_dxlvkr.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101691/WhatsApp_Image_2026-08-07_at_4.38.09_PM_kh7cgz.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101692/WhatsApp_Image_2026-08-07_at_4.38.04_PM_ekxeje.jpg'
  ],
  'yoga-steam': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101699/WhatsApp_Image_2026-08-07_at_4.40.12_PM_ttkisf.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101697/WhatsApp_Image_2026-08-07_at_4.40.11_PM_m7vane.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101697/WhatsApp_Image_2026-08-07_at_4.40.13_PM_yseznb.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786101697/WhatsApp_Image_2026-08-07_at_4.40.12_PM_1_up0ecj.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786099964/WhatsApp_Image_2026-08-07_at_4.22.03_PM_jtf52r.jpg'
  ],
  'parent-partnership': [
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786173153/WhatsApp_Image_2026-08-08_at_12.40.06_PM_w6thts.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786173155/WhatsApp_Image_2026-08-08_at_12.39.57_PM_b57slv.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786174681/WhatsApp_Image_2026-08-08_at_1.05.47_PM_kx08c3.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786174680/WhatsApp_Image_2026-08-08_at_1.05.54_PM_rglmb5.jpg',
    'https://res.cloudinary.com/dspezarxg/image/upload/v1786174681/WhatsApp_Image_2026-08-08_at_1.05.51_PM_a0s4im.jpg'
  ]
};

const polaroidDetails: Record<string, Array<{ title: string; subtitle: string }>> = {
  'smart-classrooms': [
    { title: 'Interactive Boards', subtitle: 'Digital smart boards for active learning' },
    { title: 'Modern Seating', subtitle: 'Flexible setups for team collaboration' },
    { title: 'Audio System', subtitle: 'Crystal clear sound in every corner' },
    { title: 'Visual Projectors', subtitle: 'High-definition multimedia screens' },
    { title: 'Learning Apps', subtitle: 'Educational software integrations' }
  ],
  'science-labs': [
    { title: 'Physics Station', subtitle: 'Exploring mechanics, optics and gravity' },
    { title: 'Chemistry Desk', subtitle: 'Safe hands-on molecular experiments' },
    { title: 'Biology Lab', subtitle: 'Microscopes and specimen exploration' },
    { title: 'Robotics Bench', subtitle: 'Designing smart automated machines' },
    { title: 'Innovation Zone', subtitle: 'Group brainstorming and prototyping' }
  ],
  'performing-arts': [
    { title: 'Music Studios', subtitle: 'Learning vocals, piano and percussion' },
    { title: 'Dance Floors', subtitle: 'Spacious mirrored rehearsal studios' },
    { title: 'Drama Stages', subtitle: 'Fostering confidence and storytelling' },
    { title: 'Fine Art Room', subtitle: 'Canvas painting, clay and crafts' },
    { title: 'Recording Booth', subtitle: 'Digital music production and recording' }
  ],
  'sports-complex': [
    { title: 'Football Field', subtitle: 'Premium synthetic turf coaching & play' },
    { title: 'Basketball Court', subtitle: 'Advanced indoor court & professional hoops' },
    { title: 'Sports Pavilion', subtitle: 'Generous spaces for outdoor activities' },
    { title: 'Athletics Arena', subtitle: 'Versatile court spaces and spectator seating' },
    { title: 'Multi-Sport Complex', subtitle: 'Dynamic physical fitness and team practice' }
  ],
  'it-labs': [
    { title: 'Coding Stations', subtitle: 'Scratch, Python and web development' },
    { title: 'AI Exploration', subtitle: 'Learning future tech and smart logic' },
    { title: 'Graphic Design', subtitle: 'Creating digital illustrations & media' },
    { title: '3D Printing Lab', subtitle: 'Bringing CAD models into real life' },
    { title: 'Cyber Security', subtitle: 'Understanding safe web and networking' }
  ],
  'library': [
    { title: 'Reading Nooks', subtitle: 'Cozy corners for peaceful discovery' },
    { title: 'Fiction Section', subtitle: 'A vast treasure of storybooks' },
    { title: 'Research Zone', subtitle: 'Reference books and encyclopedia' },
    { title: 'Digital Catalog', subtitle: 'Searchable database for e-books' },
    { title: 'Storyteller Circle', subtitle: 'Interactive reading and discussions' }
  ],
  'yoga-steam': [
    { title: 'Hands-on Prototyping', subtitle: 'Creating physical and digital models' },
    { title: 'Robotics & Automation', subtitle: 'Designing smart intelligent systems' },
    { title: 'Creative Designing', subtitle: 'Synthesizing engineering and visual arts' },
    { title: 'Collaborative Solving', subtitle: 'Tackling real-world challenges together' },
    { title: 'Technology Hub', subtitle: 'Fusing academic science with modern tools' }
  ],
  'parent-partnership': [
    { title: 'Parent Lounge', subtitle: 'Cozy spaces for school interactions' },
    { title: 'Workshop Room', subtitle: 'Educational seminars and sharing' },
    { title: 'Cooperative Care', subtitle: 'Supporting holistic child growth' },
    { title: 'Feedback Center', subtitle: 'Active community feedback forums' },
    { title: 'Volunteer Desk', subtitle: 'Enabling active parent-led events' }
  ]
};

export default function InfrastructureCarousel() {
  const [selectedItem, setSelectedItem] = useState<InfraItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  const items: InfraItem[] = [
    {
      id: 'smart-classrooms',
      title: 'Smart Tech-Enabled Classrooms',
      tagline: 'Immersive, Future-Ready Learning Spaces',
      description: 'Our classrooms go beyond chalk and talk - they’re equipped with cutting-edge technology that makes learning immersive, interactive, and impactful. With smart boards, digital tools, and adaptive content, we empower students to think critically and learn joyfully in a future-ready environment.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786099964/WhatsApp_Image_2026-08-07_at_4.22.02_PM_1_xzbz2l.jpg',
      badge: 'Interactive Learning',
      icon: <Laptop className="w-5 h-5" />,
      themeColor: 'from-blue-600 to-sky-500'
    },
    {
      id: 'science-labs',
      title: 'Interactive Science & Innovation Labs',
      tagline: 'Igniting Scientific Curiosity',
      description: 'Here, curiosity sparks discovery. Our modern science and innovation labs are hands-on spaces where students explore concepts through experiments, design their own projects, and ignite a lifelong love for inquiry, problem-solving, and creative thinking.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786101604/WhatsApp_Image_2026-08-07_at_4.29.07_PM_1_lupc1v.jpg',
      badge: 'Hands-on Science',
      icon: <Beaker className="w-5 h-5" />,
      themeColor: 'from-emerald-600 to-teal-500'
    },
    {
      id: 'performing-arts',
      title: 'Performing Arts Studios & Music Labs',
      tagline: 'Where Expression Meets Purpose',
      description: 'Expression is celebrated at BOMIS. From drama and dance to vocals and instruments, our fully equipped studios and music labs nurture artistic talents, boost confidence, and let students find their unique voice on stage and beyond.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786101678/WhatsApp_Image_2026-08-07_at_4.33.55_PM_cdecw3.jpg',
      badge: 'Creative Arts',
      icon: <Music className="w-5 h-5" />,
      themeColor: 'from-purple-600 to-pink-500'
    },
    {
      id: 'sports-complex',
      title: 'Indoor & Outdoor Sports Complex',
      tagline: 'Fostering Fitness & Resilience',
      description: 'Whether it’s sprinting on the field or strategizing on the court, our sports complex fosters fitness, teamwork, and resilience. With professional facilities for multiple sports, every child gets the chance to move, play, and shine.',
      image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&q=80&w=1200',
      badge: 'Athletics & Play',
      icon: <Activity className="w-5 h-5" />,
      themeColor: 'from-[#10B981] to-[#059669]'
    },
    {
      id: 'it-labs',
      title: 'IT Labs',
      tagline: 'Building Code & Tech Fluency',
      description: 'Our state-of-the-art IT Labs introduce students to the world of technology through hands-on learning in coding, digital tools, and responsible internet use. Designed to build 21st-century skills, they inspire innovation, creativity, and tech fluency from an early age.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786101722/WhatsApp_Image_2026-08-07_at_4.35.53_PM_pb2smz.jpg',
      badge: 'Digital Fluency',
      icon: <Cpu className="w-5 h-5" />,
      themeColor: 'from-indigo-600 to-blue-500'
    },
    {
      id: 'library',
      title: 'Library',
      tagline: 'Stories, Knowledge & Imagination',
      description: 'Our vibrant library is a treasure trove of stories, knowledge, and imagination. With a rich collection of books across genres and levels, it cultivates reading habits, research skills, and a lifelong love for learning in a calm, inviting space.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786101691/WhatsApp_Image_2026-08-07_at_4.38.06_PM_h7kcp5.jpg',
      badge: 'Quiet Research',
      icon: <BookOpen className="w-5 h-5" />,
      themeColor: 'from-cyan-600 to-blue-500'
    },
    {
      id: 'yoga-steam',
      title: 'STEAM Studios',
      tagline: 'Igniting Creative Innovation',
      description: 'Our state-of-the-art STEAM studios are designed to inspire imagination and innovation. Through hands-on projects integrating Science, Technology, Engineering, Arts, and Mathematics, students learn to design, experiment, and solve complex real-world problems creatively.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786101699/WhatsApp_Image_2026-08-07_at_4.40.12_PM_ttkisf.jpg',
      badge: 'STEAM Learning',
      icon: <Compass className="w-5 h-5" />,
      themeColor: 'from-rose-600 to-red-500'
    },
    {
      id: 'parent-partnership',
      title: 'Parent-School Partnership',
      tagline: 'Collab Triangle of Growth',
      description: 'We believe that education is a triangle of collaboration between the student, school, and family. With regular updates, parent orientations, digital dashboards, and real-time feedback, you’re always involved in your child’s journey.',
      image: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786174681/WhatsApp_Image_2026-08-08_at_1.05.47_PM_kx08c3.jpg',
      badge: 'Cooperative Care',
      icon: <Users className="w-5 h-5" />,
      themeColor: 'from-teal-600 to-emerald-500'
    }
  ];

  // Colors designed to match the beautiful reference palette (warm pastels with 3D shadows)
  const folderColors: Record<string, {
    tab: string;
    front: string;
    back: string;
    accent: string;
    text: string;
    sticker: string;
  }> = {
    'smart-classrooms': {
      tab: 'bg-[#F2BAC9]',
      front: 'bg-[#FBCFE8]', // pink
      back: 'bg-[#F472B6]',
      accent: 'bg-[#EC4899]',
      text: 'text-[#9D174D]',
      sticker: 'bg-[#FFF1F2] text-[#BE123C]'
    },
    'science-labs': {
      tab: 'bg-[#A2D2C8]',
      front: 'bg-[#CCECE6]', // sage green/teal
      back: 'bg-[#7BB2A7]',
      accent: 'bg-[#0E7490]',
      text: 'text-[#115E59]',
      sticker: 'bg-[#F0FDFA] text-[#0F766E]'
    },
    'performing-arts': {
      tab: 'bg-[#FF8A75]', // soft reddish orange
      front: 'bg-[#FFD5CC]', // very light red-orange
      back: 'bg-[#FF4500]', // rich reddish orange
      accent: 'bg-[#E03E1A]', // deep reddish orange
      text: 'text-[#991B1B]',
      sticker: 'bg-[#FFF5F2] text-[#991B1B]'
    },
    'sports-complex': {
      tab: 'bg-[#A7F3D0]', // soft emerald mint
      front: 'bg-[#D1FAE5]', // lighter emerald
      back: 'bg-[#10B981]', // emerald green
      accent: 'bg-[#059669]', // deep emerald
      text: 'text-[#065F46]',
      sticker: 'bg-[#ECFDF5] text-[#047857]'
    },
    'it-labs': {
      tab: 'bg-[#C7D2FE]',
      front: 'bg-[#E0E7FF]', // lavender/indigo
      back: 'bg-[#818CF8]',
      accent: 'bg-[#4F46E5]',
      text: 'text-[#3730A3]',
      sticker: 'bg-[#EEF2FF] text-[#4338CA]'
    },
    'library': {
      tab: 'bg-[#BAE6FD]',
      front: 'bg-[#E0F2FE]', // sky blue
      back: 'bg-[#38BDF8]',
      accent: 'bg-[#0284C7]',
      text: 'text-[#075985]',
      sticker: 'bg-[#F0F9FF] text-[#0369A1]'
    },
    'yoga-steam': {
      tab: 'bg-[#E9D5FF]',
      front: 'bg-[#F3E8FF]', // light purple
      back: 'bg-[#C084FC]',
      accent: 'bg-[#9333EA]',
      text: 'text-[#6B21A8]',
      sticker: 'bg-[#FAF5FF] text-[#7E22CE]'
    },
    'parent-partnership': {
      tab: 'bg-[#FECDD3]',
      front: 'bg-[#FFE4E6]', // soft coral/rose
      back: 'bg-[#F43F5E]',
      accent: 'bg-[#E11D48]',
      text: 'text-[#9F1239]',
      sticker: 'bg-[#FFF1F2] text-[#BE123C]'
    }
  };

  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const handleOpenFolder = (item: InfraItem, index: number) => {
    setSlideDirection('right');
    setSelectedItem(item);
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const handlePrev = () => {
    setSlideDirection('left');
    const nextIdx = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    setSelectedItem(items[nextIdx]);
    setCurrentIndex(nextIdx);
  };

  const handleNext = () => {
    setSlideDirection('right');
    const nextIdx = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    setSelectedItem(items[nextIdx]);
    setCurrentIndex(nextIdx);
  };

  // Reset scroll position to 0 on category change
  useEffect(() => {
    if (selectedItem && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [currentIndex, selectedItem]);

  // Automatic photo sliding carousel logic disabled to prevent automatic scrolling
  useEffect(() => {
    // Disabled as requested
  }, []);

  return (
    <section 
      id="bomis-infrastructure" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white flex flex-col justify-center relative border-b border-gray-150 py-4 sm:py-5 md:py-6 lg:py-6 overflow-hidden"
    >
      {/* Soft ambient backgrounds */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-blue-100/10 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-100/10 rounded-full filter blur-3xl pointer-events-none"></div>
 
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-2 sm:space-y-3 lg:space-y-4 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center border-b border-gray-100 pb-2 sm:pb-3">
          <div className="lg:col-span-5 space-y-1">
            <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-950 tracking-tight leading-tight">
              Learning powered by infrastructure
            </h2>
          </div>
          
          <div className="lg:col-span-7">
            <p className="text-gray-500 text-[10px] sm:text-[11px] lg:text-[12px] leading-relaxed font-light text-left">
              At BOMIS, education is not just about grades - it's about growth. Our holistic learning environment is designed to nurture every child into a well-rounded individual with strong values, global awareness, and 21st-century skills. From classrooms to creative studios, playgrounds to performance halls - learning happens everywhere.
            </p>
          </div>
        </div>

        {/* FILE FOLDERS GRID LAYOUT (REFERENCE-INSPIRED ARCHITECTURE) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 sm:gap-x-6 md:gap-x-8 lg:gap-x-10 gap-y-4 sm:gap-y-6 lg:gap-y-8 justify-items-center pt-2 w-full">
          {items.map((item, idx) => {
            const colors = folderColors[item.id] || folderColors['smart-classrooms'];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                onClick={() => handleOpenFolder(item, idx)}
                className="group relative cursor-pointer flex flex-col items-center w-full max-w-[65px] sm:max-w-[76px] md:max-w-[86px] lg:max-w-[96px] xl:max-w-[105px]"
                whileHover="hover"
              >
                {/* 3D Folder Container */}
                <div className="relative w-full aspect-[4/3.3] flex items-end overflow-visible select-none">
                  
                  {/* Back Flap of Folder */}
                  <div className={`absolute bottom-0 left-0 right-0 h-[80%] rounded-lg ${colors.back} shadow-[0_2px_6px_rgba(0,0,0,0.12)] border-b border-r border-black/10`} />
                  
                  {/* Top Folder Tab (Left Aligned, Sleek and Rounded Proportional) */}
                  <div className={`absolute top-[8%] left-[8%] h-[12%] w-[32%] rounded-t-sm ${colors.tab} border-t border-white/20 border-r border-black/10`} />

                  {/* Sliding/Peeking Inner Documents (Size Controlled, Clean Grid Fit) */}
                  <div className="absolute inset-x-0 top-0 bottom-2 flex items-end justify-center overflow-visible">
                    
                    {/* Skewed Lined Paper File */}
                    <motion.div 
                      variants={{
                        hover: { y: -4, rotate: -3, scale: 1.04 }
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="absolute bottom-[16%] left-[10%] w-[40%] h-[56%] bg-white rounded-xs shadow-[0_1px_3px_rgba(0,0,0,0.08)] border-b border-r border-slate-200/80 flex flex-col p-0.5 transform -rotate-8 origin-bottom"
                    >
                      <div className="w-full h-0.5 bg-slate-200 rounded-xs mb-0.5"></div>
                      <div className="w-5/6 h-0.5 bg-slate-100 rounded-xs mb-0.5"></div>
                      <div className="w-4/5 h-0.5 bg-slate-100 rounded-xs mb-0.5"></div>
                      <div className="w-2/3 h-0.5 bg-slate-100 rounded-xs mb-0.5"></div>
                      <div className="w-11/12 h-0.5 bg-slate-100 rounded-xs mb-0.5"></div>
                      <div className="w-1/2 h-0.5 bg-slate-100 rounded-xs"></div>
                    </motion.div>

                    {/* Skewed Polaroid Photo File */}
                    <motion.div 
                      variants={{
                        hover: { y: -5, rotate: 5, scale: 1.06 }
                      }}
                      transition={{ type: "spring", stiffness: 280, damping: 18 }}
                      className="absolute bottom-[12%] right-[8%] w-[48%] h-[50%] bg-white p-0.5 rounded-xs shadow-[0_2px_4px_rgba(0,0,0,0.1)] border-b border-r border-slate-200/80 transform rotate-6 origin-bottom flex flex-col justify-between"
                    >
                      <div className="w-full h-[72%] rounded-xs bg-slate-100 overflow-hidden">
                        <LazyImage 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[4px] sm:text-[5px] font-mono text-slate-400 font-bold uppercase tracking-wider pt-0.5">
                        <span>BOMIS</span>
                        <span>INFRA</span>
                      </div>
                    </motion.div>

                    {/* Compact floating icon badge peeking in the middle */}
                    <motion.div
                      variants={{
                        hover: { y: -6, scale: 1.08 }
                      }}
                      transition={{ type: "spring", stiffness: 350, damping: 15 }}
                      className={`absolute bottom-[38%] left-1/2 -translate-x-1/2 p-0.5 sm:p-1 rounded-full shadow-md ${colors.accent} text-white flex items-center justify-center`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement, { className: "w-2 h-2 sm:w-2.5 sm:h-2.5" })}
                    </motion.div>
                  </div>

                  {/* Front Flap of Folder (Beautifully Rounded and Clean Layout) */}
                  <div className={`absolute bottom-0 left-0 right-0 h-[72%] rounded-lg rounded-tr-none ${colors.front} shadow-[0_2px_6px_-1px_rgba(0,0,0,0.15),_inset_0_1px_1px_rgba(255,255,255,0.4)] border-t border-white/45 border-b border-r border-black/15`} />

                </div>

                {/* Elegant Minimalist Label underneath (Sized perfectly, fits without overlapping) */}
                <div className="mt-1.5 text-center w-full max-w-[70px] sm:max-w-[85px] md:max-w-[95px] lg:max-w-[105px] xl:max-w-[115px] px-0.5">
                  <div className="font-display font-bold text-slate-900 text-[8px] min-[375px]:text-[8.5px] sm:text-[9.5px] md:text-[10px] lg:text-[10.5px] tracking-tight leading-tight group-hover:text-[#1E60E2] transition-colors min-h-[20px] sm:min-h-[24px]">
                    {item.title}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* ================= LIGHTBOX DETAILED POPUP PLAYER ================= */}
      <AnimatePresence>
        {selectedItem && (() => {
          const subImg = subImagesMap[selectedItem.id] || [];
          
          // Define pageThemes for each specific file/folder to match its visual palette beautifully
          const pageThemes: Record<string, {
            bgGradient: string;
            textColor: string;
            subTextColor: string;
            badgeBg: string;
            buttonBg: string;
            clipColor: string;
            wireColor: string;
            borderTheme: string;
            accentText: string;
          }> = {
            'smart-classrooms': {
              bgGradient: 'from-[#FDF2F8] via-[#FCE7F3] to-[#FBCFE8]',
              textColor: 'text-[#9D174D]',
              subTextColor: 'text-[#BE123C]/80',
              badgeBg: 'bg-[#FFF1F2] border-[#FBCFE8] text-[#9D174D]',
              buttonBg: 'bg-[#EC4899] hover:bg-[#DB2777] text-white shadow-[#FBCFE8]',
              clipColor: 'bg-[#F472B6]',
              wireColor: 'stroke-[#F472B6]/40',
              borderTheme: 'border-[#FBCFE8]/50',
              accentText: 'text-[#EC4899]'
            },
            'science-labs': {
              bgGradient: 'from-[#F0FDFA] via-[#CCECE6]/40 to-[#CCECE6]',
              textColor: 'text-[#115E59]',
              subTextColor: 'text-[#0F766E]/80',
              badgeBg: 'bg-[#F0FDFA] border-[#A2D2C8] text-[#115E59]',
              buttonBg: 'bg-[#0E7490] hover:bg-[#155E75] text-white shadow-[#A2D2C8]',
              clipColor: 'bg-[#7BB2A7]',
              wireColor: 'stroke-[#7BB2A7]/40',
              borderTheme: 'border-[#A2D2C8]/50',
              accentText: 'text-[#0E7490]'
            },
            'performing-arts': {
              bgGradient: 'from-[#FFF5F2] via-[#FFF9F7] to-[#FFE4E0]', // soft warm red-orange
              textColor: 'text-[#991B1B]',
              subTextColor: 'text-[#C2410C]/80',
              badgeBg: 'bg-[#FFF5F2] border-[#FFD5CC] text-[#991B1B]',
              buttonBg: 'bg-[#E03E1A] hover:bg-[#C22F10] text-white shadow-[#FFD5CC]',
              clipColor: 'bg-[#FF8A75]',
              wireColor: 'stroke-[#FF8A75]/40',
              borderTheme: 'border-[#FFD5CC]/50',
              accentText: 'text-[#E03E1A]'
            },
            'sports-complex': {
              bgGradient: 'from-[#ECFDF5] via-[#D1FAE5] to-[#A7F3D0]',
              textColor: 'text-[#065F46]',
              subTextColor: 'text-[#047857]/80',
              badgeBg: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]',
              buttonBg: 'bg-[#059669] hover:bg-[#047857] text-white shadow-[#A7F3D0]',
              clipColor: 'bg-[#10B981]',
              wireColor: 'stroke-[#10B981]/40',
              borderTheme: 'border-[#A7F3D0]/50',
              accentText: 'text-[#059669]'
            },
            'it-labs': {
              bgGradient: 'from-[#EEF2FF] via-[#E0E7FF] to-[#C7D2FE]',
              textColor: 'text-[#3730A3]',
              subTextColor: 'text-[#4338CA]/80',
              badgeBg: 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]',
              buttonBg: 'bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-[#C7D2FE]',
              clipColor: 'bg-[#818CF8]',
              wireColor: 'stroke-[#818CF8]/40',
              borderTheme: 'border-[#C7D2FE]/50',
              accentText: 'text-[#4F46E5]'
            },
            'library': {
              bgGradient: 'from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]',
              textColor: 'text-[#075985]',
              subTextColor: 'text-[#0369A1]/80',
              badgeBg: 'bg-[#F0F9FF] border-[#BAE6FD] text-[#075985]',
              buttonBg: 'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-[#BAE6FD]',
              clipColor: 'bg-[#38BDF8]',
              wireColor: 'stroke-[#38BDF8]/40',
              borderTheme: 'border-[#BAE6FD]/50',
              accentText: 'text-[#0284C7]'
            },
            'yoga-steam': {
              bgGradient: 'from-[#FAF5FF] via-[#F3E8FF] to-[#E9D5FF]',
              textColor: 'text-[#6B21A8]',
              subTextColor: 'text-[#7E22CE]/80',
              badgeBg: 'bg-[#FAF5FF] border-[#E9D5FF] text-[#6B21A8]',
              buttonBg: 'bg-[#9333EA] hover:bg-[#7E22CE] text-white shadow-[#E9D5FF]',
              clipColor: 'bg-[#C084FC]',
              wireColor: 'stroke-[#C084FC]/40',
              borderTheme: 'border-[#E9D5FF]/50',
              accentText: 'text-[#9333EA]'
            },
            'parent-partnership': {
              bgGradient: 'from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3]',
              textColor: 'text-[#9F1239]',
              subTextColor: 'text-[#BE123C]/80',
              badgeBg: 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]',
              buttonBg: 'bg-[#E11D48] hover:bg-[#BE123C] text-white shadow-[#FECDD3]',
              clipColor: 'bg-[#F43F5E]',
              wireColor: 'stroke-[#F43F5E]/40',
              borderTheme: 'border-[#FECDD3]/50',
              accentText: 'text-[#E11D48]'
            }
          };

          const theme = pageThemes[selectedItem.id] || pageThemes['smart-classrooms'];

          const renderHighlightedTitle = (title: string, colorClass: string) => {
            const words = title.toUpperCase().split(' ');
            if (words.length <= 1) {
              return <span className={colorClass}>{title.toUpperCase()}</span>;
            }
            
            return words.map((word, idx) => {
              const isSpecial = word.includes('TECH') || word.includes('SCIENCE') || word.includes('ARTS') || word.includes('SPORTS') || word.includes('IT') || word.includes('LIBRARY') || word.includes('STEAM') || word.includes('PARTNERSHIP') || word.includes('INNOVATION');
              const shouldHighlight = isSpecial || (words.length > 2 ? idx === 1 : idx === words.length - 1);
              
              return (
                <span key={idx} className={`${shouldHighlight ? colorClass + ' font-black' : 'text-slate-900'} inline-block mx-1`}>
                  {word}
                </span>
              );
            });
          };

          const cardsData = (polaroidDetails[selectedItem.id] || polaroidDetails['smart-classrooms']).map((detail, idx) => {
            return {
              title: detail.title,
              subtitle: detail.subtitle,
              src: subImg[idx] || selectedItem.image,
            };
          });

          const arcConfig = [
            { rotate: '-rotate-6', translateY: '-translate-y-4 md:-translate-y-6', delay: 0.1 },
            { rotate: '-rotate-3', translateY: '-translate-y-1 md:-translate-y-1.5', delay: 0.15 },
            { rotate: 'rotate-0', translateY: 'translate-y-2 md:translate-y-4', delay: 0.2 },
            { rotate: 'rotate-3', translateY: '-translate-y-1 md:-translate-y-1.5', delay: 0.25 },
            { rotate: 'rotate-6', translateY: '-translate-y-4 md:-translate-y-6', delay: 0.3 }
          ];

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-white z-50 overflow-y-auto flex flex-col select-none min-h-screen"
            >
              {/* Outer Wrapper with soft background grid lines, styled in the dynamic folder matching color scheme */}
              <div className={`relative w-full min-h-screen flex flex-col py-6 sm:py-8 px-4 sm:px-6 md:px-12 lg:px-16 bg-gradient-to-b ${theme.bgGradient} transition-colors duration-500`}>
                
                {/* 1. Subtle Background Vertical Grid Lines */}
                <div className="absolute inset-0 flex justify-between pointer-events-none opacity-[0.03] px-6 md:px-12 lg:px-20">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-[1px] h-full bg-slate-900" />
                  ))}
                </div>

                {/* Top Close Icon */}
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/60 hover:bg-white/90 text-slate-800 flex items-center justify-center transition-all cursor-pointer border border-slate-200 shadow-sm"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Center Content Organizer */}
                <div className="w-full max-w-[80rem] mx-auto z-10 flex flex-col items-center gap-4 sm:gap-6 pt-2 pb-4">
                  
                  {/* Title (Slightly smaller, fits perfectly on any display size) */}
                  <div className="space-y-1 text-center px-4">
                    <h1 className="font-display font-black text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-tight leading-[1.15] text-center max-w-4xl mx-auto uppercase">
                      {renderHighlightedTitle(selectedItem.title, theme.accentText)}
                    </h1>
                  </div>

                  {/* Explore Navigation Buttons (More compact) */}
                  <div className="flex items-center justify-center gap-2.5">
                    <button
                      onClick={handlePrev}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full font-sans text-white transition-all duration-300 hover:scale-[1.08] hover:shadow-lg active:scale-95 cursor-pointer flex items-center justify-center shadow-md ${theme.buttonBg}`}
                      style={{ touchAction: 'manipulation' }}
                      aria-label="Previous Space"
                    >
                      <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>

                    <button
                      onClick={handleNext}
                      className={`px-5 sm:px-7 py-2 rounded-full font-sans font-extrabold text-[10px] sm:text-xs tracking-widest text-white transition-all duration-300 hover:scale-[1.04] hover:shadow-lg active:scale-95 cursor-pointer flex items-center gap-1.5 uppercase shadow-md ${theme.buttonBg}`}
                      style={{ touchAction: 'manipulation' }}
                    >
                      <span>Explore More</span>
                      <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>

                    <button
                      onClick={handleNext}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full font-sans text-white transition-all duration-300 hover:scale-[1.08] hover:shadow-lg active:scale-95 cursor-pointer flex items-center justify-center shadow-md ${theme.buttonBg}`}
                      style={{ touchAction: 'manipulation' }}
                      aria-label="Next Space"
                    >
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>

                  {/* Beautiful Grid Container of Polaroid Photo Cards */}
                  <div className="relative w-full py-4 px-4 overflow-visible">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid grid-cols-2 min-h-[140px] sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 w-full max-w-6xl mx-auto justify-items-center justify-center"
                      >
                        {cardsData.map((card, idx) => {
                          return (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              onClick={() => setLightboxPhoto(card.src)}
                              transition={{ 
                                type: 'spring', 
                                damping: 20, 
                                stiffness: 120, 
                                delay: idx * 0.05 
                              }}
                              className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-zoom-in w-full max-w-[240px] aspect-[4/3] bg-slate-200/40"
                            >
                              <LazyImage 
                                src={card.src} 
                                alt={card.title} 
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]" 
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  e.currentTarget.src = selectedItem.image;
                                }}
                              />
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Refined Detailed Description Text Block below cards (INCREASED size of sub texts, styled beautifully) */}
                  <div className="max-w-2xl lg:max-w-4xl mx-auto text-center px-4 pt-4 pb-2">
                    <p className="text-slate-800 font-sans text-xs sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] leading-relaxed font-semibold">
                      {selectedItem.description}
                    </p>
                  </div>

                </div>

              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Lightbox full screen preview */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 cursor-pointer"
          >
            <button 
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/10"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 160 }}
              className="max-w-4xl max-h-[85vh] relative rounded-lg overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <LazyImage 
                src={lightboxPhoto} 
                alt="Enlarged gallery view" 
                className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
