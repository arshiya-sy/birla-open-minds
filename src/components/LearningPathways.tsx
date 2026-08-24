import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';
import { 
  Smile, 
  BookOpen, 
  Compass, 
  Award, 
  CheckCircle2, 
  GraduationCap, 
  ShieldCheck, 
  Globe2,
  Brain,
  MessageSquare,
  Users,
  Activity,
  Palette,
  Heart,
  X
} from 'lucide-react';

export default function LearningPathways() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  useEffect(() => {
    const handleOpenPathway = (e: Event) => {
      const customEvent = e as CustomEvent<{ id: string }>;
      if (customEvent.detail && customEvent.detail.id) {
        setActiveTab(customEvent.detail.id);
      }
    };
    window.addEventListener('open-learning-pathway', handleOpenPathway);
    return () => {
      window.removeEventListener('open-learning-pathway', handleOpenPathway);
    };
  }, []);

  const pathways = [
    {
      id: 'pre-primary',
      title: 'Pre-primary',
      age: '(For 18 months to 5 years)',
      icon: <Smile className="w-5 h-5 text-burntorange" />,
      bg: 'bg-burntorange/10',
      border: 'border-burntorange/25',
      tagline: 'Where the adventure begins!',
      summary: 'At BOMIS, our Pre-Primary program nurtures every child’s development - cognitively, emotionally, socially, and creatively. Designed around key early learning goals, it offers:',
      points: []
    },
    {
      id: 'primary',
      title: 'Primary Section',
      age: '(For 6 to 10 years)',
      icon: <BookOpen className="w-5 h-5 text-burntorange" />,
      bg: 'bg-burntorange/10',
      border: 'border-burntorange/25',
      tagline: 'Where minds start to bloom!',
      summary: 'At the primary level, we focus on nurturing joyful learning, strong foundational academic skills, and creative self-expression across language, mathematics, and inquiry.',
      points: []
    },
    {
      id: 'middle',
      title: 'Middle School Section',
      age: '(For 10 to 14 years)',
      icon: <Compass className="w-5 h-5 text-burntorange" />,
      bg: 'bg-burntorange/10',
      border: 'border-burntorange/25',
      tagline: 'Where questions lead to action!',
      summary: 'Middle School is designed to shape young minds into reflective, independent, and highly collaborative thinkers capable of linking classroom wisdom to real life.',
      points: []
    },
    {
      id: 'high',
      title: 'High School',
      age: '(14 to 17 years)',
      icon: <GraduationCap className="w-5 h-5 text-burntorange" />,
      bg: 'bg-burntorange/10',
      border: 'border-burntorange/25',
      tagline: 'Preparing future pathfinders!',
      summary: 'High school equips students with rigorous academic depth, advanced computing competencies, university-track coaching, and outstanding portfolios.',
      points: []
    }
  ];

  const activePathway = pathways.find(p => p.id === activeTab) || pathways[0];

  const handleScrollToForm = () => {
    const formElement = document.getElementById('admission-enquiry-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Predefined rotation angles for the tilted cards aesthetic
  const tilts = [
    'rotate-[-1.5deg]',
    'rotate-[1.2deg]',
    'rotate-[-0.8deg]',
    'rotate-[1.5deg]'
  ];

  // Cohesive premium solid colors for each card mapping to BOMIS brand
  const cardStyles = [
    {
      bg: 'bg-[#FEF9C3] hover:bg-[#FDF3A7] text-amber-950 border-amber-200/50 shadow-md',
      badgeBg: 'bg-amber-500/10 text-amber-900 border border-amber-500/20',
      titleColor: 'text-amber-950',
      exploreColor: 'text-amber-800 group-hover:text-amber-950',
      iconColor: 'text-amber-600/15'
    },
    {
      bg: 'bg-daredevil hover:bg-daredevil/90 text-white border-slate-950/5 shadow-md',
      badgeBg: 'bg-white/15 text-white',
      titleColor: 'text-white',
      exploreColor: 'text-white/90 group-hover:text-white',
      iconColor: 'text-white/15'
    },
    {
      bg: 'bg-[#0B1B3D] hover:bg-[#07132B] text-white border-slate-950/5 shadow-md',
      badgeBg: 'bg-white/15 text-white',
      titleColor: 'text-white',
      exploreColor: 'text-white/90 group-hover:text-white',
      iconColor: 'text-white/15'
    },
    {
      bg: 'bg-gold hover:bg-gold/90 text-slate-950 border-slate-950/5 shadow-md',
      badgeBg: 'bg-slate-950/10 text-slate-950 border border-slate-950/15',
      titleColor: 'text-slate-950',
      exploreColor: 'text-slate-900 group-hover:text-slate-950',
      iconColor: 'text-slate-950/15'
    }
  ];

  const getTabConfig = (tab: string | null) => {
    switch (tab) {
      case 'pre-primary':
        return {
          id: 'pre-primary',
          tag: '(For 18 months to 5 years)',
          tagColor: 'bg-[#E57CB2]/10 text-[#E57CB2] border-[#E57CB2]/25',
          heading: 'Pre-primary',
          description: 'At BOMIS, our Pre-Primary program nurtures every child’s development - cognitively, emotionally, socially, and creatively. Designed around key early learning goals, it offers:',
          primaryColor: '#00ACB5', // Teal
          primaryHover: '#00979E',
          secondaryColor: '#E57CB2', // Pink
          secondaryHover: '#D66AA3',
          bgGradient: 'from-[#FAF8F5] via-[#FCF9F2] to-[#FAF8F5]',
          mainPhoto: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786098982/WhatsApp_Image_2026-08-07_at_4.04.42_PM_1_wtk1zk.jpg',
          subPhoto: 'https://res.cloudinary.com/dspezarxg/image/upload/v1784198790/IMG_1982.JPG_izae9z.jpg',
          accentRibbonColor: '#E57CB2',
          accentWaveColor: '#38BDF8',
          sectionTitle: 'Key Early Learning Domains & Goals',
          sectionIntro: 'Through play-based learning, storytelling, and structured movement, our specialized curriculum guides students to grow across these five core development pillars.',
          cards: [
            {
              title: 'Cognitive Skills',
              icon: <Brain className="w-6 h-6 text-[#00ACB5]" />,
              items: ['Early literacy & language', 'Basic numeracy & counting', 'Problem-solving activities', 'Learning via stories, songs & play'],
              color: '#00ACB5',
              bg: 'bg-teal-50/50'
            },
            {
              title: 'Language Development',
              icon: <MessageSquare className="w-6 h-6 text-[#E57CB2]" />,
              items: ['Interactive storytelling', 'Fun rhymes & recitation', 'Engaging conversations', 'Strong communication building'],
              color: '#E57CB2',
              bg: 'bg-rose-50/50'
            },
            {
              title: 'Social & Emotional Growth',
              icon: <Users className="w-6 h-6 text-amber-500" />,
              items: ['Confidence building activities', 'Empathy & sharing exercises', 'Cooperation & group play', 'Positive emotional support'],
              color: '#F59E0B',
              bg: 'bg-amber-50/50'
            },
            {
              title: 'Health & Physical Development',
              icon: <Activity className="w-6 h-6 text-emerald-500" />,
              items: ['Fun yoga & posture play', 'Safe outdoor playtime', 'Interactive physical movement', 'Overall physical wellness'],
              color: '#10B981',
              bg: 'bg-emerald-50/50'
            },
            {
              title: 'Creative Expression',
              icon: <Palette className="w-6 h-6 text-sky-500" />,
              items: ['Music & singing circles', 'Imaginative art & craft', 'Creative dance exercises', 'Inspiring joy & imagination'],
              color: '#0EA5E9',
              bg: 'bg-sky-50/50'
            }
          ]
        };
      case 'primary':
        return {
          id: 'primary',
          tag: '(For 6 to 10 years)',
          tagColor: 'bg-[#E03E1A]/10 text-[#E03E1A] border-[#E03E1A]/25',
          heading: 'Primary Section',
          description: 'At the primary level, we focus on nurturing joyful learning and foundational skills.',
          primaryColor: '#E03E1A', // Orange Red
          primaryHover: '#C22F10',
          secondaryColor: '#FFB74D', // Gold
          secondaryHover: '#FFA726',
          bgGradient: 'from-[#FFF8F6] via-[#FFF3F0] to-[#FFF8F6]',
          mainPhoto: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786095089/WhatsApp_Image_2026-08-07_at_2.11.17_PM_qa1aet.jpg',
          subPhoto: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600',
          accentRibbonColor: '#E03E1A',
          accentWaveColor: '#F59E0B',
          sectionTitle: 'A curriculum built on curiosity and growth!',
          sectionIntro: 'Through standard pedagogic programs and individualised support, we prepare children to face challenges with confidence, inquiry, and standard-aligned knowledge.',
          cards: [
            {
              title: 'Language & Bilingualism',
              icon: <MessageSquare className="w-6 h-6 text-[#E03E1A]" />,
              items: ['Bilingual exposure (Hindi/Kannada)', 'Storytelling & composition', 'Expressive vocabulary building', 'Extensive library reading program'],
              color: '#E03E1A',
              bg: 'bg-orange-50/50'
            },
            {
              title: 'Mathematics & Logic',
              icon: <Brain className="w-6 h-6 text-pink-500" />,
              items: ['Nurturing numerical confidence', 'Interactive logic loops & puzzles', 'Logical problem-solving games', 'Hands-on practical mathematics'],
              color: '#EC4899',
              bg: 'bg-pink-50/50'
            },
            {
              title: 'Science Exploration',
              icon: <Compass className="w-6 h-6 text-amber-500" />,
              items: ['Hands-on experiments', 'Fostering deep curiosity', 'Physical world observations', 'Environmental awareness programs'],
              color: '#F59E0B',
              bg: 'bg-amber-50/50'
            },
            {
              title: 'Social Awareness',
              icon: <Users className="w-6 h-6 text-emerald-500" />,
              items: ['Mindfulness & self-confidence', 'Collaborative learning hours', 'Empathy & group dynamics', 'Global & social awareness'],
              color: '#10B981',
              bg: 'bg-emerald-50/50'
            },
            {
              title: 'Creative expression & ICT',
              icon: <Palette className="w-6 h-6 text-sky-500" />,
              items: ['Integrated ICT tools & learning', 'Creative arts, music & theater', 'Eager learner workshops', 'Story presentation platforms'],
              color: '#0EA5E9',
              bg: 'bg-sky-50/50'
            }
          ]
        };
      case 'middle':
        return {
          id: 'middle',
          tag: '(For 10 to 14 years)',
          tagColor: 'bg-[#FF9100]/10 text-[#FF9100] border-[#FF9100]/25',
          heading: 'Middle School at BOMIS',
          description: 'Middle School at BOMIS is designed to shape young thinkers into responsible and reflective learners. Our curriculum broadens to include critical inquiry and collaborative learning across subjects. With enhanced exposure to ICT, research projects and creative writing, students strengthen communication and analytical skills. Our unique QUEST program encourages them to ask questions, explore perspectives, and connect classroom learning with the real world.',
          primaryColor: '#FF9100', // Energetic Orange
          primaryHover: '#E07F00',
          secondaryColor: '#1E60E2', // Blue
          secondaryHover: '#1546AA',
          bgGradient: 'from-[#FDFBFA] via-[#FFFBEB] to-[#FDFBFA]',
          mainPhoto: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786098981/WhatsApp_Image_2026-08-07_at_4.04.44_PM_g4h224.jpg',
          subPhoto: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600',
          accentRibbonColor: '#FF9100',
          accentWaveColor: '#1E60E2',
          sectionTitle: 'Shaping responsible thinkers and leaders!',
          sectionIntro: 'With enhanced exposure to ICT, research projects and creative writing, students strengthen communication and analytical skills. Our unique QUEST program encourages them to ask questions, explore perspectives, and connect classroom learning with the real world.',
          cards: [
            {
              title: 'Critical Inquiry',
              icon: <Compass className="w-6 h-6 text-[#FF9100]" />,
              items: ['Subjective evaluation & tasks', 'Structured reasoning sessions', 'Advanced math application', 'Practical science projects'],
              color: '#FF9100',
              bg: 'bg-amber-50/50'
            },
            {
              title: 'Advanced Composition',
              icon: <Palette className="w-6 h-6 text-blue-500" />,
              items: ['Vibrant debate tournaments', 'Vocabulary Enrichment tools', 'Analytical essay writing', 'Collaborative peer reviews'],
              color: '#3B82F6',
              bg: 'bg-blue-50/50'
            },
            {
              title: 'ICT & Web Research',
              icon: <Brain className="w-6 h-6 text-sky-500" />,
              items: ['Web research databases', 'Applied spreadsheet modeling', 'Early block coding logic', 'Structured group presentations'],
              color: '#0EA5E9',
              bg: 'bg-sky-50/50'
            },
            {
              title: 'QUEST Program',
              icon: <Award className="w-6 h-6 text-rose-500" />,
              items: ['Interdisciplinary topics', 'Connecting studies to global issues', 'Independent study presentations', 'Social service initiatives'],
              color: '#F43F5E',
              bg: 'bg-rose-50/50'
            }
          ]
        };
      case 'high':
      default:
        return {
          id: 'high',
          tag: '(14 to 17 years)',
          tagColor: 'bg-emerald-600/10 text-emerald-600 border-emerald-600/25',
          heading: 'High School at BOMIS',
          description: 'High School is where aspirations take form and direction. Our program equips students with the academic depth and life skills needed for college and beyond. Through rigorous training in core subjects, advanced use of technology, and project-based learning, students become confident problem-solvers and ethical global citizens. Alongside academic preparation, we empower students to build portfolios in creative expression, research, and innovation - shaping future leaders with strong values and a forward-thinking mindset.',
          primaryColor: '#10B981', // Emerald Green
          primaryHover: '#059669',
          secondaryColor: '#3B82F6', // Blue
          secondaryHover: '#2563EB',
          bgGradient: 'from-[#FAFBF9] via-[#F0FDF4] to-[#FAFBF9]',
          mainPhoto: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600',
          subPhoto: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600',
          accentRibbonColor: '#10B981',
          accentWaveColor: '#3B82F6',
          sectionTitle: 'Achieving academic excellence and life skills!',
          sectionIntro: 'Through rigorous assessments, university mentorship, coding challenges, and creative leadership, we guide students to define their unique career trajectories.',
          cards: [
            {
              title: 'Academic Rigor',
              icon: <GraduationCap className="w-6 h-6 text-emerald-600" />,
              items: ['Advanced math & science', 'Standard-aligned test training', 'University application tracks', 'Independent thesis workshops'],
              color: '#10B981',
              bg: 'bg-emerald-50/50'
            },
            {
              title: 'ICT & Tech Innovation',
              icon: <Globe2 className="w-6 h-6 text-blue-500" />,
              items: ['Modern software logic & tools', 'Digital presentation suites', 'Computational modeling tasks', 'Collaborative tech labs'],
              color: '#3B82F6',
              bg: 'bg-blue-50/50'
            },
            {
              title: 'Portfolio Development',
              icon: <Award className="w-6 h-6 text-amber-500" />,
              items: ['Scholarly research papers', 'Art, music, or design records', 'Leadership & community events', 'Structured mentor feedback'],
              color: '#F59E0B',
              bg: 'bg-amber-50/50'
            },
            {
              title: 'Global Leadership',
              icon: <CheckCircle2 className="w-6 h-6 text-rose-500" />,
              items: ['Debating & model UN simulation', 'Ethical leadership workshops', 'Social entrepreneurship labs', 'Mentorship for lower grades'],
              color: '#F43F5E',
              bg: 'bg-rose-50/50'
            }
          ]
        };
    }
  };

  return (
    <section 
      id="bomis-learning-pathways" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-white flex flex-col justify-center relative border-b border-gray-150 overflow-hidden px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-6"
    >
      {/* Subtle brand background elements */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-electric/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-daredevil/5 rounded-full filter blur-3xl pointer-events-none"></div>
 
      <div className="w-full max-w-[92%] xl:max-w-[1536px] mx-auto space-y-3 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col items-center text-center space-y-1.5">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-lg sm:text-[20px] text-gray-950 tracking-tight leading-[1.1]">
              Our Learning Pathways
            </h2>
          </div>
        </div>

        {/* TILTED CARDS GRID - Flawless realization of the reference's card-stacking/tilted layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-3">
          {pathways.map((path, idx) => {
            const tiltClass = tilts[idx % tilts.length];
            const styles = cardStyles[idx % cardStyles.length];
            const isSelected = activeTab === path.id;

            return (
              <motion.div
                key={path.id}
                onClick={() => setActiveTab(path.id)}
                whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`
                  ${styles.bg} ${isSelected ? 'rotate-0 scale-104 shadow-lg ring-2 ring-orange-500/20' : tiltClass}
                  p-4 sm:p-5 rounded-2xl border border-b-[4px] border-r-[2.5px] border-slate-950/25 hover:border-b-2 hover:border-r-[1px] hover:translate-y-[2px] hover:translate-x-[0.5px] transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[140px] sm:min-h-[160px] shadow-md relative group overflow-hidden
                `}
                style={{ touchAction: 'manipulation' }}
              >
                {/* Visual decoration inside the card - using styled white semi-transparent icon */}
                <div className="absolute right-0 bottom-0 opacity-15 transform translate-x-4 translate-y-4 group-hover:scale-110 transition-transform duration-500">
                  {React.cloneElement(path.icon, { className: `w-20 h-20 ${styles.iconColor}` })}
                </div>

                <div className="space-y-3 text-left relative z-10">
                  {/* Age label */}
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider font-bold ${styles.badgeBg}`}>
                    {path.age}
                  </span>

                  <div className="space-y-2">
                    <h3 className={`font-sans font-extrabold text-[15px] transition-colors duration-200 ${styles.titleColor}`}>
                      {path.title}
                    </h3>
                  </div>
                </div>

                {/* Explore button indicator in bottom left */}
                <div className={`pt-4 flex justify-start items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider select-none relative z-10 ${styles.exploreColor}`}>
                  <span>Explore Stage</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* DETAILS PRESENTATION FULL-SCREEN OVERLAY - Clean, Unbelievably High-end Unified Overlay */}
        {typeof document !== 'undefined' && createPortal(
          <AnimatePresence>
            {activeTab !== null && (() => {
              const config = getTabConfig(activeTab);
              if (activeTab === 'pre-primary') {
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[150] overflow-y-auto bg-[#FAF8F5] scroll-smooth overscroll-contain flex items-start justify-center p-0"
                    onClick={() => setActiveTab(null)}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="w-full min-h-screen bg-[#FAF8F5] text-slate-800 rounded-none relative overflow-x-hidden flex flex-col font-sans border-none"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Sticky/Header Nav Row */}
                      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-50 shadow-xs">
                        <div className="flex items-center gap-2 select-none">
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-black" 
                            style={{ backgroundColor: config.secondaryColor }}
                          >
                            B
                          </div>
                          <span className="font-serif font-black text-slate-800 text-base sm:text-lg tracking-tight">
                            BOMIS <span className="font-sans font-extrabold text-xs px-2.5 py-1 rounded-full text-white ml-1.5" style={{ backgroundColor: config.primaryColor }}>{activePathway.title}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setActiveTab(null)}
                            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center bg-white text-slate-600 hover:bg-slate-50 shadow-xs transition-all cursor-pointer"
                            aria-label="Close"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* HERO ROW - SPLIT COLUMN DESIGN WITH GIRAFFE */}
                      <div id="about-stage" className="w-full bg-gradient-to-b from-[#FAF8F5] via-[#FCFAF4] to-white relative overflow-hidden flex-1 flex items-center justify-center py-10 sm:py-16">
                        <div className="w-full max-w-[94%] xl:max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative">
                          
                          {/* Floating visual doodles */}
                          <div className="absolute top-6 left-[45%] opacity-30 pointer-events-none hidden sm:block">
                            <svg className="w-12 h-12 text-[#E57CB2] animate-[bounce_5s_infinite_ease-in-out]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
                              <path d="M20 20 C40 10, 60 50, 40 70 C30 80, 70 80, 80 40 C90 20, 80 10, 70 30" />
                            </svg>
                          </div>

                          {/* Left Column: Big rounded photograph collage */}
                          <div className="lg:col-span-6 relative flex justify-center">
                            {/* Ambient shadow */}
                            <div className="absolute -inset-4 rounded-[3rem] opacity-15 blur-2xl pointer-events-none" style={{ backgroundColor: config.secondaryColor }} />
                            
                            {/* Image container */}
                            <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-[2.5rem] overflow-hidden border-[6px] border-white shadow-xl rotate-[-1.5deg] hover:rotate-0 transition-transform duration-500">
                              <LazyImage
                                src={config.mainPhoto}
                                alt={`${activePathway.title} primary collage`}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                            </div>

                            {/* Floating cartoon/cute vector items */}
                            <div className="absolute -bottom-6 -left-4 w-12 h-12 text-sky-400 opacity-90 animate-[pulse_4s_infinite_ease-in-out]">
                              <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
                                <path d="M10 50 Q30 20, 50 50 T90 50" />
                              </svg>
                            </div>
                            <div className="absolute -top-4 -right-2 text-xl text-yellow-400 rotate-12 select-none">
                              ★
                            </div>
                          </div>

                          {/* Right Column: Playful Title, description, CTA buttons & floating giraffe */}
                          <div className="lg:col-span-6 space-y-6 text-left relative">
                            <div className="space-y-3.5">
                              {/* Soft Pill Badge */}
                              <div 
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold font-mono tracking-widest uppercase shadow-2xs" 
                                style={{ 
                                  borderColor: `${config.secondaryColor}40`, 
                                  backgroundColor: `${config.secondaryColor}10`, 
                                  color: config.secondaryColor 
                                }}
                              >
                                <span>{config.tag}</span>
                              </div>
                              
                              <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 leading-[1.1] tracking-tight">
                                {config.heading}
                              </h1>
                              
                              <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-medium">
                                {config.description}
                              </p>
                            </div>



                            {/* Beautiful Giraffe Vector stand */}
                            <div className="absolute bottom-[-16px] right-0 opacity-20 md:opacity-100 pointer-events-none select-none transform translate-y-6">
                              <svg className="w-32 h-32 sm:w-36 sm:h-36" viewBox="0 0 200 200">
                                <path d="M 30,170 A 70,70 0 0,1 170,170" fill="none" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" className="opacity-50" />
                                <path d="M 45,170 A 55,55 0 0,1 155,170" fill="none" stroke="#F472B6" strokeWidth="4.5" strokeLinecap="round" className="opacity-50" />
                                <path d="M 60,170 A 40,40 0 0,1 140,170" fill="none" stroke="#2DD4BF" strokeWidth="4.5" strokeLinecap="round" className="opacity-50" />
                                <rect x="95" y="115" width="5" height="55" rx="1.5" fill="#FBBF24" />
                                <rect x="104" y="115" width="5" height="55" rx="1.5" fill="#FBBF24" />
                                <rect x="118" y="120" width="5" height="50" rx="1.5" fill="#D97706" />
                                <rect x="127" y="120" width="5" height="50" rx="1.5" fill="#D97706" />
                                <rect x="95" y="167" width="5" height="3" fill="#78350F" />
                                <rect x="104" y="167" width="5" height="3" fill="#78350F" />
                                <rect x="118" y="167" width="5" height="3" fill="#78350F" />
                                <rect x="127" y="167" width="5" height="3" fill="#78350F" />
                                <rect x="90" y="85" width="46" height="32" rx="10" fill="#FBBF24" />
                                <path d="M 96,92 L 96,40" stroke="#FBBF24" strokeWidth="10" strokeLinecap="round" />
                                <path d="M 135,93 Q 144,100 141,114" fill="none" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" />
                                <circle cx="141" cy="114" r="2.5" fill="#78350F" />
                                <rect x="80" y="25" width="26" height="18" rx="7" fill="#FBBF24" />
                                <rect x="75" y="29" width="12" height="12" rx="4" fill="#FCD34D" />
                                <circle cx="93" cy="31" r="1.8" fill="#1E293B" />
                                <circle cx="87" cy="35" r="2.2" fill="#F472B6" className="opacity-80" />
                                <path d="M 102,26 Q 107,21 104,28 Z" fill="#FBBF24" />
                                <line x1="94" y1="26" x2="94" y2="18" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
                                <circle cx="94" cy="17" r="2.2" fill="#78350F" />
                                <line x1="99" y1="26" x2="99" y2="18" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
                                <circle cx="99" cy="17" r="2.2" fill="#78350F" />
                                <circle cx="104" cy="94" r="2.5" fill="#D97706" />
                                <circle cx="116" cy="100" r="3.5" fill="#D97706" />
                                <circle cx="125" cy="95" r="2" fill="#D97706" />
                                <circle cx="96" cy="70" r="2" fill="#D97706" />
                                <circle cx="96" cy="52" r="1.5" fill="#D97706" />
                              </svg>
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* DYNAMIC SECOND SECTION - MASCOT BIRD */}
                      <div id="curriculum" className="w-full bg-white border-t border-slate-100/80 py-12 sm:py-16 md:py-20 relative overflow-visible">
                        <div className="w-full max-w-[94%] xl:max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative">
                          
                          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 max-w-4xl mx-auto text-center md:text-left relative">
                            {/* Colorful cute parrot vector illustration */}
                            <div className="shrink-0 flex items-center justify-center animate-[bounce_6s_infinite_ease-in-out]">
                              <svg className="w-20 h-20 text-[#2DD4BF]" viewBox="0 0 100 100">
                                <path d="M 10,80 Q 50,75 90,82" stroke="#854D0E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                                <path d="M 65,77 Q 75,70 80,72" stroke="#854D0E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                                <path d="M 75,71 Q 82,65 85,72 Z" fill="#4ADE80" />
                                <path d="M 45,76 Q 50,68 53,75 Z" fill="#4ADE80" />
                                <circle cx="46" cy="78" r="2" fill="#F59E0B" />
                                <circle cx="54" cy="78" r="2" fill="#F59E0B" />
                                <path d="M 35,55 L 20,85 L 30,85 Z" fill="#3B82F6" />
                                <path d="M 38,30 C 38,15, 62,15, 62,30 C 62,45, 55,75, 45,75 C 35,75, 38,45, 38,30 Z" fill="#10B981" />
                                <path d="M 44,38 C 44,28, 56,28, 56,38 C 56,48, 52,65, 47,65 C 42,65, 44,48, 44,38 Z" fill="#FBBF24" />
                                <circle cx="54" cy="26" r="4" fill="white" />
                                <circle cx="55" cy="26" r="2" fill="#1E293B" />
                                <path d="M 58,26 Q 70,30 58,36 Z" fill="#F97316" />
                                <path d="M 38,42 Q 28,52 42,68 C 45,55, 44,48, 38,42 Z" fill="#3B82F6" />
                                <path d="M 39,45 Q 32,53 41,64" fill="none" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" />
                              </svg>
                            </div>

                            <div className="space-y-3 flex-1">
                              <h2 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 leading-tight">
                                {config.sectionTitle}
                              </h2>
                              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl font-medium">
                                {config.sectionIntro}
                              </p>
                            </div>
                          </div>

                          {/* DYNAMIC CARD GRID BASED ON NUMBER OF CARDS */}
                          <div id="pillars" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-12 max-w-[94%] xl:max-w-[1440px] mx-auto">
                            {config.cards.map((card, cIdx) => (
                              <motion.div
                                key={cIdx}
                                whileHover={{ y: -6, scale: 1.01 }}
                                className={`${card.bg} border border-slate-100 p-6 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.02)] flex flex-col text-left transition-all relative overflow-hidden group`}
                              >
                                <div className="absolute top-0 left-0 right-0 h-1.5" style={{ backgroundColor: card.color }} />
                                <div className="space-y-5">
                                  <div 
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-2xs" 
                                    style={{ backgroundColor: 'white', borderColor: `${card.color}25` }}
                                  >
                                    {card.icon}
                                  </div>
                                  <div className="space-y-3.5">
                                    <h3 className="font-serif font-extrabold text-base sm:text-lg text-slate-800 leading-snug">
                                      {card.title}
                                    </h3>
                                    <ul className="space-y-2 text-xs sm:text-[13px] text-slate-600 font-medium">
                                      {card.items.map((item, iIdx) => (
                                        <li key={iIdx} className="flex items-start gap-2">
                                          <span className="text-sm font-bold leading-none select-none" style={{ color: card.color }}>&bull;</span>
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>

                        </div>
                      </div>

                      {/* Brand accent footer */}
                      <div className="w-full h-2.5 select-none" style={{ backgroundColor: config.primaryColor }} />
                    </motion.div>
                  </motion.div>
                );
              } else if (activeTab === 'primary') {
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[150] overflow-y-auto bg-[#FAF8F5] scroll-smooth overscroll-contain flex items-start justify-center p-0"
                    onClick={() => setActiveTab(null)}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="w-full min-h-screen bg-[#FAF8F5] text-slate-800 rounded-none relative overflow-x-hidden flex flex-col font-sans border-none"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Inline styles for notebook paper lines & marquee animation */}
                      <style dangerouslySetInnerHTML={{ __html: `
                        @keyframes marquee {
                          0% { transform: translateX(0%); }
                          100% { transform: translateX(-33.333%); }
                        }
                        .animate-marquee-pathways {
                          display: flex;
                          width: max-content;
                          animation: marquee 25s linear infinite;
                        }
                        .notebook-paper-pathways {
                          background-color: #FAF8F5;
                          background-image: linear-gradient(#e2e8f0 1.2px, transparent 1.2px);
                          background-size: 100% 28px;
                        }
                      `}} />

                      {/* Sticky/Header Nav Row exactly like reference layout */}
                      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-50 shadow-xs">
                        <div className="flex items-center gap-2 select-none">
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-black" 
                            style={{ backgroundColor: config.secondaryColor }}
                          >
                            B
                          </div>
                          <span className="font-serif font-black text-slate-800 text-base sm:text-lg tracking-tight">
                            BOMIS <span className="font-sans font-extrabold text-xs px-2.5 py-1 rounded-full text-white ml-1.5" style={{ backgroundColor: config.primaryColor }}>{activePathway.title}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setActiveTab(null)}
                            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center bg-white text-slate-600 hover:bg-slate-50 shadow-xs transition-all cursor-pointer"
                            aria-label="Close"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* 2. NOTEBOOK PAPER SECTION WITH BOOK GRAPHIC & LEADERSHIP TEXT */}
                      <div id="about-stage" className="w-full notebook-paper-pathways pt-6 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/50 relative overflow-hidden">
                        
                        {/* Left Vertical Red Notebook line */}
                        <div className="absolute left-8 sm:left-12 lg:left-16 top-0 bottom-0 w-[1.5px] bg-red-200/80 pointer-events-none" />
                        
                        {/* Notebook spiral ring binder column */}
                        <div className="absolute left-2 sm:left-4 lg:left-6 top-0 bottom-0 w-8 flex flex-col justify-around py-8 pointer-events-none select-none z-20">
                          {Array.from({ length: 14 }).map((_, i) => (
                            <div key={i} className="relative w-4 h-4 bg-slate-300 rounded-full shadow-[inset_1px_1px_2px_rgba(0,0,0,0.5)] border border-slate-400/20 my-1">
                              <div className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-2 h-5.5 border-2 border-slate-400/80 rounded-full bg-transparent transform rotate-[18deg] opacity-80 shadow-[1px_2px_3px_rgba(0,0,0,0.15)]"></div>
                            </div>
                          ))}
                        </div>

                        {/* Contents Grid */}
                        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pl-10 sm:pl-16 lg:pl-20 z-10 relative">
                          
                          {/* LEFT SIDE: Football Image replacing Book Graphic */}
                          <div className="lg:col-span-5 flex flex-col items-center justify-center py-0">
                            <motion.div
                              initial={{ opacity: 0, rotate: -3, scale: 0.95 }}
                              whileInView={{ opacity: 1, rotate: -1.5, scale: 1 }}
                              viewport={{ once: true }}
                              whileHover={{ rotate: 0, scale: 1.02 }}
                              transition={{ duration: 0.5, ease: 'easeOut' }}
                              className="relative w-full max-w-[360px] aspect-[4/3] rounded-2xl overflow-hidden border-[6px] border-white shadow-xl group cursor-pointer z-10 select-none"
                              onClick={() => {
                                const el = document.getElementById('curriculum');
                                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }}
                            >
                              <LazyImage 
                                src="https://res.cloudinary.com/dspezarxg/image/upload/v1783514422/School_4_p9mmsl.png" 
                                alt="Primary Activity" 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                                referrerPolicy="no-referrer"
                              />
                            </motion.div>
                          </div>

                          {/* RIGHT SIDE: Narrative Texts & Button */}
                          <div className="lg:col-span-7 flex flex-col justify-start items-start text-left space-y-6">
                            
                            <div className="space-y-4 max-w-2xl">
                              <div className="space-y-1">
                                <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight leading-none">
                                  {config.heading}
                                </h2>
                                <p className="font-sans text-xs sm:text-sm font-bold text-[#4B93FF] tracking-wider uppercase">
                                  {config.tag}
                                </p>
                              </div>
                              <p className="font-sans text-slate-700 text-sm sm:text-[15px] leading-relaxed font-normal pt-1">
                                {config.description}
                              </p>
                              <p className="font-sans text-slate-600 text-xs sm:text-[14px] leading-relaxed font-normal">
                                Through a well-balanced blend of language, mathematics, science exploration, and social awareness, children build confidence and curiosity. Emphasis on creative expression, storytelling prepares them for a fast-evolving world.
                              </p>
                              <p className="font-sans text-slate-600 text-xs sm:text-[14px] leading-relaxed font-normal">
                                Our integrated use of ICT tools, library time, and bilingual language exposure (Hindi/Kannada) helps every child grow into an expressive, mindful, and eager learner.
                              </p>
                            </div>

                          </div>
                        </div>

                      </div>

                      {/* 3. WAVING BLUE RIBBON SEPARATOR WITH CONTINUOUS TEXT */}
                      <div className="w-full bg-[#FAF8F5] relative h-20 overflow-visible select-none pointer-events-none z-10">
                        <svg className="absolute inset-x-0 bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
                          <path 
                            d="M 0,40 C 360,95 720,10 1080,75 C 1260,108 1380,82 1440,65 L 1440,100 L 0,100 Z" 
                            fill="#1E60E2" 
                          />
                          <path 
                            d="M 0,40 C 360,95 720,10 1080,75 C 1260,108 1380,82 1440,65" 
                            fill="none" 
                            stroke="#2563EB" 
                            strokeWidth="4" 
                          />
                        </svg>
                        
                        <div className="absolute inset-x-0 bottom-1 sm:bottom-2 overflow-hidden flex whitespace-nowrap z-15">
                          <div className="animate-marquee-pathways flex gap-8 text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest text-white/95">
                            <span>BOMIS PRIMARY STAGE • CYCLE BREAKING EDUCATION • INTEGRITY AND EXCELLENCE • HOLISTIC DEVELOPMENT • CREATIVE MINDS • </span>
                            <span>BOMIS PRIMARY STAGE • CYCLE BREAKING EDUCATION • INTEGRITY AND EXCELLENCE • HOLISTIC DEVELOPMENT • CREATIVE MINDS • </span>
                            <span>BOMIS PRIMARY STAGE • CYCLE BREAKING EDUCATION • INTEGRITY AND EXCELLENCE • HOLISTIC DEVELOPMENT • CREATIVE MINDS • </span>
                          </div>
                        </div>

                        {/* Hand-drawn cartoon style children illustration on top of the wave */}
                        <div className="absolute right-8 sm:right-20 md:right-32 bottom-[38px] z-25 pointer-events-none select-none hidden sm:block">
                          <svg className="w-32 h-16 overflow-visible" viewBox="0 0 180 100">
                            <g transform="translate(45, 10)">
                              <circle cx="20" cy="25" r="7" fill="#8B5CF6" />
                              <circle cx="20" cy="26" r="6" fill="#FDBA74" />
                              <circle cx="18" cy="25" r="0.8" fill="#1E293B" />
                              <circle cx="22" cy="25" r="0.8" fill="#1E293B" />
                              <path d="M 18,28 Q 20,30 22,28" fill="none" stroke="#1E293B" strokeWidth="0.8" />
                              <path d="M 20,32 L 10,62 L 30,62 Z" fill="#EC4899" />
                              <path d="M 15,38 Q 5,42 2,52" fill="none" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                              <path d="M 25,38 Q 35,45 42,40" fill="none" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                              <path d="M 15,62 L 10,78" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                              <path d="M 25,62 L 28,78" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                              <ellipse cx="8" cy="79" rx="4" ry="2" fill="#E11D48" />
                              <ellipse cx="30" cy="79" rx="4" ry="2" fill="#E11D48" />
                            </g>
                            <g transform="translate(95, 15)">
                              <circle cx="20" cy="20" r="7" fill="#F59E0B" />
                              <circle cx="20" cy="21" r="6.2" fill="#FDBA74" />
                              <circle cx="18" cy="20" r="0.8" fill="#1E293B" />
                              <circle cx="22" cy="20" r="0.8" fill="#1E293B" />
                              <path d="M 18,23 Q 20,25 22,23" fill="none" stroke="#1E293B" strokeWidth="0.8" />
                              <path d="M 14,27 L 26,27 L 28,47 L 12,47 Z" fill="#F97316" />
                              <path d="M 14,47 L 14,63 L 18,63 L 20,53 L 22,63 L 26,63 L 26,47 Z" fill="#10B981" />
                              <path d="M 12,31 Q 3,36 -2,32" fill="none" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                              <path d="M 28,31 Q 35,35 38,45" fill="none" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
                              <ellipse cx="-2" cy="32" rx="2" ry="3" fill="#1E293B" />
                              <ellipse cx="16" cy="64" rx="4" ry="2" fill="#1E293B" />
                              <ellipse cx="24" cy="64" rx="4" ry="2" fill="#1E293B" />
                            </g>
                          </svg>
                        </div>
                      </div>

                      {/* 4. "WHAT WE DO" SECTION (SOFT CREAM BACKDROP) */}
                      <div id="curriculum" className="w-full bg-[#FAF6F0] py-14 sm:py-18 px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-10">
                        
                        <div className="text-center space-y-1 mb-12 sm:mb-16">
                          <h2 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl text-[#1E60E2] tracking-tight">
                            What We Do
                          </h2>
                          <p className="font-sans text-xs sm:text-sm text-slate-600 max-w-xl mx-auto mt-2 font-medium">
                            {config.sectionTitle}
                          </p>
                        </div>

                        {/* Column Grid representing school pillars - Transparent & Centered like reference */}
                        <div className={`grid grid-cols-1 sm:grid-cols-2 ${config.cards.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-8 md:gap-10 w-full max-w-7xl mx-auto mb-12 sm:mb-16 px-4`}>
                          {config.cards.map((card, idx) => {
                            // Select matching light blue outline icon
                            let customIcon = null;
                            if (idx === 0) {
                              customIcon = (
                                <svg className="w-12 h-12 text-[#4B93FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                                  <path d="M6 6h10" />
                                  <path d="M6 10h10" />
                                </svg>
                              );
                            } else if (idx === 1) {
                              customIcon = (
                                <svg className="w-12 h-12 text-[#4B93FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z" />
                                  <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z" />
                                </svg>
                              );
                            } else if (idx === 2) {
                              customIcon = (
                                <svg className="w-12 h-12 text-[#4B93FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="12" r="10" />
                                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                                </svg>
                              );
                            } else if (idx === 3) {
                              customIcon = (
                                <svg className="w-12 h-12 text-[#4B93FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                  <circle cx="9" cy="7" r="4" />
                                  <path d="M19 8v6M16 11h6" />
                                </svg>
                              );
                            } else {
                              customIcon = (
                                <svg className="w-12 h-12 text-[#4B93FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                  <rect width="20" height="12" x="2" y="3" rx="2" />
                                  <path d="M12 17h.01" />
                                  <path d="M22 17H2" />
                                  <path d="M20 21H4" />
                                </svg>
                              );
                            }

                            return (
                              <div key={idx} className="flex flex-col items-center text-center space-y-4">
                                <div className="p-2">
                                  {customIcon}
                                </div>
                                <div className="space-y-3 w-full">
                                  <h3 className="font-sans font-black tracking-widest text-[#1E60E2] text-xs sm:text-xs uppercase leading-snug">
                                    {card.title}
                                  </h3>
                                  <p className="font-sans text-slate-600 text-xs sm:text-[13px] leading-relaxed font-medium max-w-[260px] mx-auto">
                                    {card.items.join(". ")}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Coral-Red rounded Button centered below */}
                        <button
                          onClick={() => {
                            setActiveTab(null);
                            handleScrollToForm();
                          }}
                          className="px-8 py-3 bg-[#E94E46] hover:bg-[#D13E37] text-white font-extrabold text-xs uppercase tracking-widest rounded-lg shadow-md active:scale-95 transition-all duration-300"
                        >
                          OUR SERVICES
                        </button>

                        {/* Circle Arrow Button at the bottom-right corner of the cream section */}
                        <div className="absolute bottom-6 right-6 sm:right-12 z-20">
                          <button
                            onClick={() => {
                              setActiveTab(null);
                              handleScrollToForm();
                            }}
                            className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-800 shadow-md hover:scale-105 active:scale-95 transition-all duration-300"
                            aria-label="Contact Us"
                          >
                            <svg className="w-6 h-6 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <line x1="7" y1="17" x2="17" y2="7" />
                              <polyline points="7 7 17 7 17 17" />
                            </svg>
                          </button>
                        </div>

                      </div>

                      {/* Deep green banner line at the very bottom matching reference layout */}
                      <div className="w-full h-2.5 bg-[#10B981] select-none" />

                    </motion.div>
                  </motion.div>
                );
              } else if (activeTab === 'middle') {
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[150] overflow-y-auto bg-white scroll-smooth overscroll-contain flex items-start justify-center p-0"
                    onClick={() => setActiveTab(null)}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="w-full min-h-screen bg-white text-[#002147] rounded-none relative overflow-x-hidden flex flex-col font-sans border-none"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Sticky/Header Nav Row */}
                      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-50 shadow-xs">
                        <div className="flex items-center gap-2 select-none">
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-black bg-[#002147]" 
                          >
                            B
                          </div>
                          <span className="font-serif font-black text-[#002147] text-base sm:text-lg tracking-tight">
                            BOMIS <span className="font-sans font-extrabold text-xs px-2.5 py-1 rounded-full text-white ml-1.5 bg-[#FF9100]">{activePathway.title}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setActiveTab(null)}
                            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center bg-white text-slate-600 hover:bg-slate-50 shadow-xs transition-all cursor-pointer"
                            aria-label="Close"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* EXECUTIVE STYLE HERO SECTION */}
                      <div className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-8 lg:px-12 bg-[#FAF9F6] relative overflow-hidden flex items-center justify-center">
                        
                        {/* Smooth curvy wave divider on bottom separating from grid */}
                        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 translate-y-[1px] pointer-events-none">
                          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[25px] md:h-[40px] fill-white text-white">
                            <path d="M0,60 C120,100 240,20 360,60 C480,100 600,20 720,60 C840,100 960,20 1080,60 C1200,100 1320,20 1440,60 L1440,120 L0,120 Z" fill="currentColor"></path>
                          </svg>
                        </div>

                        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 pb-6">
                          
                          {/* Left Column: Premium executive display typography and pill pink CTA */}
                          <div className="lg:col-span-7 space-y-5 text-left">
                            <div className="space-y-2">
                              <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider text-[#002147]/80 bg-blue-50 border border-blue-100/85">
                                {config.tag}
                              </span>
                              <h1 className="font-serif font-black text-2xl sm:text-3xl lg:text-[38px] text-[#002147] leading-[1.12] tracking-tight">
                                {config.heading}
                              </h1>
                            </div>

                            <p className="text-[#002147]/80 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl font-medium">
                              {config.description}
                            </p>


                          </div>

                          {/* Right Column: Large portrait photo with asymmetrical organic rounding */}
                          <div className="lg:col-span-5 relative flex justify-center">
                            <div className="absolute -inset-4 rounded-full bg-blue-500/5 opacity-40 blur-3xl pointer-events-none" />
                            
                            <div className="relative w-full max-w-[320px] aspect-[4/3] bg-slate-100 rounded-tl-[4rem] rounded-br-[3rem] rounded-bl-[2rem] rounded-tr-[5rem] shadow-xl overflow-hidden border-4 border-white">
                              <LazyImage
                                src={config.mainPhoto}
                                alt="Middle school learning experience"
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* MIDDLE SCHOOL CARD PILLARS - Checkerboard bento grid layout */}
                      <div id="curriculum" className="w-full bg-white py-10 sm:py-14 relative">
                        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-10">
                          
                          {/* Centered Heading */}
                          <div className="space-y-2 max-w-4xl mx-auto">
                            <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#002147] leading-tight">
                              Key Domains &amp; Creative Inquiry For Tomorrow&apos;s Leaders
                            </h2>
                            <p className="text-[#002147]/75 text-xs sm:text-sm leading-relaxed font-semibold max-w-2xl mx-auto">
                              Through standard academic programs and comprehensive group work, we prepare students to meet critical challenges with creativity, logic, and deep inquiry.
                            </p>
                          </div>

                          {/* 6-Block Checkerboard Grid (3 cols x 2 rows on large screens) */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
                            
                            {/* Block 1: Plain Turquoise Card */}
                            <motion.div
                              whileHover={{ y: -4 }}
                              transition={{ duration: 0.2 }}
                              className="bg-[#BCE3E6] rounded-2xl p-5 flex flex-col justify-center min-h-[145px] shadow-xs group"
                            >
                              <h3 className="font-sans font-bold text-xs sm:text-sm md:text-[14.5px] text-[#002147]/90 leading-relaxed mt-0">
                                Subjective evaluation, structured reasoning, advanced mathematics, and practical science applications.
                              </h3>
                            </motion.div>
                            
                            {/* Block 2: Image Card */}
                            <div className="rounded-2xl overflow-hidden h-[145px] shadow-sm relative group">
                              <LazyImage
                                src="https://res.cloudinary.com/dspezarxg/image/upload/v1786098981/WhatsApp_Image_2026-08-07_at_4.04.47_PM_pub14o.jpg"
                                alt="Middle school critical inquiry"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            {/* Block 3: Plain Peach Card */}
                            <motion.div
                              whileHover={{ y: -4 }}
                              transition={{ duration: 0.2 }}
                              className="bg-[#FCD2C4] rounded-2xl p-5 flex flex-col justify-center min-h-[145px] shadow-xs group"
                            >
                              <h3 className="font-sans font-bold text-xs sm:text-sm md:text-[14.5px] text-[#002147]/90 leading-relaxed mt-0">
                                Vibrant debate tournaments, rich vocabulary enrichment tools, and analytical essay writing.
                              </h3>
                            </motion.div>

                            {/* Block 4: Image Card */}
                            <div className="rounded-2xl overflow-hidden h-[145px] shadow-sm relative group">
                              <LazyImage
                                src="https://res.cloudinary.com/dspezarxg/image/upload/v1786098982/WhatsApp_Image_2026-08-07_at_4.04.42_PM_wcf04m.jpg"
                                alt="Middle school advanced composition"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            {/* Block 5: Plain Pink Card */}
                            <motion.div
                              whileHover={{ y: -4 }}
                              transition={{ duration: 0.2 }}
                              className="bg-[#F6C5D4] rounded-2xl p-5 flex flex-col justify-center min-h-[145px] shadow-xs group"
                            >
                              <h3 className="font-sans font-bold text-xs sm:text-sm md:text-[14.5px] text-[#002147]/90 leading-relaxed mt-0">
                                Interdisciplinary studies connecting classes to global issues, block coding, and group research.
                              </h3>
                            </motion.div>

                            {/* Block 6: Image Card */}
                            <div className="rounded-2xl overflow-hidden h-[145px] shadow-sm relative group">
                              <LazyImage
                                src="https://res.cloudinary.com/dspezarxg/image/upload/v1784198808/IMG_2056.JPG_wayl1e.jpg"
                                alt="Middle school quest and digital logic"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                          </div>

                        </div>
                      </div>

                      {/* Brand accent footer */}
                      <div className="w-full h-2.5 select-none bg-[#002147]" />
                    </motion.div>
                  </motion.div>
                );
              } else {
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[150] overflow-y-auto md:overflow-y-hidden bg-[#FDFDFD] scroll-smooth overscroll-contain flex items-start justify-center p-0"
                    onClick={() => setActiveTab(null)}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="w-full min-h-screen md:h-screen md:max-h-screen bg-white text-slate-800 rounded-none relative overflow-x-hidden md:overflow-y-hidden flex flex-col font-sans border-none"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Sticky/Header Nav Row */}
                      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 sm:px-8 py-3 flex items-center justify-between sticky top-0 z-50 shadow-xs">
                        <div className="flex items-center gap-2 select-none">
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-black" 
                            style={{ backgroundColor: '#10B981' }}
                          >
                            B
                          </div>
                          <span className="font-serif font-black text-slate-800 text-base sm:text-lg tracking-tight">
                            BOMIS <span className="font-sans font-extrabold text-xs px-2.5 py-1 rounded-full text-white ml-1.5" style={{ backgroundColor: '#10B981' }}>{activePathway.title}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setActiveTab(null)}
                            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center bg-white text-slate-600 hover:bg-slate-50 shadow-xs transition-all cursor-pointer"
                            aria-label="Close"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* PAGE 1: HERO & "CHOOSE YOUR PATH" CARDS */}
                      <div className="w-full flex-1 flex flex-col justify-between bg-white relative px-4 sm:px-10 lg:px-16 xl:px-20 py-2 sm:py-4 lg:py-5 overflow-hidden">
                        
                        {/* Elegant Decorative Daisies and Blobs in Background */}
                        <div className="absolute top-6 left-[48%] text-[#E6F4EA] opacity-60 z-10 hidden lg:block select-none animate-spin-slow">
                          <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                            {Array.from({ length: 12 }).map((_, i) => (
                              <line key={i} x1="50" y1="50" x2="50" y2="15" transform={`rotate(${i * 30} 50 50)`} strokeWidth="4.5" strokeLinecap="round" />
                            ))}
                            <circle cx="50" cy="50" r="12" fill="currentColor" />
                          </svg>
                        </div>

                        {/* Top Part: Page 1 Hero Section */}
                        <div className="w-full flex-1 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 relative z-10 py-1 sm:py-2">
                          
                          {/* Hero Left Content */}
                          <div className="flex-1 space-y-3 sm:space-y-4 text-left max-w-xl">
                            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black font-mono uppercase tracking-widest text-[#E94E46] bg-[#FDEDE9] border border-[#E94E46]/10">
                              HIGH SCHOOL (14 TO 17 YEARS)
                            </span>
                            
                            <h1 className="font-serif font-black text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] leading-[1.15] tracking-tight text-[#002147]">
                              High School is where <span className="relative inline-block z-10 px-1"><span className="absolute inset-0 bg-[#FFF59D]/60 -rotate-1 z-[-1] rounded-xs" />aspirations take form</span> and direction.
                            </h1>

                            <p className="text-slate-600 text-sm sm:text-base xl:text-[15px] leading-relaxed font-medium">
                              Our program equips students with the academic depth and life skills needed for college and beyond. Through rigorous training in core subjects, advanced use of technology, and project-based learning, students become confident problem-solvers and ethical global citizens. Alongside academic preparation, we empower students to build portfolios in creative expression, research, and innovation - shaping future leaders with strong values and a forward-thinking mindset.
                            </p>


                          </div>

                          {/* Hero Right Content (Collage Picture in Arched Frame + Spinning Badge) */}
                          <div className="relative flex justify-center items-center lg:pr-8 shrink-0">
                            
                            {/* Backdrop arch accent block in pastel blue */}
                            <div className="absolute -inset-3 bg-blue-50/50 rounded-t-[14rem] rounded-b-[6rem] filter blur-md pointer-events-none" />

                            {/* Circular Rotating Badge from reference */}
                            <div className="absolute -left-10 bottom-8 w-22 h-22 z-20 select-none hidden md:block">
                              <div className="w-full h-full relative flex items-center justify-center">
                                <svg className="w-full h-full absolute animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
                                  <defs>
                                    <path id="badge-circle-path" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                                  </defs>
                                  <text className="fill-slate-600 font-sans font-black text-[7.5px] uppercase tracking-wider">
                                    <textPath href="#badge-circle-path" startOffset="0%">
                                      • BOMIS ACADEMICS • FUTURE LEADERS • CREATIVE EXCELLENCE •
                                    </textPath>
                                  </text>
                                </svg>
                                <div className="w-10 h-10 rounded-full bg-[#FCE7F3] border border-[#F472B6]/25 flex items-center justify-center text-[#F472B6] shadow-2xs">
                                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2.5 C13.5 5.5, 16.5 5.5, 18 4 C19.5 5.5, 19.5 8.5, 18 10 C19.5 11.5, 19.5 14.5, 18 16 C16.5 14.5, 13.5 14.5, 12 18.5 C10.5 14.5, 7.5 14.5, 6 16 C4.5 14.5, 4.5 11.5, 6 10 C4.5 8.5, 4.5 5.5, 6 4 C7.5 5.5, 10.5 5.5, 12 2.5 Z" fill="currentColor" fillOpacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="12" cy="10" r="2" fill="#FAF6F0" />
                                  </svg>
                                </div>
                              </div>
                            </div>

                            {/* Beautiful tall Arched/Pill crop Frame matching parent reference picture shape */}
                            <div className="relative w-56 h-72 sm:w-64 sm:h-80 lg:w-[310px] lg:h-[360px] xl:w-[350px] xl:h-[410px] rounded-t-full rounded-b-[4rem] overflow-hidden border-4 border-white shadow-xl group">
                              <LazyImage
                                src="https://res.cloudinary.com/dspezarxg/image/upload/v1784198803/IMG_2102.JPG_dwbwgq.jpg"
                                alt="High school collaboration"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            {/* Small decorative pastel circle blobs in the frame corners */}
                            <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFE0B2] opacity-80" />
                            <div className="absolute bottom-4 -right-4 w-8 h-8 rounded-full bg-[#E8F5E9] opacity-90" />
                          </div>

                        </div>

                        {/* Beautiful and Prominent Quote Banner requested by user */}
                        <div className="w-full bg-[#EAF7ED] py-3 px-6 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center select-none shadow-3xs my-2 shrink-0">
                          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_3px,transparent_3px)] [background-size:24px_24px] pointer-events-none" />
                          <div className="w-full max-w-4xl mx-auto text-center space-y-1 relative z-10">
                            <p className="font-serif italic font-black text-xs sm:text-sm md:text-[15px] text-emerald-900 leading-snug">
                              “Personalized attention, modern pedagogy, and engaging environments are ensured at every stage.”
                            </p>
                            <div className="flex items-center justify-center gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" />
                              <span className="font-sans font-extrabold text-[8px] uppercase tracking-widest text-emerald-800/80">
                                BOMIS Secondary Stage Promise
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Brand accent footer matching original design */}
                        <div className="w-full h-1.5 select-none bg-[#10B981] shrink-0 absolute bottom-0 left-0 right-0" />
                      </div>

                    </motion.div>
                  </motion.div>
                );
              }
            })()}
          </AnimatePresence>,
          document.body
        )}

      </div>
    </section>
  );
}
