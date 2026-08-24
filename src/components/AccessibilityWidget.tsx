import React, { useState } from 'react';
import { Accessibility, Volume2, ZoomIn, ZoomOut, Contrast, Check, Underline, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AccessibilitySettings {
  fontSizeMult: number; // 1 = regular, 1.2 = large, 1.4 = extra large
  highContrast: boolean;
  underlineLinks: boolean;
  screenReaderEnabled: boolean;
}

interface AccessibilityWidgetProps {
  settings: AccessibilitySettings;
  setSettings: React.Dispatch<React.SetStateAction<AccessibilitySettings>>;
  onSpeak: (text: string) => void;
}

export default function AccessibilityWidget({ settings, setSettings, onSpeak }: AccessibilityWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle handlers
  const handleScaleIncrease = () => {
    setSettings(prev => ({ ...prev, fontSizeMult: Math.min(prev.fontSizeMult + 0.1, 1.4) }));
  };

  const handleScaleDecrease = () => {
    setSettings(prev => ({ ...prev, fontSizeMult: Math.max(prev.fontSizeMult - 0.1, 1) }));
  };

  const toggleContrast = () => {
    setSettings(prev => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const toggleUnderline = () => {
    setSettings(prev => ({ ...prev, underlineLinks: !prev.underlineLinks }));
  };

  const toggleReader = () => {
    const nextState = !settings.screenReaderEnabled;
    setSettings(prev => ({ ...prev, screenReaderEnabled: nextState }));
    if (nextState) {
      onSpeak("Screen reader enabled. Click on headings, menus, or slides to read them aloud.");
    }
  };

  const handleReset = () => {
    setSettings({
      fontSizeMult: 1,
      highContrast: false,
      underlineLinks: false,
      screenReaderEnabled: false
    });
  };

  return (
    <>
      {/* Floating Green Circle Accessibility Button on Right Edge (as shown in school page screenshot) */}
      <button
        id="ada-accessibility-button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-11 h-11 bg-teal-700 hover:bg-teal-800 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500 border border-teal-600 cursor-pointer"
        title="Accessibility Adjustments"
        aria-label="Accessibility options menu"
      >
        <Accessibility className="w-5 h-5 text-white animate-pulse" />
      </button>

      {/* Accessibility Adjustment Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div 
            id="accessibility-overlay" 
            className="fixed inset-0 z-[120] bg-black/35 flex items-center justify-end p-4 font-sans"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-teal-900 px-5 py-4 text-white flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Accessibility className="w-5 h-5 text-teal-200" />
                  <span className="font-semibold text-lg text-white">Accessibility Menu</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-teal-200 hover:text-white px-2 py-1 rounded hover:bg-teal-800 text-sm transition-colors"
                >
                  Close
                </button>
              </div>

              {/* Settings Body */}
              <div className="p-5 space-y-4 text-gray-700">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Adjust visual settings to optimize your Lakeland Christian School browsing session:
                </p>

                {/* 1. Zoom Feature */}
                <div className="p-3 bg-gray-50 rounded-xl space-y-2 border border-gray-100">
                  <div className="flex justify-between items-center text-xs font-bold text-gray-600 uppercase tracking-wide">
                    <span>Text Resizing</span>
                    <span className="text-teal-800 text-[10px] font-mono">
                      {Math.round(settings.fontSizeMult * 100)}% scale
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleScaleDecrease}
                      disabled={settings.fontSizeMult <= 1}
                      className="flex-1 py-1.5 bg-white border border-gray-200 rounded-lg flex items-center justify-center gap-1 hover:bg-gray-100 disabled:opacity-50 text-xs font-semibold"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                      Smaller
                    </button>
                    <button
                      onClick={handleScaleIncrease}
                      disabled={settings.fontSizeMult >= 1.4}
                      className="flex-1 py-1.5 bg-white border border-gray-200 rounded-lg flex items-center justify-center gap-1 hover:bg-gray-100 disabled:opacity-50 text-xs font-semibold"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      Larger
                    </button>
                  </div>
                </div>

                {/* 2. High Contrast */}
                <button
                  onClick={toggleContrast}
                  className={`w-full p-3 rounded-xl flex items-center justify-between border transition-all text-sm font-semibold text-left ${
                    settings.highContrast
                      ? 'bg-teal-50 border-teal-300 text-teal-900 shadow-sm'
                      : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Contrast className="w-4 h-4 text-teal-700" />
                    <span>High Contrast Mode</span>
                  </div>
                  {settings.highContrast && <Check className="w-4 h-4 text-teal-900" />}
                </button>

                {/* 3. Underline Links */}
                <button
                  onClick={toggleUnderline}
                  className={`w-full p-3 rounded-xl flex items-center justify-between border transition-all text-sm font-semibold text-left ${
                    settings.underlineLinks
                      ? 'bg-teal-50 border-teal-300 text-teal-900 shadow-sm'
                      : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Underline className="w-4 h-4 text-teal-700" />
                    <span>Underline Direct Nav Links</span>
                  </div>
                  {settings.underlineLinks && <Check className="w-4 h-4 text-teal-900" />}
                </button>

                {/* 4. TTS Screen Reader */}
                <button
                  onClick={toggleReader}
                  className={`w-full p-3 rounded-xl flex items-center justify-between border transition-all text-sm font-semibold text-left ${
                    settings.screenReaderEnabled
                      ? 'bg-teal-50 border-teal-300 text-teal-900 shadow-sm'
                      : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-teal-700" />
                    <span>Screen Reader Mode</span>
                  </div>
                  {settings.screenReaderEnabled && <Check className="w-4 h-4 text-teal-900" />}
                </button>
              </div>

              {/* Reset / Footer */}
              <div className="bg-gray-50 px-5 py-4 flex gap-3 justify-between border-t border-gray-100">
                <button
                  onClick={handleReset}
                  className="text-xs text-gray-500 hover:text-red-600 font-semibold flex items-center gap-1.5 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Defaults
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs px-4 py-1.5 rounded-lg transition-colors shadow-sm"
                >
                  Save Settings
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
