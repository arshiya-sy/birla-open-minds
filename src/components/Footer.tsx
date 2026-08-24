import React from 'react';

interface FooterProps {
  onOpenModal?: (type: 'calendar' | 'careers' | 'store' | 'donate' | 'tour' | 'contact' | 'search' | 'virtual-tour') => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  return null;
}
