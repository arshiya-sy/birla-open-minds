import React from 'react';
import LazyImage from './LazyImage';

export default function Logo() {
  return (
    <div id="school-logo-badge" className="relative z-50 flex items-center transition-all duration-300">
      {/* Elegant polished white badge container holding the actual school logo image */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-white rounded-full shadow-md border border-orange-500/20 flex items-center justify-center p-1.5 sm:p-2">
        <LazyImage
          priority
          imageSize="logo"
          src="https://res.cloudinary.com/dspezarxg/image/upload/v1781424158/logo_f2cich.png"
          alt="Birla Open Minds International School Logo"
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
