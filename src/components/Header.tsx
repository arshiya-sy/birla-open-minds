import React, { useState } from 'react';
import { Facebook, Instagram, Youtube, Twitter, Search, ChevronDown, Menu, X as CloseIcon } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onOpenModal: (type: 'calendar' | 'careers' | 'store' | 'donate' | 'tour' | 'contact' | 'search' | 'virtual-tour') => void;
  onNavigateSection: (section: string) => void;
  underlineLinks: boolean;
  onSpeak: (text: string) => void;
  screenReaderEnabled: boolean;
}

export default function Header({ onOpenModal, onNavigateSection, underlineLinks, onSpeak, screenReaderEnabled }: HeaderProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { 
      label: 'Home', 
      links: [] 
    },
    { 
      label: 'About', 
      links: ['Testimonials and Reviews', 'Faculty & Staff', 'Mandatory Disclosure'] 
    },
    { 
      label: 'Academics', 
      links: [
        { label: 'Pre-primary', sublabel: '(For 18 months to 5 years)', id: 'pre-primary' },
        { label: 'Primary Section', sublabel: '(For 6 to 10 years)', id: 'primary' },
        { label: 'Middle School Section', sublabel: '(For 10 to 14 years)', id: 'middle' },
        { label: 'High School', sublabel: '(14 to 17 years)', id: 'high' }
      ]
    }
  ];

  const handleNavClick = (label: string, item: string | { label: string; sublabel: string; id: string }) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (typeof item === 'object') {
      onNavigateSection('Home');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('open-learning-pathway', { detail: { id: item.id } }));
      }, 100);
      if (screenReaderEnabled) {
        onSpeak(`Navigating to Academics, pathway ${item.label}.`);
      }
    } else {
      onNavigateSection(`${label} - ${item}`);
      if (screenReaderEnabled) {
        onSpeak(`Navigating to ${label}, section ${item}.`);
      }
    }
  };

  const speakNavCategory = (label: string) => {
    if (screenReaderEnabled) {
      onSpeak(`Category ${label}. Click to explore sub-sections.`);
    }
  };

  return (
    <header className="relative w-full bg-white z-40 select-none border-b border-gray-200">
      {/* 1. TOP MARQUEE ROW (moving admissions announcement) */}
      <div className="w-full bg-roast text-buttercream py-2.5 text-xs md:text-sm font-bold uppercase tracking-widest overflow-hidden border-b border-brand-butter/10 select-none flex items-center relative">
        <style>{`
          @keyframes marquee-scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-scroll {
            animation: marquee-scroll 25s linear infinite;
          }
        `}</style>
        <div className="flex whitespace-nowrap animate-marquee-scroll">
          <div className="flex shrink-0 items-center gap-8 pr-8">
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
          </div>
          <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
            <span>Admission open for 2027-2028 session</span>
            <span className="text-burntorange">&bull;</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER NAVIGATION BAR (white background, clean fonts) */}
      <div className="w-full h-20 px-4 md:px-12 xl:px-16 flex justify-between items-center relative bg-white">
        {/* Left Side: Overlapping circular school crest */}
        <div className="relative z-50">
          <Logo />
        </div>

        {/* Primary Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 ml-auto pr-6 text-[13px] md:text-[14px] font-semibold text-[#0B1B3D]">
          {navItems.map((item) => (
            <div 
              key={item.label}
              className="relative"
              onMouseEnter={() => item.links.length > 0 && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => {
                  if (item.links.length === 0) {
                    onNavigateSection(item.label);
                  } else {
                    speakNavCategory(item.label);
                  }
                }}
                className={`py-3 flex items-center gap-1.5 transition-colors text-[#0B1B3D] hover:text-[#E03E1A] focus:outline-none cursor-pointer ${
                  underlineLinks ? 'underline underline-offset-4 decoration-2 decoration-burntorange' : ''
                }`}
              >
                <span>{item.label}</span>
                {item.links.length > 0 && <ChevronDown className="w-3.5 h-3.5 opacity-65 group-hover:opacity-100" />}
              </button>

              {/* Dropdown Menu Overlay */}
              {item.links.length > 0 && activeDropdown === item.label && (
                <div 
                  className="absolute left-1/2 -translate-x-1/2 top-full bg-white shadow-xl py-3 border border-gray-200 rounded-xl min-w-[220px] max-w-[280px] z-50 overflow-hidden"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-burntorange"></div>
                  {item.links.map((sub, i) => (
                    <button
                      key={i}
                      onClick={() => handleNavClick(item.label, sub)}
                      className="w-full text-left px-5 py-2.5 hover:bg-gray-50 text-xs md:text-sm text-gray-700 hover:text-[#0B1B3D] font-medium transition-colors border-b last:border-b-0 border-gray-50 cursor-pointer group"
                    >
                      {typeof sub === 'string' ? (
                        sub
                      ) : (
                        <div className="flex flex-col text-left">
                          <span className="font-bold text-gray-900 group-hover:text-[#E03E1A] text-xs md:text-[13px] transition-colors">{sub.label}</span>
                          <span className="text-[10.5px] text-gray-500 font-normal leading-tight mt-0.5">{sub.sublabel}</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Search & Contact Button */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            onClick={() => onOpenModal('search')}
            className="p-2 text-[#0B1B3D] hover:text-[#E03E1A] rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
            aria-label="Search website"
          >
            <Search className="w-5 h-5 font-bold" />
          </button>

          <button
            onClick={() => onOpenModal('contact')}
            className="px-6 py-2.5 bg-[#E03E1A] hover:bg-[#0B1B3D] text-white font-bold text-xs rounded-full transition-all tracking-wider shadow-sm flex items-center justify-center cursor-pointer"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={() => onOpenModal('search')}
            className="p-2 text-[#0B1B3D] hover:bg-gray-100 rounded-lg"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#0B1B3D] hover:bg-gray-100 rounded-lg focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl z-50 p-4 space-y-4 max-h-[80vh] overflow-y-auto text-gray-800">
          <div className="space-y-1">
            {navItems.map((item) => (
              <div key={item.label} className="border-b last:border-b-0 border-gray-100 py-1">
                <button
                  onClick={() => {
                    if (item.links.length === 0) {
                      onNavigateSection(item.label);
                      setMobileMenuOpen(false);
                    } else {
                      setActiveDropdown(activeDropdown === item.label ? null : item.label);
                    }
                  }}
                  className="w-full flex justify-between items-center py-2 text-sm font-semibold text-[#0B1B3D] hover:text-[#E03E1A]"
                >
                  <span>{item.label}</span>
                  {item.links.length > 0 && <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>

                {item.links.length > 0 && activeDropdown === item.label && (
                  <div className="pl-4 space-y-1 bg-gray-50 py-2 rounded-lg">
                    {item.links.map((sub, i) => (
                      <button
                        key={i}
                        onClick={() => handleNavClick(item.label, sub)}
                        className="w-full text-left py-2 px-3 text-xs font-medium text-gray-700 hover:text-[#E03E1A] hover:bg-gray-100/50 rounded-md transition-colors"
                      >
                        {typeof sub === 'string' ? (
                          sub
                        ) : (
                          <div className="flex flex-col text-left">
                            <span className="font-bold text-[#0B1B3D] text-xs">{sub.label}</span>
                            <span className="text-[10px] text-gray-500 font-normal mt-0.5">{sub.sublabel}</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenModal('contact'); }}
              className="w-full py-3 bg-[#E03E1A] text-white font-bold rounded-lg text-sm text-center"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
