import React, { useState, useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OpenMindsWelcome from './components/LakesideWelcome';
import DeferredSection from './components/DeferredSection';
import type { ModalType } from './components/ModalHost';
import { motion, AnimatePresence } from 'motion/react';

const NavigationPages = lazy(() => import('./components/NavigationPages'));
const CampusProgramPage = lazy(() => import('./components/CampusProgramPage'));
const ModalHost = lazy(() => import('./components/ModalHost'));
const CampusHub = lazy(() => import('./components/CampusHub'));
const SchoolPillars = lazy(() => import('./components/SchoolPillars'));
const GlobalAndNEP = lazy(() => import('./components/GlobalAndNEP'));
const CustomBlankSection = lazy(() => import('./components/CustomBlankSection'));
const AcademicsPhilosophy = lazy(() => import('./components/AcademicsPhilosophy'));
const BeyondClassroom = lazy(() => import('./components/BeyondClassroom'));
const LearningPathways = lazy(() => import('./components/LearningPathways'));
const OurLegacy = lazy(() => import('./components/OurLegacy'));
const InfrastructureCarousel = lazy(() => import('./components/InfrastructureCarousel'));
const CommunityTestimonials = lazy(() => import('./components/CommunityTestimonials'));
const ActivitiesGallery = lazy(() => import('./components/ActivitiesGallery'));
const BlogAndVerse = lazy(() => import('./components/BlogAndVerse'));

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [selectedDeptSection, setSelectedDeptSection] = useState<string | null>(null);
  const [selectedCampusProgram, setSelectedCampusProgram] = useState<any | null>(null);
  const [accessibilitySettings, setAccessibilitySettings] = useState({
    fontSizeMult: 1,
    highContrast: false,
    underlineLinks: false,
    screenReaderEnabled: false,
  });

  const handleTTS_SpeakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Deep-link support for the Mandatory Disclosure page only. This project has no router,
  // so this is intentionally scoped to this one path and does not affect any other section.
  useEffect(() => {
    if (window.location.pathname === '/mandatory-disclosure') {
      setSelectedDeptSection('About - Mandatory Disclosure');
    }
    const handlePopState = () => {
      if (window.location.pathname === '/mandatory-disclosure') {
        setSelectedDeptSection('About - Mandatory Disclosure');
      } else {
        setSelectedDeptSection(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (accessibilitySettings.screenReaderEnabled && selectedDeptSection) {
      import('./data/departments').then(({ departmentInfo }) => {
        if (departmentInfo[selectedDeptSection]) {
          const d = departmentInfo[selectedDeptSection];
          handleTTS_SpeakText(
            `${d.category}: ${d.title}. ${d.description} Key points are: ${d.highlights.join(', ')}.`
          );
        }
      });
    }
  }, [selectedDeptSection, accessibilitySettings.screenReaderEnabled]);

  const handleOpenModal = (type: ModalType) => {
    setActiveModal(type);
    if (accessibilitySettings.screenReaderEnabled) {
      handleTTS_SpeakText(`Opened ${type} window.`);
    }
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleNavigateSection = (section: string) => {
    if (section === 'Home') {
      setSelectedDeptSection(null);
      setSelectedCampusProgram(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (section === 'About - Testimonials and Reviews') {
      setSelectedDeptSection(null);
      setSelectedCampusProgram(null);
      setTimeout(() => {
        const el = document.getElementById('bomis-community-testimonials');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return;
    }
    setSelectedDeptSection(section);
    // Keep the URL bar in sync only for the Mandatory Disclosure page; every other section
    // continues to work exactly as before (no URL change).
    if (section === 'About - Mandatory Disclosure') {
      window.history.pushState({}, '', '/mandatory-disclosure');
    } else if (window.location.pathname === '/mandatory-disclosure') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bodyStyle = {
    fontSize: `${16 * accessibilitySettings.fontSizeMult}px`,
  };

  const highContrastClass = accessibilitySettings.highContrast
    ? 'bg-black text-white filter grayscale contrast-125 selection:bg-yellow-400 selection:text-black'
    : 'bg-white text-gray-900';

  const modalProps = {
    onSpeak: handleTTS_SpeakText,
    screenReaderEnabled: accessibilitySettings.screenReaderEnabled,
    onOpenModal: handleOpenModal,
  };

  return (
    <div
      id="main-school-app"
      style={bodyStyle}
      className={`h-screen flex flex-col font-sans transition-all duration-300 overflow-hidden ${highContrastClass}`}
    >
      <Header
        onOpenModal={handleOpenModal}
        onNavigateSection={handleNavigateSection}
        underlineLinks={accessibilitySettings.underlineLinks}
        onSpeak={handleTTS_SpeakText}
        screenReaderEnabled={accessibilitySettings.screenReaderEnabled}
      />

      {selectedDeptSection ? (
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-white snappy-scroll-parent">
          <Suspense fallback={null}>
            <NavigationPages
              sectionKey={selectedDeptSection}
              onClose={() => {
                setSelectedDeptSection(null);
                if (window.location.pathname === '/mandatory-disclosure') {
                  window.history.pushState({}, '', '/');
                }
              }}
              onOpenModal={handleOpenModal}
            />
          </Suspense>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto overflow-x-hidden snappy-scroll-parent w-full h-[calc(100vh-112px)]">
          <section className="h-[calc(100vh-112px)] min-h-[450px] w-full relative flex-shrink-0 snap-start snap-always flex flex-col overflow-hidden">
            <Hero
              currentSlide={currentSlide}
              setCurrentSlide={setCurrentSlide}
              onSpeak={handleTTS_SpeakText}
              screenReaderEnabled={accessibilitySettings.screenReaderEnabled}
              onOpenModal={handleOpenModal}
            />
          </section>

          <OpenMindsWelcome />

          <DeferredSection>
            <Suspense fallback={null}>
              <CampusHub
                {...modalProps}
                onSelectProgram={(prog) => setSelectedCampusProgram(prog)}
              />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <SchoolPillars />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <GlobalAndNEP />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <CustomBlankSection />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <AcademicsPhilosophy />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <BeyondClassroom />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <LearningPathways />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <OurLegacy />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <InfrastructureCarousel />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <CommunityTestimonials />
            </Suspense>
          </DeferredSection>

          <DeferredSection>
            <Suspense fallback={null}>
              <ActivitiesGallery />
            </Suspense>
          </DeferredSection>

          <DeferredSection rootMargin="200px 0px">
            <Suspense fallback={null}>
              <BlogAndVerse onOpenModal={handleOpenModal} />
            </Suspense>
          </DeferredSection>
        </div>
      )}

      <AnimatePresence>
        {selectedCampusProgram && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-[#090A0C]"
          >
            <Suspense fallback={null}>
              <CampusProgramPage
                program={selectedCampusProgram}
                onClose={() => setSelectedCampusProgram(null)}
                onSpeak={handleTTS_SpeakText}
                screenReaderEnabled={accessibilitySettings.screenReaderEnabled}
              />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {activeModal && (
        <Suspense fallback={null}>
          <ModalHost activeModal={activeModal} onClose={handleCloseModal} />
        </Suspense>
      )}
    </div>
  );
}
