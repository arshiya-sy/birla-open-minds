import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';
import { 
  ArrowLeft, 
  ArrowRight,
  ArrowUpRight,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
  Link as LinkIcon,
  Check,
  Edit,
  Save,
  FileText
} from 'lucide-react';

interface ProgramDetail {
  title: string;
  subtitle: string;
  defaultImage: string;
  defaultDetails: string;
  initialGallery: string[];
  url: string;
  cardImage?: string;
}

interface CampusHubProps {
  onSpeak: (text: string) => void;
  screenReaderEnabled: boolean;
  onOpenModal?: (type: 'calendar' | 'careers' | 'store' | 'donate' | 'tour' | 'contact' | 'search' | 'virtual-tour') => void;
  onSelectProgram?: (prog: ProgramDetail) => void;
}

const programs: ProgramDetail[] = [
  {
    title: 'Classrooms in Action',
    subtitle: 'Engaged learners, innovative teaching',
    defaultImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1784198812/IMG_2077.JPG_y0mmbj.jpg',
    defaultDetails: 'Experience high engagement and critical inquiry inside BOMIS classrooms. Students learn via collaborative projects, real-world applications, and structured guidance.',
    initialGallery: [
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198812/IMG_2077.JPG_y0mmbj.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198798/IMG_2037.JPG_ol998s.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786088668/WhatsApp_Image_2026-08-07_at_1.13.19_PM_r47wrf.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198797/IMG_2072.JPG_wyudmq.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198797/IMG_1979.JPG_kcoco4.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198805/IMG_2006.JPG_ymaw64.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198808/IMG_2056.JPG_wayl1e.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783514424/School_6_kxsjvb.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784198790/IMG_1982.JPG_izae9z.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783514422/School_4_p9mmsl.png'
    ],
    url: 'https://www.birlaopenminds.com/curriculum',
    cardImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1784198812/IMG_2077.JPG_y0mmbj.jpg'
  },
  {
    title: 'Assemblies with Purpose',
    subtitle: 'Value-building, leadership, and expression',
    defaultImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1783752641/IMG_1399_1_vxqtxk.png',
    defaultDetails: 'Our morning gatherings and special celebrations focus on shaping leadership, speaking confidence, and strong moral values in every child.',
    initialGallery: [
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783752641/IMG_1399_1_vxqtxk.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785406383/IMG_7030_yxz2zp.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785409075/IMG_1384_v9jbhz.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785409078/IMG_1117_ybwphb.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785409076/IMG_1145_a3k0wo.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783489456/MPT_2_e2d4z3.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783752569/IMG_1098.JPG_tfdtew.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783752557/IMG_1510.JPG_cjofjh.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783752579/IMG_1219.jpg_wi4ijb.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783752606/IMG_1572.JPG_d8iumm.jpg'
    ],
    url: 'https://www.birlaopenminds.com/beyond-academics',
    cardImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1783752641/IMG_1399_1_vxqtxk.png'
  },
  {
    title: 'Sports & Dance Sessions',
    subtitle: 'Energy, movement, and creative rhythm',
    defaultImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1785576715/IMG_0822_dt9agz.jpg',
    defaultDetails: 'Developing physical resilience, creative agility, teamwork, and beautiful self-expression through structured sports drills and choreographed dance programs.',
    initialGallery: [
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785576715/IMG_0822_dt9agz.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784013532/IMG_1431_ume8bb.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783489466/Skating_2_dqzpdh.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783489444/Football_1_atoldv.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783489443/Basketball_2_psfzki.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1784013531/IMG_1149_hlkcay.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1783489442/Extra_2_rmqv7p.png',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785409088/IMG_9841_c9usm0.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785409100/IMG_7483_s1p2ij.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785409102/820E0AD5-B8D2-4077-B0CC-DF1646CD96E9_owdiv5.png'
    ],
    url: 'https://www.birlaopenminds.com/sports',
    cardImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1785576715/IMG_0822_dt9agz.jpg'
  },
  {
    title: 'Tech & Innovation Labs',
    subtitle: 'Hands-on learning in science, robotics, and coding',
    defaultImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786089482/WhatsApp_Image_2026-08-07_at_1.25.04_PM_j2gbnc.jpg',
    defaultDetails: 'Step into future-ready laboratories focused on mechanical robotics, block coding, science experiments, and computational design-thinking.',
    initialGallery: [
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089482/WhatsApp_Image_2026-08-07_at_1.25.04_PM_j2gbnc.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089950/WhatsApp_Image_2026-08-07_at_1.35.25_PM_hkqeaw.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089482/WhatsApp_Image_2026-08-07_at_1.25.05_PM_1_sfqpbt.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089481/WhatsApp_Image_2026-08-07_at_1.25.06_PM_s7vhrz.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089481/WhatsApp_Image_2026-08-07_at_1.25.07_PM_zvrslz.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089481/WhatsApp_Image_2026-08-07_at_1.25.06_PM_1_w5ed0d.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089953/WhatsApp_Image_2026-08-07_at_1.35.07_PM_bubdqd.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786089482/WhatsApp_Image_2026-08-07_at_1.25.05_PM_q3vdfh.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786095089/WhatsApp_Image_2026-08-07_at_2.11.17_PM_qa1aet.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786092963/WhatsApp_Image_2026-08-07_at_2.22.52_PM_urld6c.jpg'
    ],
    url: 'https://www.birlaopenminds.com/facilities',
    cardImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786089482/WhatsApp_Image_2026-08-07_at_1.25.04_PM_j2gbnc.jpg'
  },
  {
    title: 'Parents Interaction',
    subtitle: 'Engaged community, shared pride, lasting bonds',
    defaultImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786173156/WhatsApp_Image_2026-08-08_at_12.40.46_PM_tri2vk.jpg',
    defaultDetails: 'Experience our thriving parent community through collaborative activities, workshops, parent-teacher forums, and interactive celebrations at BOMIS.',
    initialGallery: [
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173156/WhatsApp_Image_2026-08-08_at_12.40.46_PM_tri2vk.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173155/WhatsApp_Image_2026-08-08_at_12.39.49_PM_ofyiwh.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173155/WhatsApp_Image_2026-08-08_at_12.39.56_PM_om2pb1.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173155/WhatsApp_Image_2026-08-08_at_12.39.48_PM_nzjflc.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173155/WhatsApp_Image_2026-08-08_at_12.40.09_PM_ibuea9.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173155/WhatsApp_Image_2026-08-08_at_12.39.50_PM_duzdqg.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173153/WhatsApp_Image_2026-08-08_at_12.39.52_PM_juqawp.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173153/WhatsApp_Image_2026-08-08_at_12.40.05_PM_szrcwi.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173153/WhatsApp_Image_2026-08-08_at_12.40.06_PM_w6thts.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1786173153/WhatsApp_Image_2026-08-08_at_12.40.08_PM_1_cljafe.jpg'
    ],
    url: 'https://www.birlaopenminds.com/testimonials',
    cardImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1786173156/WhatsApp_Image_2026-08-08_at_12.40.46_PM_tri2vk.jpg'
  },
  {
    title: 'Eco-Club & Green Causes',
    subtitle: 'Empowering pupils to lead carbon-neutral recycling drives and global green advocacy.',
    defaultImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1785416161/IMG_6120_hz2mzz.jpg',
    defaultDetails: 'Our Eco-Club inspires real environmental action. Students participate in waste management projects, solar studies, local organic planting, and nature awareness programs.',
    initialGallery: [
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416161/IMG_6120_hz2mzz.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416161/IMG_6110_bm3ipc.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416139/IMG_6140_xyt1lr.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416138/IMG_6158_hcet3w.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416136/IMG_6152_fypm2l.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416138/IMG_6159_jymz5t.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416134/IMG_6130_de7hw3.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416134/IMG_6118_isaqja.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416134/IMG_6162_wmbtcy.jpg',
      'https://res.cloudinary.com/dspezarxg/image/upload/v1785416136/IMG_6156_dfzgd9.jpg'
    ],
    url: 'https://www.birlaopenminds.com/beyond-academics',
    cardImage: 'https://res.cloudinary.com/dspezarxg/image/upload/v1785416161/IMG_6120_hz2mzz.jpg'
  }
];

export default function CampusHub({ onSpeak, screenReaderEnabled, onSelectProgram }: CampusHubProps) {
  const [selectedProg, setSelectedProg] = useState<ProgramDetail | null>(null);

  // Dynamic user input state for the current program
  const [currentDetails, setCurrentDetails] = useState('');
  const [currentGallery, setCurrentGallery] = useState<string[]>([]);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  
  // Photo adding state
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isAddingPhoto, setIsAddingPhoto] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Load custom user changes from localStorage whenever a program is selected
  useEffect(() => {
    if (selectedProg) {
      const storageKey = `bomis_program_v24_${selectedProg.title.replace(/\s+/g, '_')}`;
      const savedData = localStorage.getItem(storageKey);
      
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          setCurrentDetails(parsed.details || selectedProg.defaultDetails);
          setCurrentGallery(parsed.gallery || selectedProg.initialGallery);
        } catch (e) {
          setCurrentDetails(selectedProg.defaultDetails);
          setCurrentGallery(selectedProg.initialGallery);
        }
      } else {
        setCurrentDetails(selectedProg.defaultDetails);
        setCurrentGallery(selectedProg.initialGallery);
      }
      setIsEditingDetails(false);
      setImageUrlInput('');
      setIsAddingPhoto(false);
      setFeedbackMsg('');
    }
  }, [selectedProg]);

  // Save current dynamic program state to localStorage
  const saveProgramState = (updatedDetails: string, updatedGallery: string[]) => {
    if (!selectedProg) return;
    const storageKey = `bomis_program_v24_${selectedProg.title.replace(/\s+/g, '_')}`;
    const dataToSave = {
      details: updatedDetails,
      gallery: updatedGallery
    };
    localStorage.setItem(storageKey, JSON.stringify(dataToSave));
  };

  const handleOpenProgramPage = (prog: ProgramDetail) => {
    setSelectedProg(prog);
    document.getElementById('campus-press-releases')?.scrollIntoView({ behavior: 'smooth' });
    if (screenReaderEnabled) {
      onSpeak(`Opening detailed page for ${prog.title}. You can view gallery, write custom details, and upload photos.`);
    }
  };

  const handleCloseProgramPage = () => {
    setSelectedProg(null);
    document.getElementById('campus-press-releases')?.scrollIntoView({ behavior: 'smooth' });
    if (screenReaderEnabled) {
      onSpeak(`Returned to the main glimpses view.`);
    }
  };

  // Save details handler
  const handleSaveDetails = () => {
    setIsEditingDetails(false);
    saveProgramState(currentDetails, currentGallery);
    showFeedback('Details updated successfully!');
    if (screenReaderEnabled) {
      onSpeak('Saved updated program details.');
    }
  };

  // Add custom photo URL
  const handleAddPhotoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrlInput.trim()) return;

    const updatedGallery = [...currentGallery, imageUrlInput.trim()];
    setCurrentGallery(updatedGallery);
    saveProgramState(currentDetails, updatedGallery);
    setImageUrlInput('');
    setIsAddingPhoto(false);
    showFeedback('Photo added successfully!');
    if (screenReaderEnabled) {
      onSpeak('New photo URL added to the gallery.');
    }
  };

  // Handle local picture upload (Base64 conversion)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const updatedGallery = [...currentGallery, base64String];
      setCurrentGallery(updatedGallery);
      saveProgramState(currentDetails, updatedGallery);
      showFeedback('Local photo uploaded & saved!');
      if (screenReaderEnabled) {
        onSpeak('Dynamic local file converted and added to gallery.');
      }
    };
    reader.readAsDataURL(file);
  };

  // Delete photo handler
  const handleDeletePhoto = (indexToDelete: number) => {
    const updatedGallery = currentGallery.filter((_, idx) => idx !== indexToDelete);
    setCurrentGallery(updatedGallery);
    saveProgramState(currentDetails, updatedGallery);
    showFeedback('Photo removed from page.');
    if (screenReaderEnabled) {
      onSpeak('Photo deleted.');
    }
  };

  const showFeedback = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => {
      setFeedbackMsg('');
    }, 3000);
  };

  const isDetailed = !!selectedProg;

  return (
    <section 
      id="campus-press-releases" 
      className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always relative flex flex-col justify-center py-4 sm:py-6 lg:py-4 bg-white border-t border-b border-gray-200/50 overflow-hidden"
    >
      <div className="w-full max-w-[90vw] mx-auto px-4 sm:px-6 md:px-10 lg:px-12">
        {/* Header Block styled precisely like the reference layout */}
        <div className="space-y-1 text-left border-b border-gray-200/80 pb-2 mb-2 md:mb-3">
          <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl lg:text-[26px] text-gray-950 tracking-tight leading-tight max-w-4xl">
            Glimpse Into A Day at BOMIS
          </h2>
          <p className="font-sans text-xs sm:text-[13px] md:text-sm text-gray-700 font-normal leading-relaxed max-w-5xl pt-0.5">
            Swipe through a curated collection that captures the essence of holistic education at Birla Open Minds. Click any card below to explore its live interactive page.
          </p>
        </div>

        {/* 6-Column Grid - Premium Editorial Cards with Reference Styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 pt-1 pb-2">
          {programs.map((prog, index) => {
            const isSelected = selectedProg?.title === prog.title;
            const staggerClass = '';

            // Premium, perfectly unified theme for all 6 cards to guarantee consistent font color, size, and design
            const currentTheme = {
              bg: 'bg-slate-900',
              overlay: 'bg-gradient-to-t from-black/95 via-black/55 to-black/5 group-hover:from-black/100 group-hover:via-black/65 group-hover:to-black/15',
              text: 'text-white',
              border: 'border-white/10 hover:shadow-lg hover:shadow-black/25',
              arrow: 'text-white/90'
            };

            return (
              <motion.div 
                key={`${prog.title}-${index}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
                  zIndex: 10
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`rounded-[1.25rem] md:rounded-[1.5rem] p-3 sm:p-3.5 min-h-[150px] h-[170px] md:h-[185px] lg:h-[190px] flex flex-col justify-end cursor-pointer transition-all duration-300 relative select-none border group overflow-hidden ${currentTheme.bg} ${staggerClass} ${currentTheme.border} ${
                  isSelected 
                    ? 'ring-4 ring-offset-2 ring-blue-500 shadow-lg scale-[1.03] z-10' 
                    : 'hover:shadow-md'
                }`}
                onClick={() => {
                  if (onSelectProgram) {
                    onSelectProgram(prog);
                  } else {
                    handleOpenProgramPage(prog);
                  }
                }}
              >
                {/* Background image fully visible, shifted downwards (object-[center_15%]) so heads are not cut off */}
                {prog.cardImage && (
                  <LazyImage 
                    src={prog.cardImage} 
                    alt="" 
                    className="absolute inset-0 w-full h-full object-cover object-[center_15%] opacity-100 pointer-events-none select-none transition-all duration-500 group-hover:scale-105 z-0"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Cohesive beautiful color overlay from the palette */}
                <div className={`absolute inset-0 z-5 transition-opacity duration-300 ${currentTheme.overlay}`} />

                {/* Text Content - Unified display styling, size, and pristine font colors across all 6 cards */}
                <div className={`text-left relative z-10 ${currentTheme.text} space-y-1`}>
                  <h3 className="font-sans font-extrabold text-[11px] sm:text-[11.5px] md:text-[12px] tracking-tight leading-snug text-white">
                    {prog.title}
                  </h3>

                  {/* Elegant "Click here" Link at the bottom - fully aligned and styled identical for all cards */}
                  <div className="pt-1 border-t border-white/15 flex items-center justify-between">
                    <span className="text-[9px] md:text-[9.5px] font-sans font-bold tracking-tight underline decoration-white/30 decoration-1 underline-offset-4 group-hover:decoration-white transition-all text-white/90">
                      Click here
                    </span>
                  </div>
                </div>

                {/* Active Indicator dot */}
                {isSelected && (
                  <div className="absolute bottom-3 right-4 flex items-center gap-1 bg-white text-slate-950 text-[7px] font-mono px-1.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse z-20">
                    <span>Active</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Highlighted Section Quote with simple, elegant styling */}
        <div className="mt-4 mb-2 text-center max-w-5xl mx-auto px-4">
          <p className="font-display font-bold text-[#0B1B3D] text-xs sm:text-sm md:text-base tracking-tight leading-relaxed sm:whitespace-nowrap">
            "Each frame tells a story of confidence, curiosity, and community the BOMIS way."
          </p>
        </div>

        {/* Dynamic Detail View loaded DIRECTLY BELOW the cards */}
        <AnimatePresence mode="wait">
          {selectedProg && (
            <motion.div
              id="program-detail-section"
              key={selectedProg.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white rounded-[2.5rem] border border-gray-100 p-6 md:p-10 shadow-md space-y-8 mt-12 scroll-mt-24 text-left"
            >
              {/* Dynamic Notification Toast */}
              {feedbackMsg && (
                <div className="fixed top-24 right-4 z-50 bg-slate-900 text-white text-xs px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
                  <Check className="w-4 h-4 text-[#85A2B9]" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {/* Navigation Back Header & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
                <button 
                  onClick={handleCloseProgramPage}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-800 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none"
                  style={{ touchAction: 'manipulation' }}
                >
                  <ArrowLeft className="w-4 h-4 text-gray-700" />
                  Close Section
                </button>
                
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold bg-gray-50 px-2.5 py-1 rounded border border-gray-100">
                    Live Program Experience
                  </span>
                </div>
              </div>

              {/* Dynamic Page Header */}
              <div className="space-y-2 max-w-3xl pb-2">
                <h1 className="font-sans font-black text-2xl md:text-3xl text-gray-950 tracking-tight leading-snug">
                  {selectedProg.title}
                </h1>
                <p className="font-sans text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                  {selectedProg.subtitle}
                </p>
              </div>

              {/* Dynamic Pictures Grid (Showing exactly 6 pictures) */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                  {Array.from({ length: 6 }).map((_, index) => {
                    const imgSrc = currentGallery[index] || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800';
                    return (
                      <div 
                        key={index}
                        className="group relative aspect-video bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                      >
                        <LazyImage 
                          src={imgSrc} 
                          alt={`${selectedProg.title} gallery image ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Hover action bar overlay to delete or change */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                          <button
                            onClick={() => handleDeletePhoto(index)}
                            className="p-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 focus:outline-none cursor-pointer"
                            title="Delete Photo"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Editable/Interactive description custom state details */}
              <div className="bg-gray-50 rounded-2xl p-5 md:p-6 border border-gray-100 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2 font-mono">
                    <FileText className="w-4 h-4 text-gray-500" />
                    Custom Program Details
                  </h4>
                  <button 
                    onClick={() => {
                      if (isEditingDetails) {
                        handleSaveDetails();
                      } else {
                        setIsEditingDetails(true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#85A2B9] bg-[#D5E4F0] hover:bg-[#BFD4E5] px-3 py-1 rounded-lg transition-colors"
                  >
                    {isEditingDetails ? (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        Save Details
                      </>
                    ) : (
                      <>
                        <Edit className="w-3.5 h-3.5" />
                        Edit Copy
                      </>
                    )}
                  </button>
                </div>

                {isEditingDetails ? (
                  <div className="space-y-3">
                    <textarea
                      value={currentDetails}
                      onChange={(e) => setCurrentDetails(e.target.value)}
                      className="w-full min-h-[100px] text-xs p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#85A2B9] text-gray-800"
                      placeholder="Write custom details for this program..."
                    />
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => setIsEditingDetails(false)}
                        className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 text-[10px] font-bold rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSaveDetails}
                        className="px-3 py-1 bg-gray-900 hover:bg-gray-800 text-white text-[10px] font-bold rounded-lg transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="font-sans text-xs sm:text-sm text-gray-700 leading-relaxed font-light font-sans">
                    {currentDetails}
                  </p>
                )}
              </div>

              {/* Minimal Interactive Control Bar at the bottom */}
              <div className="pt-4 border-t border-gray-100 flex flex-col items-center gap-4">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button 
                    onClick={handleCloseProgramPage}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 active:bg-gray-950 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm focus:outline-none"
                    style={{ touchAction: 'manipulation' }}
                  >
                    <ArrowLeft className="w-4 h-4 text-white" />
                    Close Details
                  </button>

                  <button
                    onClick={() => setIsAddingPhoto(!isAddingPhoto)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#85A2B9] hover:bg-[#092b52] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer focus:outline-none animate-bounce"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Showcase Image
                  </button>

                  <button
                    onClick={() => {
                      const updatedGallery = selectedProg.initialGallery;
                      setCurrentGallery(updatedGallery);
                      saveProgramState(currentDetails, updatedGallery);
                      showFeedback('Reset gallery to default!');
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors cursor-pointer focus:outline-none"
                  >
                    Reset Gallery
                  </button>
                </div>

                {/* Collapsible Photo Adder */}
                <AnimatePresence>
                  {isAddingPhoto && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="w-full max-w-2xl overflow-hidden bg-slate-50 rounded-2xl border border-gray-200 p-4 space-y-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white rounded-xl p-3 border border-gray-100 flex flex-col items-center justify-center text-center space-y-2">
                          <Upload className="w-6 h-6 text-slate-800" />
                          <h4 className="text-xs font-semibold text-gray-800">Upload Device Photo</h4>
                          <p className="text-[10px] text-gray-400 font-light">Choose a file from your system</p>
                          <label className="cursor-pointer bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors inline-block">
                            Choose Image
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleFileUpload} 
                              className="hidden" 
                            />
                          </label>
                        </div>

                        <form onSubmit={handleAddPhotoUrl} className="bg-white rounded-xl p-3 border border-gray-100 flex flex-col justify-center space-y-2">
                          <div className="flex items-center gap-1 text-xs font-semibold text-gray-800">
                            <LinkIcon className="w-4 h-4 text-slate-800" />
                            <span>Paste Image Web URL</span>
                          </div>
                          <input 
                            type="url" 
                            value={imageUrlInput}
                            onChange={(e) => setImageUrlInput(e.target.value)}
                            placeholder="https://images.unsplash.com/..." 
                            className="w-full text-[11px] p-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-slate-800"
                          />
                          <button 
                            type="submit"
                            className="w-full bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-bold py-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            Add URL
                          </button>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
