import {
  CalendarModal,
  CareersModal,
  StoreModal,
  DonateModal,
  TourModal,
  ContactModal,
  SearchOverlay,
  VirtualTourModal,
} from './Forms';

export type ModalType =
  | 'calendar'
  | 'careers'
  | 'store'
  | 'donate'
  | 'tour'
  | 'contact'
  | 'search'
  | 'virtual-tour';

interface ModalHostProps {
  activeModal: ModalType;
  onClose: () => void;
}

export default function ModalHost({ activeModal, onClose }: ModalHostProps) {
  switch (activeModal) {
    case 'calendar':
      return <CalendarModal isOpen onClose={onClose} />;
    case 'careers':
      return <CareersModal isOpen onClose={onClose} />;
    case 'store':
      return <StoreModal isOpen onClose={onClose} />;
    case 'donate':
      return <DonateModal isOpen onClose={onClose} />;
    case 'tour':
      return <TourModal isOpen onClose={onClose} />;
    case 'contact':
      return <ContactModal isOpen onClose={onClose} />;
    case 'search':
      return <SearchOverlay isOpen onClose={onClose} />;
    case 'virtual-tour':
      return <VirtualTourModal isOpen onClose={onClose} />;
    default:
      return null;
  }
}
