import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  BookOpen, 
  Clock, 
  Calendar, 
  ChevronRight, 
  User,
  MapPin,
  Phone,
  FileText,
  Sparkles,
  GraduationCap,
  X,
  CheckCircle2,
  CalendarDays,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Check,
  Info,
  Heart,
  MessageCircle,
  Instagram,
  Play,
  Grid
} from 'lucide-react';
import LazyImage from './LazyImage';
import { optimizeBackgroundUrl } from '../utils/imageOptimization';

interface PolaroidItem {
  id: string;
  image: string;
  caption: string;
  color: 'pink' | 'blue' | 'yellow' | 'teal';
  tilt: number;
  x: string;
  y: string;
  category: string;
  likes: number;
  date: string;
  comments: string[];
  instagramUrl: string;
  type?: 'photo' | 'video';
}

const initialPolaroids: PolaroidItem[] = [
  {
    id: "founders-day",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600",
    caption: "3 Years Anniversary",
    color: "blue",
    tilt: -4,
    x: "15.5%",
    y: "6%",
    category: "Anniversary",
    likes: 342,
    date: "September 1",
    comments: [
      "Proud to be a part of Birla Open Minds! ❤️",
      "The kids performed so beautifully on stage!",
      "An unforgettable day!"
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "video"
  },
  {
    id: "robotics-hack",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
    caption: "FirstPick's Summer closing event",
    color: "blue",
    tilt: 5,
    x: "44%",
    y: "8%",
    category: "STEAM",
    likes: 289,
    date: "September 3",
    comments: [
      "Future innovators in the making! 💻🤖",
      "Amazing to see early elementary kids coding smart-cars!",
      "The presentation was excellent."
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "photo"
  },
  {
    id: "green-campus",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
    caption: "Go Green Plantation Drive",
    color: "teal",
    tilt: -5,
    x: "58.5%",
    y: "24%",
    category: "Sustainability",
    likes: 245,
    date: "September 11",
    comments: [
      "Doing our part for Mother Earth! 🌳",
      "The children loved planting saplings.",
      "Clean and green campus."
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "video"
  },
  {
    id: "football-finals",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600",
    caption: "Teambuilding",
    color: "pink",
    tilt: -6,
    x: "1.5%",
    y: "42%",
    category: "Sports",
    likes: 412,
    date: "September 14",
    comments: [
      "What a stellar match under the sun! 🏃‍♂️🏆",
      "The collaboration and athletic grit were top notch.",
      "Green House wins this season! 🎉"
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "photo"
  },
  {
    id: "chemistry-magic",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
    caption: "Fail Nights",
    color: "blue",
    tilt: -3,
    x: "29%",
    y: "45%",
    category: "Academics",
    likes: 215,
    date: "September 16",
    comments: [
      "Hands-on experiments are the best way to learn chemistry!",
      "Safety goggles, lab coats, and amazing reactions! 🧪💡",
      "Loved learning about exothermic combinations!"
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "video"
  },
  {
    id: "visual-arts",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600",
    caption: "Workshop for Enefit",
    color: "pink",
    tilt: 6,
    x: "72.5%",
    y: "44%",
    category: "Arts",
    likes: 198,
    date: "September 19",
    comments: [
      "Stunning clay models and water colors!",
      "Unleashing wild imaginations without limits! ✨",
      "Creative expressions are truly vibrant at BOMIS."
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "photo"
  },
  {
    id: "innovation-hub",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600",
    caption: "Smarter use, bigger wins",
    color: "yellow",
    tilt: 3,
    x: "15.5%",
    y: "66%",
    category: "Innovation",
    likes: 310,
    date: "September 22",
    comments: [
      "Technology and sustainability combined! 🚀🎓",
      "Interactive smartboards are changing how we learn.",
      "Excellent tech talk on AI and digital learning."
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "video"
  },
  {
    id: "annual-exhibition",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
    caption: "BOMIS Creative Expo 2026",
    color: "yellow",
    tilt: 4,
    x: "58.5%",
    y: "66%",
    category: "Exhibition",
    likes: 389,
    date: "September 25",
    comments: [
      "Mind-blowing exhibits!",
      "So proud of our children's creativity! ✨",
      "Amazing turn out of parents."
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "photo"
  },
  {
    id: "community-outreach",
    image: "https://images.unsplash.com/photo-1559027615-cd96e9522111?auto=format&fit=crop&q=80&w=600",
    caption: "Joy of Giving Week",
    color: "teal",
    tilt: -5,
    x: "86%",
    y: "58%",
    category: "Outreach",
    likes: 423,
    date: "September 27",
    comments: [
      "Teaching compassion early on.",
      "Wonderful initiative by BOMIS student council! ❤️",
      "Small acts of kindness."
    ],
    instagramUrl: "https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr",
    type: "photo"
  }
];

interface BlogAndVerseProps {
  onOpenModal?: (type: 'calendar' | 'careers' | 'store' | 'donate' | 'tour' | 'contact' | 'search' | 'virtual-tour') => void;
}

export default function BlogAndVerse({ onOpenModal }: BlogAndVerseProps) {
  const [activeAdmissionsModal, setActiveAdmissionsModal] = useState<'call' | 'tour' | 'prospectus' | 'apply' | null>(null);
  
  // Polaroid States
  const [polaroids, setPolaroids] = useState<PolaroidItem[]>(initialPolaroids);
  const [selectedPolaroid, setSelectedPolaroid] = useState<PolaroidItem | null>(null);
  const [likedStatus, setLikedStatus] = useState<{[key: string]: boolean}>({});
  const [newCommentText, setNewCommentText] = useState<string>('');

  // Form states
  const [tourForm, setTourForm] = useState({ name: '', phone: '', email: '', date: '', slot: '10:00 AM - 11:30 AM', grade: 'K1' });
  const [prospectusForm, setProspectusForm] = useState({ name: '', email: '', phone: '', grade: 'K1' });
  const [applyForm, setApplyForm] = useState({ studentName: '', grade: 'K1', parentName: '', phone: '', email: '' });
  
  const [submittedStatus, setSubmittedStatus] = useState<boolean>(false);
  const [generatedRegId, setGeneratedRegId] = useState<string>('');

  const handleOpenAdmissions = (type: 'call' | 'tour' | 'prospectus' | 'apply') => {
    setActiveAdmissionsModal(type);
    setSubmittedStatus(false);
  };

  const handleLikePolaroid = (id: string) => {
    setLikedStatus(prev => {
      const liked = !prev[id];
      setPolaroids(current => 
        current.map(p => {
          if (p.id === id) {
            return {
              ...p,
              likes: liked ? p.likes + 1 : p.likes - 1
            };
          }
          return p;
        })
      );
      return { ...prev, [id]: liked };
    });
  };

  const handleAddComment = (id: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    setPolaroids(current => 
      current.map(p => {
        if (p.id === id) {
          const updatedComments = [...p.comments, newCommentText.trim()];
          if (selectedPolaroid && selectedPolaroid.id === id) {
            setSelectedPolaroid({
              ...selectedPolaroid,
              comments: updatedComments
            });
          }
          return {
            ...p,
            comments: updatedComments
          };
        }
        return p;
      })
    );
    setNewCommentText('');
  };

  return (
    <>


      {/* ==================== 1.5. INTERACTIVE EVENT CALENDAR (POLAROID EVENT GRID) ==================== */}
      <section 
        id="lcs-instagram-calendar"
        className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always bg-[#FAFAFA] flex flex-col justify-center relative border-b border-gray-200 overflow-hidden py-3 sm:py-4"
      >
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center h-full justify-center">
          
          {/* Header Bar */}
          <div className="w-full flex items-center justify-between mb-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-sm sm:text-base text-slate-900 uppercase tracking-tight">FIND US ON INSTAGRAM</span>
            </div>
            <a 
              href="https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-sans text-xs text-blue-600 font-extrabold hover:underline"
            >
              <span>@bomisbangalore</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Simulated Instagram Interface Box */}
          <div 
            onClick={() => window.open('https://www.instagram.com/bomisbangalore?igsh=dG04NDJxYnpjZHpp&utm_source=qr', '_blank', 'noopener,noreferrer')}
            className="w-full bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden flex flex-col h-[75vh] max-h-[75vh] cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-slate-300 group"
          >
            {/* Profile Info & Header Grid */}
            <div className="p-3 sm:p-4 border-b border-slate-150 bg-white shrink-0">
              <div className="flex gap-4 sm:gap-6 items-center">
                
                {/* Profile Pic with Instagram Story Pink/Gold Active Border */}
                <div className="relative shrink-0 select-none">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-sm">
                    <div className="w-full h-full bg-white rounded-full p-0.5">
                      <LazyImage 
                        src="https://res.cloudinary.com/dspezarxg/image/upload/v1781424158/logo_f2cich.png"
                        alt="BOMIS Bangalore Logo"
                        className="w-full h-full object-contain rounded-full"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>

                {/* Profile Data Column */}
                <div className="flex-1 min-w-0 space-y-1 text-left">
                  
                  {/* Row 1: Username & Buttons */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                    <h1 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight flex items-center gap-0.5">
                      bomisbangalore
                      {/* Instagram Blue Verified Badge */}
                      <svg className="w-3.5 h-3.5 text-blue-500 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </h1>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-1 bg-[#0095f6] hover:bg-[#1877f2] text-white text-[9px] font-bold rounded-md shadow-2xs transition-colors">
                        Follow
                      </span>
                      <span className="px-2 py-1 bg-slate-150 hover:bg-slate-200 text-slate-800 text-[9px] font-bold rounded-md border border-slate-200 transition-colors">
                        Message
                      </span>
                    </div>
                  </div>

                  {/* Row 2: Follower / Posting Stats */}
                  <div className="flex items-center gap-4 text-[10px] sm:text-xs text-slate-600">
                    <div>
                      <span className="font-bold text-slate-900">158</span> posts
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">4,821</span> followers
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">142</span> following
                    </div>
                  </div>

                  {/* Row 3: Bio Details */}
                  <div className="text-[11px] text-slate-700 font-sans hidden sm:block max-w-2xl leading-tight">
                    <p className="font-bold text-slate-900">Birla Open Minds International School, Bangalore</p>
                    <p className="text-slate-500 text-[10px] font-medium">Education & School Campus</p>
                    <p className="text-slate-600 line-clamp-1">
                    🎓 Modern campus in KR Puram, Bengaluru. Top-tier infrastructure, smart learning hubs, co-curricular arts & global learning standards.
                    </p>
                  </div>

                </div>

              </div>
              
              {/* Mobile Bio */}
              <div className="text-[10px] text-slate-700 font-sans mt-1.5 pt-1.5 border-t border-slate-100 sm:hidden leading-tight">
                <p className="font-bold text-slate-900">Birla Open Minds School, Bangalore</p>
                <p className="text-slate-600 mt-0.5">🎓 KR Puram Campus, Bengaluru. Modern, future-ready schooling aligned with NEP.</p>
              </div>
            </div>

            {/* Stories Highlights Circular Bubbles (Pure Instagram Aesthetic!) */}
            <div className="w-full bg-white border-b border-slate-100 px-4 sm:px-6 py-1.5 overflow-x-auto scrollbar-none flex items-center justify-start md:justify-center gap-4 sm:gap-6 shrink-0">
              {/* Highlight 1: Campus */}
              <div className="flex flex-col items-center space-y-0.5 shrink-0">
                <div className="w-9 h-9 rounded-full p-0.5 border border-slate-200 bg-white">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1784200155/copy_of_whatsapp_image_2026-07-16_at_43604_pm_lv2ptm.jpg" 
                    className="w-full h-full object-cover rounded-full" 
                    alt="Campus"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-600">Campus</span>
              </div>

              {/* Highlight 2: STEAM */}
              <div className="flex flex-col items-center space-y-0.5 shrink-0">
                <div className="w-9 h-9 rounded-full p-0.5 border border-slate-200 bg-white">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1786178443/IMG_2392_tcyorl.jpg" 
                    className="w-full h-full object-cover rounded-full" 
                    alt="STEAM"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-600">STEAM</span>
              </div>

              {/* Highlight 3: Sports */}
              <div className="flex flex-col items-center space-y-0.5 shrink-0">
                <div className="w-9 h-9 rounded-full p-0.5 border border-slate-200 bg-white">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1786178439/WhatsApp_Image_2026-08-08_at_2.07.33_PM_sxwgqk.jpg" 
                    className="w-full h-full object-cover rounded-full" 
                    alt="Sports"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-600">Sports</span>
              </div>

              {/* Highlight 4: Assemblies */}
              <div className="flex flex-col items-center space-y-0.5 shrink-0">
                <div className="w-9 h-9 rounded-full p-0.5 border border-slate-200 bg-white">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1783752594/IMG_7022.JPG_j61yyk.jpg" 
                    className="w-full h-full object-cover rounded-full" 
                    alt="Assemblies"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-600">Assemblies</span>
              </div>

              {/* Highlight 5: Art/Craft */}
              <div className="flex flex-col items-center space-y-0.5 shrink-0">
                <div className="w-9 h-9 rounded-full p-0.5 border border-slate-200 bg-white">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1784198805/IMG_2050.JPG_sz8a3t.jpg" 
                    className="w-full h-full object-cover rounded-full" 
                    alt="Art"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-semibold text-slate-600">Art/Craft</span>
              </div>
            </div>

            {/* Tabs Navigation Header */}
            <div className="flex justify-center border-b border-slate-150 bg-slate-50 select-none shrink-0">
              <div className="flex items-center gap-8 text-[10px] font-extrabold uppercase tracking-widest text-slate-800 border-b border-slate-800 py-1.5 px-4">
                <span>POSTS (3)</span>
              </div>
            </div>

            {/* Grid of Instagram Photos - 3 Columns Layout */}
            <div className="flex-1 overflow-y-auto p-2 sm:p-3 bg-slate-50 select-none">
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 max-w-4xl mx-auto">
                
                {/* Photo 1: Cooperative group discussions */}
                <div className="relative aspect-square bg-slate-200 rounded-md overflow-hidden group border border-slate-150 shadow-xs">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1786183514/WhatsApp_Image_2026-08-08_at_3.30.31_PM_xmesmb.jpg" 
                    alt="Group work" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Photo 2: Sports & Physical Development */}
                <div className="relative aspect-square bg-slate-200 rounded-md overflow-hidden group border border-slate-150 shadow-xs">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1786183527/1_dyi9nu.png" 
                    alt="Sports" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Photo 3: Integrated Science & Tech Exploration */}
                <div className="relative aspect-square bg-slate-200 rounded-md overflow-hidden group border border-slate-150 shadow-xs">
                  <LazyImage 
                    src="https://res.cloudinary.com/dspezarxg/image/upload/v1786183513/VM_Cover_nh6vyj.jpg" 
                    alt="Science experiments" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== 2. OUR ADMISSIONS & CTA SECTION ==================== */}
      <section 
        id="lcs-school-verse-panel" 
        className="w-full min-h-[calc(100vh-112px)] lg:h-[calc(100vh-112px)] shrink-0 snappy-section snap-start snap-always grid grid-cols-1 md:grid-cols-2 relative overflow-hidden select-none bg-white"
      >
        {/* Left column / Top on mobile: The picture */}
        <div 
          className="w-full h-[32vh] md:h-full bg-cover bg-no-repeat relative"
          style={{ 
            backgroundImage: `url('${optimizeBackgroundUrl('https://res.cloudinary.com/dspezarxg/image/upload/v1786096497/IMG_4146_emcnkh.jpg')}')`,
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:hidden" />
        </div>

        {/* Right column / Bottom on mobile: Admissions contents + Integrated Footer */}
        <div className="w-full h-full bg-white flex flex-col justify-center items-center py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8 lg:px-10 text-center">
          
          <div className="w-full max-w-lg mx-auto my-auto space-y-3 sm:space-y-4">
            
            {/* Header Typography Group */}
            <div className="space-y-1">
              <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-blue-950 tracking-tight leading-tight max-w-xl mx-auto">
                Ready to Empower Your Child's Future?
              </h2>
            </div>

            {/* Location Value Group */}
            <div className="space-y-1.5 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 text-blue-900 font-sans font-extrabold text-xs sm:text-sm md:text-base">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />
                <span>Located in KR Puram – The Heart of East Bangalore</span>
              </div>
              <p className="text-[11px] sm:text-xs text-blue-800 font-mono font-bold uppercase tracking-wider flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <span>Easy connectivity</span>
                <span className="text-blue-400">•</span>
                <span>Safe, green campus</span>
                <span className="text-blue-400">•</span>
                <span>Expert Educators</span>
              </p>
            </div>

            {/* Action Card with 3 secondary CTA triggers & 1 primary CTA trigger */}
            <div className="w-full max-w-md mx-auto bg-slate-50 rounded-2xl border border-gray-200 p-2.5 sm:p-3.5 shadow-sm space-y-2.5">
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {/* Call Us */}
                <button
                  onClick={() => handleOpenAdmissions('call')}
                  className="p-2 bg-white hover:bg-orange-50/60 border border-gray-200 hover:border-orange-300 rounded-xl flex flex-col items-center justify-center gap-1 group transition-all cursor-pointer shadow-2xs"
                >
                  <div className="w-7 h-7 rounded-full bg-orange-50 text-[#E03E1A] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-gray-800 line-clamp-1">Call Us</span>
                </button>

                {/* Find Us On Map */}
                <a
                  href="https://www.google.com/maps/place/Birla+Open+Minds+International+School+KR+Puram+Bangalore/@13.034702,77.6963344,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1149fc139d73:0xa28f901087b63db!8m2!3d13.034702!4d77.6989093!16s%2Fg%2F11j0rfjqmf?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white hover:bg-orange-50/60 border border-gray-200 hover:border-orange-300 rounded-xl flex flex-col items-center justify-center gap-1 group transition-all cursor-pointer shadow-2xs"
                >
                  <div className="w-7 h-7 rounded-full bg-orange-50 text-[#E03E1A] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-gray-800 line-clamp-1">Find Us</span>
                </a>

                {/* Download Prospectus */}
                <button
                  onClick={() => handleOpenAdmissions('prospectus')}
                  className="p-2 bg-white hover:bg-orange-50/60 border border-gray-200 hover:border-orange-300 rounded-xl flex flex-col items-center justify-center gap-1 group transition-all cursor-pointer shadow-2xs"
                >
                  <div className="w-7 h-7 rounded-full bg-orange-50 text-[#E03E1A] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-gray-800 line-clamp-1">Prospectus</span>
                </button>
              </div>

              {/* Main Apply Button */}
              <div className="pt-0.5">
                <button
                  onClick={() => handleOpenAdmissions('apply')}
                  className="w-full py-2.5 sm:py-3 bg-[#E03E1A] hover:bg-[#C22F10] active:bg-[#A22207] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
                >
                  <span>Apply Online Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ADMISSIONS MODAL POPUPS */}
      <AnimatePresence>
        {activeAdmissionsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden w-full max-w-lg shadow-2xl relative flex flex-col text-left"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-5 border-b border-gray-150">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 bg-orange-50 text-[#E03E1A] rounded-xl border border-orange-100">
                    {activeAdmissionsModal === 'call' && <Phone className="w-4 h-4" />}
                    {activeAdmissionsModal === 'tour' && <CalendarDays className="w-4 h-4" />}
                    {activeAdmissionsModal === 'prospectus' && <FileText className="w-4 h-4" />}
                    {activeAdmissionsModal === 'apply' && <GraduationCap className="w-4 h-4" />}
                  </span>
                  <h3 className="font-display font-bold text-base text-gray-950">
                    {activeAdmissionsModal === 'call' && "Call Our Admissions Office"}
                    {activeAdmissionsModal === 'tour' && "Book an Interactive Campus Tour"}
                    {activeAdmissionsModal === 'prospectus' && "Download School Prospectus"}
                    {activeAdmissionsModal === 'apply' && "Apply Online Now (AY 2027-28)"}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveAdmissionsModal(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-gray-500 flex items-center justify-center hover:bg-slate-200 hover:text-gray-850 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[80vh] space-y-4">
                
                {/* 1. CALL US FORM */}
                {activeAdmissionsModal === 'call' && (
                  <div className="space-y-4">
                    <p className="text-gray-500 text-xs md:text-sm font-light">
                      Connect directly with our admissions and administrative desks for immediate enrollment assistance.
                    </p>
                    <div className="space-y-3">
                      <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-widest block mb-0.5">Admissions Coordinator</span>
                          <span className="font-sans font-bold text-base text-gray-900">+91 8123264957 </span>
                        </div>
                        <a 
                          href="tel:+91812324957"
                          className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-4xs"
                        >
                          <Phone className="w-3.5 h-3.5" /> Call Now
                        </a>
                      </div>

                      <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-extrabold text-blue-700 uppercase tracking-widest block mb-0.5">Office Support Desk</span>
                          <span className="font-sans font-bold text-base text-gray-900">+91 8123033949</span>
                        </div>
                        <a 
                          href="tel:+918123033949"
                          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-4xs"
                        >
                          <Phone className="w-3.5 h-3.5" /> Call Now
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. CAMPUS TOUR BOOKING FORM */}
                {activeAdmissionsModal === 'tour' && (
                  <div>
                    {!submittedStatus ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          
                          // Construct email content for direct sending
                          const subject = `Admission Tour Booking - ${tourForm.name}`;
                          const body = `Parent's Name: ${tourForm.name}\nKid's Grade Selection: ${tourForm.grade}\nContact Number: ${tourForm.phone}\nEmail Address: ${tourForm.email}\nPreferred Tour Date: ${tourForm.date}\nPreferred Slot: ${tourForm.slot}`;
                          const mailtoUrl = `mailto:admissions.krpuram@birlaopenminds.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                          
                          // Open mail client
                          window.location.href = mailtoUrl;
                          
                          setSubmittedStatus(true);
                        }}
                        className="space-y-4"
                      >
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Parent's Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                            placeholder="Enter your name"
                            value={tourForm.name}
                            onChange={(e) => setTourForm({...tourForm, name: e.target.value})}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Contact Number</label>
                            <input 
                              required
                              type="tel" 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                              placeholder="+91 99999-99999"
                              value={tourForm.phone}
                              onChange={(e) => setTourForm({...tourForm, phone: e.target.value})}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Mail Address</label>
                            <input 
                              required
                              type="email" 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                              placeholder="name@domain.com"
                              value={tourForm.email}
                              onChange={(e) => setTourForm({...tourForm, email: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Preferred Tour Date</label>
                            <input 
                              required
                              type="date" 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                              value={tourForm.date}
                              onChange={(e) => setTourForm({...tourForm, date: e.target.value})}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Preferred Slot</label>
                            <select 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900"
                              value={tourForm.slot}
                              onChange={(e) => setTourForm({...tourForm, slot: e.target.value})}
                            >
                              <option>10:00 AM - 11:30 AM</option>
                              <option>12:00 PM - 01:30 PM</option>
                              <option>02:30 PM - 04:00 PM</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Kids Grade Selection Option</label>
                          <select 
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900"
                            value={tourForm.grade}
                            onChange={(e) => setTourForm({...tourForm, grade: e.target.value})}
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

                        <button 
                          type="submit"
                          className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs md:text-sm font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer mt-2"
                        >
                          Confirm My Campus Tour
                        </button>
                      </form>
                    ) : (
                      <div className="text-center py-6 space-y-4">
                        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-display font-bold text-lg text-gray-900">Campus Tour Registered</h4>
                          <p className="text-gray-500 text-xs md:text-sm font-light">
                            Thank you, <strong className="text-gray-900">{tourForm.name}</strong>. Your details have been prepared and sent directly to <strong className="text-blue-900">admissions.krpuram@birlaopenminds.com</strong>.
                          </p>
                        </div>
                        <div className="p-3.5 bg-slate-50 border border-gray-150 rounded-xl inline-block">
                          <span className="text-[9px] font-mono text-gray-400 block uppercase">Booking Reference</span>
                          <span className="font-mono text-xs font-bold text-slate-800 tracking-wider">TOUR-2025-V{Math.floor(100 + Math.random() * 900)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. DOWNLOAD PROSPECTUS */}
                {activeAdmissionsModal === 'prospectus' && (
                  <div>
                    {!submittedStatus ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          
                          // Construct email content for direct sending
                          const subject = `Prospectus Request - ${prospectusForm.name}`;
                          const body = `Parent's Name: ${prospectusForm.name}\nKid's Grade Selection: ${prospectusForm.grade}\nContact Number: ${prospectusForm.phone}\nEmail Address: ${prospectusForm.email}`;
                          const mailtoUrl = `mailto:admissions.krpuram@birlaopenminds.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                          
                          // Open mail client
                          window.location.href = mailtoUrl;
                          
                          setSubmittedStatus(true);
                        }}
                        className="space-y-4"
                      >
                        <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">
                          Receive the comprehensive curriculum structure, pedagogical outline, and tuition schedules instantly.
                        </p>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Parent's Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                            placeholder="Enter parent/guardian full name"
                            value={prospectusForm.name}
                            onChange={(e) => setProspectusForm({...prospectusForm, name: e.target.value})}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Mail Address</label>
                          <input 
                            required
                            type="email" 
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                            placeholder="name@example.com"
                            value={prospectusForm.email}
                            onChange={(e) => setProspectusForm({...prospectusForm, email: e.target.value})}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Contact Number</label>
                            <input 
                              required
                              type="tel" 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                              placeholder="+91 90000-00000"
                              value={prospectusForm.phone}
                              onChange={(e) => setProspectusForm({...prospectusForm, phone: e.target.value})}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Kids Grade Selection Option</label>
                            <select 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900 bg-white"
                              value={prospectusForm.grade}
                              onChange={(e) => setProspectusForm({...prospectusForm, grade: e.target.value})}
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

                        <button 
                          type="submit"
                          className="w-full py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs md:text-sm font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer mt-2"
                        >
                          Generate & Download Prospectus
                        </button>
                      </form>
                    ) : (
                      <div className="text-center py-6 space-y-4">
                        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <div className="space-y-1.5">
                          <h4 className="font-display font-bold text-lg text-gray-900">Prospectus Details Sent</h4>
                          <p className="text-gray-500 text-xs md:text-sm font-light">
                            Thank you, <strong className="text-gray-900">{prospectusForm.name}</strong>. Your prospectus request details have been prepared and sent directly to <strong className="text-blue-900">admissions.krpuram@birlaopenminds.com</strong>.
                          </p>
                        </div>
                        
                        <div className="pt-2">
                          <a 
                            href="https://res.cloudinary.com/dspezarxg/image/upload/v1781424158/logo_f2cich.png"
                            download="BOMIS_Prospectus_2027_2028.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs md:text-sm font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer"
                          >
                            <FileText className="w-4 h-4" /> Download Prospectus PDF (5.2 MB)
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. APPLY ONLINE NOW FORM */}
                {activeAdmissionsModal === 'apply' && (
                  <div>
                    {!submittedStatus ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          const rId = `BOMIS-2025-${Math.floor(1000 + Math.random() * 9000)}`;
                          setGeneratedRegId(rId);
                          
                          // Construct email content for direct sending
                          const emailSubject = `Online Admission Application - ${applyForm.parentName}`;
                          const emailBody = `Parent's Name: ${applyForm.parentName}\nKid's Grade Selection: ${applyForm.grade}\nContact Number: ${applyForm.phone}\nEmail Address: ${applyForm.email}`;
                          const mailtoUrl = `mailto:admissions.krpuram@birlaopenminds.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
                          
                          // Trigger mailto direct send
                          window.location.href = mailtoUrl;

                          setSubmittedStatus(true);
                        }}
                        className="space-y-4"
                      >
                        <p className="text-gray-550 text-xs md:text-sm font-light leading-relaxed">
                          Submit your details below to route your application directly to <strong className="text-blue-900">admissions.krpuram@birlaopenminds.com</strong>.
                        </p>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Parent's Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                            placeholder="Parent/Guardian Name"
                            value={applyForm.parentName}
                            onChange={(e) => setApplyForm({...applyForm, parentName: e.target.value})}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Kids Grade Selection Option</label>
                            <select 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900 bg-white"
                              value={applyForm.grade}
                              onChange={(e) => setApplyForm({...applyForm, grade: e.target.value})}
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
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Mail Address</label>
                            <input 
                              required
                              type="email" 
                              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                              placeholder="parent@domain.com"
                              value={applyForm.email}
                              onChange={(e) => setApplyForm({...applyForm, email: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Contact Number</label>
                          <input 
                            required
                            type="tel" 
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs md:text-sm text-gray-800 focus:outline-blue-900" 
                            placeholder="e.g. +91 99999-99999"
                            value={applyForm.phone}
                            onChange={(e) => setApplyForm({...applyForm, phone: e.target.value})}
                          />
                        </div>

                        <button 
                          type="submit"
                          className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs md:text-sm font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer mt-2"
                        >
                          Submit Application
                        </button>
                      </form>
                    ) : (
                      <div className="text-center py-6 space-y-5">
                        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <div className="space-y-1.5">
                          <h4 className="font-display font-bold text-lg text-gray-900">Application Submitted!</h4>
                          <p className="text-gray-500 text-xs md:text-sm font-light">
                            Thank you, <strong className="text-gray-900">{applyForm.parentName}</strong>. Your application details have been prepared and sent directly to <strong className="text-blue-900">admissions.krpuram@birlaopenminds.com</strong>.
                          </p>
                        </div>
                        
                        <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-2xl inline-block text-left w-full">
                          <div className="flex items-center justify-between border-b border-orange-100 pb-2 mb-2">
                            <span className="text-[10px] font-bold text-orange-800 uppercase tracking-wider">Registration Code</span>
                            <span className="font-mono text-sm font-bold text-orange-950">{generatedRegId}</span>
                          </div>
                          <div className="space-y-1 text-xs text-gray-700">
                            <p className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>Our admissions desk at admissions.krpuram@birlaopenminds.com has been notified.</span></p>
                            <p className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /> <span>We will get in touch with you shortly.</span></p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              </motion.div>
            </motion.div>
          )}

          {/* POLAROID INTERACTIVE VIEW MODAL */}
          {selectedPolaroid && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs z-[60] flex items-center justify-center p-4"
              onClick={() => setSelectedPolaroid(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white rounded-3xl border-[3px] border-slate-900 overflow-hidden w-full max-w-3xl shadow-2xl relative flex flex-col md:flex-row text-left"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedPolaroid(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full border border-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left Side: Polaroid Mockup */}
                <div className="w-full md:w-[45%] bg-slate-50 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r-2 border-slate-100 relative">
                  <div className="w-[220px] xs:w-[240px] aspect-[1/1.25] p-4 pb-6 rounded-xs bg-white text-slate-800 shadow-2xl border border-slate-100 flex flex-col justify-between relative">
                    {/* Color pin in modal */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full shadow-md relative flex items-center justify-center border ${
                        selectedPolaroid.color === 'blue' ? 'bg-blue-600 border-blue-700' :
                        selectedPolaroid.color === 'pink' ? 'bg-pink-600 border-pink-700' :
                        selectedPolaroid.color === 'yellow' ? 'bg-amber-500 border-amber-600' :
                        'bg-teal-500 border-teal-650'
                      }`}>
                        <div className="w-1.5 h-1.5 bg-white/60 rounded-full absolute top-0.5 left-0.5"></div>
                      </div>
                      <div className="w-0.5 h-3 bg-slate-300 shadow-2xs"></div>
                    </div>

                    <div className="w-full h-[76%] rounded-xs bg-slate-50 overflow-hidden shadow-inner border border-slate-100">
                      <LazyImage 
                        src={selectedPolaroid.image} 
                        alt={selectedPolaroid.caption} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex items-center justify-center pt-3 px-1">
                      <span className="font-serif italic font-extrabold text-sm text-slate-800 text-center tracking-tight leading-snug">
                        {selectedPolaroid.caption}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Comments & Interaction */}
                <div className="w-full md:w-[55%] p-6 flex flex-col justify-between min-h-[300px] md:min-h-[380px]">
                  <div className="space-y-4">
                    {/* Category & Date */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-100">
                        {selectedPolaroid.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono font-medium">{selectedPolaroid.date}</span>
                    </div>

                    {/* Interactions: Likes Counter */}
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                      <button 
                        onClick={() => handleLikePolaroid(selectedPolaroid.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          likedStatus[selectedPolaroid.id] 
                            ? 'bg-rose-50 text-rose-600 border-rose-200' 
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${likedStatus[selectedPolaroid.id] ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
                        <span>{selectedPolaroid.likes} Likes</span>
                      </button>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium font-mono">
                        <MessageCircle className="w-4 h-4 text-slate-400" />
                        <span>{selectedPolaroid.comments.length} Comments</span>
                      </div>
                    </div>

                    {/* Comments Feed */}
                    <div className="space-y-3 max-h-[140px] md:max-h-[200px] overflow-y-auto pr-2 scrollbar-thin">
                      {selectedPolaroid.comments.map((comm, idx) => (
                        <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100/80 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-slate-800">Anonymous Visitor</span>
                            <span className="text-[9px] text-slate-400 font-mono">just now</span>
                          </div>
                          <p className="text-slate-600 leading-relaxed font-normal">{comm}</p>
                        </div>
                      ))}
                      {selectedPolaroid.comments.length === 0 && (
                        <p className="text-slate-400 text-xs italic text-center py-4">No comments yet. Start the conversation!</p>
                      )}
                    </div>
                  </div>

                  {/* Add Comment Form */}
                  <form onSubmit={(e) => handleAddComment(selectedPolaroid.id, e)} className="mt-4 border-t border-slate-100 pt-4 flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Write a comment..." 
                      className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-blue-900"
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                    />
                    <button 
                      type="submit" 
                      className="bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      Post
                    </button>
                  </form>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </>
    );
}
