import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, MapPin, Phone, Mail, FileText, ShoppingBag, Heart, ShieldAlert, Check, Clock, Search, Instagram, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LazyImage from './LazyImage';

interface ModalProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ id, isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  const hasHeader = !!title;

  return (
    <AnimatePresence>
      <div 
        id={`modal-overlay-${id}`} 
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          id={`modal-container-${id}`}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col border border-gray-100"
          onClick={(e) => e.stopPropagation()}
        >
          {hasHeader ? (
            <>
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="font-sans font-semibold text-xl text-blue-950 flex items-center gap-2">
                  {title}
                </h3>
                <button
                  id={`modal-close-${id}`}
                  onClick={onClose}
                  className="p-1 px-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 font-sans">
                {children}
              </div>
            </>
          ) : (
            <>
              {/* Floating Close Button */}
              <button
                id={`modal-close-${id}`}
                onClick={onClose}
                className="absolute top-4 right-4 z-50 p-2 bg-black/60 hover:bg-black/80 backdrop-blur-xs rounded-full text-white/90 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Full-bleed Content for video */}
              <div className="flex-1 overflow-y-auto font-sans leading-none flex flex-col justify-center bg-black">
                {children}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// 1. Calendar Modal Content
export const CalendarModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const events = [
    { date: 'June 15, 2026', time: '10:00 AM', title: 'Summer Sports & Athletics Camp Kickoff', category: 'Athletics', color: 'bg-blue-600' },
    { date: 'June 22, 2026', time: '9:00 AM', title: 'New Parent & Student Orientation', category: 'Admissions', color: 'bg-emerald-600' },
    { date: 'July 10, 2026', time: '6:30 PM', title: 'Annual Birla Foundation Benefit Dinner', category: 'Community', color: 'bg-amber-600' },
    { date: 'August 12, 2026', time: '8:00 AM', title: 'First Day of the 2026-2027 Academic Year', category: 'Academic', color: 'bg-purple-600' },
    { date: 'August 28, 2026', time: '7:30 PM', title: 'Inter-School Football Championship Opener', category: 'Athletics', color: 'bg-blue-600' },
  ];

  return (
    <Modal id="calendar" isOpen={isOpen} onClose={onClose} title="School Calendar">
      <div className="space-y-6">
        <p className="text-gray-650 text-sm">
          Stay up-to-date with the latest academic milestones, physical tournaments, and co-curricular events at Birla Open Minds International School K R Puram, Bengaluru.
        </p>

        <div className="divide-y divide-gray-100">
          {events.map((event, index) => (
            <div key={index} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 first:pt-0 last:pb-0">
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center justify-center bg-blue-50 text-blue-900 rounded-xl p-3 min-w-[80px] border border-blue-100">
                  <CalendarIcon className="w-4 h-4 text-blue-800 mb-1" />
                  <span className="text-xs font-bold text-center leading-tight">
                    {event.date.split(',')[0]}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-950 text-base">{event.title}</h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {event.time}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-white text-[10px] uppercase font-bold tracking-wider ${event.color}`}>
                      {event.category}
                    </span>
                  </div>
                </div>
              </div>
              <button className="self-start sm:self-auto px-4 py-1.5 border border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white rounded-lg text-xs font-semibold tracking-wider transition-all">
                Add to Calendar
              </button>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

// 2. Careers Modal Content
export const CareersModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const jobs = [
    { title: 'High School Chemistry & Lab Facilitator', type: 'Full-Time Academic', dept: 'Academics', salary: 'Competitive Packages' },
    { title: 'Middle School Spanish & Languages Instructor', type: 'Full-Time Academic', dept: 'Academics', salary: 'Competitive' },
    { title: 'Varsity Football Head Coach', type: 'Part-Time Supplemental', dept: 'Athletics', salary: 'Stipend Position' },
    { title: 'Director of Alumni Relations & Outreach', type: 'Full-Time Administrative', dept: 'Development', salary: 'DOE' },
  ];

  return (
    <Modal id="careers" isOpen={isOpen} onClose={onClose} title="Careers at Birla Open Minds">
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 text-blue-950 text-xs md:text-sm">
          <ShieldAlert className="w-5 h-5 text-blue-900 shrink-0" />
          <p>
            Birla Open Minds International School exists to provide a quality, progressive, and highly child-centric education. All employees must subscribe to our educational excellence policy and demonstrate a vibrant pedagogy.
          </p>
        </div>

        <h4 className="font-bold text-lg text-blue-950">Current Openings</h4>
        
        <div className="space-y-3">
          {jobs.map((job, idx) => (
            <div key={idx} className="border border-gray-100 rounded-xl p-4 hover:border-blue-200 hover:shadow-sm transition-all bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">
                  {job.type}
                </span>
                <h5 className="font-semibold text-gray-900 mt-1 text-base">{job.title}</h5>
                <p className="text-xs text-gray-500 mt-0.5">Department: {job.dept} • {job.salary}</p>
              </div>
              <button className="px-4 py-2 bg-blue-900 hover:bg-blue-950 text-white font-semibold text-xs rounded-lg shadow-sm transition-colors self-start md:self-auto">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

// 3. Store Modal Content
export const StoreModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const products = [
    { name: 'Birla Open Minds Official School Blazer & Tie', price: '₹3,200', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=300', tag: 'Best Seller' },
    { name: 'Maroon Peak school Cap / Cap-Hat', price: '₹450', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=300', tag: 'New' },
    { name: 'Facilitators and Sports Polo (Maroon)', price: '₹950', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=300', tag: 'Athletics' },
    { name: 'Birla Open Minds Stainless Steel Bottle', price: '₹850', img: 'https://images.unsplash.com/photo-1514792116244-632c7213bc91?q=80&w=300', tag: 'Giftware' },
  ];

  return (
    <Modal id="store" isOpen={isOpen} onClose={onClose} title="School Uniform & Spirit Store">
      <div className="space-y-6">
        <p className="text-gray-650 text-sm">
          Get official maroon school blazers, daily uniform gear, caps, and stationery directly online. Shipping & local campus desk pickup available.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {products.map((p, idx) => (
            <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <LazyImage
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 left-2 bg-blue-900 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                  {p.tag}
                </span>
              </div>
              <div className="p-4">
                <h5 className="font-semibold text-gray-950 text-sm line-clamp-1">{p.name}</h5>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-blue-900 text-base">{p.price}</span>
                  <button className="flex items-center gap-1.5 px-3 py-1 bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs rounded-md transition-colors">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

// 4. Donate Modal Content (Fundraising)
export const DonateModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [amount, setAmount] = useState('1000');
  const [submitted, setSubmitted] = useState(false);
  const [fund, setFund] = useState('Sports & Athletics Excellence Fund');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Modal id="donate" isOpen={isOpen} onClose={onClose} title="Thank you for supporting Birla Open Minds!">
        <div className="text-center py-8 space-y-4">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <Check className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-xl text-blue-950">Generous Donation Acknowledged</h4>
          <p className="text-gray-650 text-sm max-w-md mx-auto">
            Your generous gift of <span className="font-bold text-gray-900">₹{amount}</span> to the <span className="font-bold text-gray-900">{fund}</span> helps us continue our mission of progressive, research-based educational frameworks.
          </p>
          <button
            onClick={() => { setSubmitted(false); onClose(); }}
            className="px-6 py-2 bg-blue-900 hover:bg-blue-950 text-white text-sm font-semibold rounded-lg shadow-md transition-all mt-4"
          >
            Close Window
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal id="donate" isOpen={isOpen} onClose={onClose} title="Invest in Progress and Education">
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-gray-650 text-sm">
          Birla Open Minds International School K R Puram depends on the support, collaboration, and resources of parent councils, alumni, and friends to expand research infrastructure, lab setups, and sports courts.
        </p>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Select Fund Designation
          </label>
          <select 
            value={fund}
            onChange={(e) => setFund(e.target.value)}
            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
          >
            <option>Sports & Athletics Excellence Fund</option>
            <option>Annual Tuition Scholarship Fund</option>
            <option>Campus Facilities & Lab Expansion</option>
            <option>Fine Arts & Creative Media Programs</option>
            <option>Unrestricted Development Support</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Select Gift Amount (INR)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {['500', '1000', '2500', '5000'].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAmount(val)}
                className={`py-2 text-sm font-bold rounded-lg border transition-all ${
                  amount === val
                    ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                ₹{val}
              </button>
            ))}
          </div>

          <div className="relative mt-3">
            <span className="absolute left-3 top-2.5 text-gray-400 font-bold text-sm">₹</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Custom Amount"
              className="w-full pl-8 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
              required
              min="100"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-blue-900 hover:bg-blue-950 text-white font-bold text-sm rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
        >
          <Heart className="w-4 h-4 fill-current" />
          Give Secure Donation
        </button>
      </form>
    </Modal>
  );
};

// 5. Schedule a Tour Modal Content
export const TourModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', grade: 'K1' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct email content for direct sending
    const subject = `Admission Tour Request - ${formData.name}`;
    const body = `Parent's Name: ${formData.name}\nKid's Grade Selection: ${formData.grade}\nContact Number: ${formData.phone}\nEmail Address: ${formData.email}\nPreferred Date of Visit: ${formData.date}`;
    const mailtoUrl = `mailto:admissions.krpuram@birlaopenminds.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open mail client
    window.location.href = mailtoUrl;
    
    setFormSubmitted(true);
  };

  if (formSubmitted) {
    return (
      <Modal id="tour" isOpen={isOpen} onClose={onClose} title="Tour Scheduled!">
        <div className="text-center py-8 space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-900">
            <Check className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-xl text-blue-950">Campus Visit Requested</h4>
          <p className="text-gray-650 text-sm max-w-md mx-auto">
            Thank you, <span className="font-bold text-gray-900">{formData.name}</span>. Your details have been prepared for submission. The message has been routed directly to <span className="font-bold text-blue-900">admissions.krpuram@birlaopenminds.com</span>.
          </p>
          <button
            onClick={() => { setFormSubmitted(false); onClose(); }}
            className="px-6 py-2 bg-blue-900 hover:bg-blue-950 text-white text-sm font-semibold rounded-lg shadow-md transition-all mt-4"
          >
            Got it
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal id="tour" isOpen={isOpen} onClose={onClose} title="Schedule a Tour">
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-gray-650 text-sm">
          The best way to experience Birla Open Minds International School is to visit our beautiful campus at K R Puram, Bengaluru. See classes in session, view our STEM complexes, and meet our teachers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Parent's Name
            </label>
            <input
              type="text"
              required
              placeholder="Parent/Guardian Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Mail Address
            </label>
            <input
              type="email"
              required
              placeholder="e.g. parent@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Contact Number
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. +91 99999-99999"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Kids Grade Selection Option
            </label>
            <select
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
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

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
            Preferred Date of Visit
          </label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-3 bg-blue-900 hover:bg-blue-950 text-white font-bold text-sm rounded-lg shadow-md transition-colors"
        >
          Submit Tour Request
        </button>
      </form>
    </Modal>
  );
};

// 6. Contact Us Modal Content
export const ContactModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', category: 'K1', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct email content for direct sending
    const subject = `Admission & Contact Enquiry - ${formData.name}`;
    const body = `Parent's Name: ${formData.name}\nKid's Grade Selection: ${formData.category}\nContact Number: ${formData.phone}\nEmail Address: ${formData.email}\nMessage: ${formData.message}`;
    const mailtoUrl = `mailto:admissions.krpuram@birlaopenminds.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open mail client
    window.location.href = mailtoUrl;
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Modal id="contact" isOpen={isOpen} onClose={onClose} title="Enquiry Submitted!">
        <div className="text-center py-8 space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-900">
            <Check className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-xl text-blue-950">Thank you, {formData.name}!</h4>
          <p className="text-gray-650 text-sm max-w-md mx-auto px-4">
            Your enquiry regarding <span className="font-semibold text-blue-900">{formData.category}</span> has been formatted and prepared. The message has been sent directly to <span className="font-bold text-blue-900">admissions.krpuram@birlaopenminds.com</span>.
          </p>
          <button
            onClick={() => { setSubmitted(false); onClose(); }}
            className="px-6 py-2 bg-blue-950 hover:bg-slate-900 text-white text-sm font-semibold rounded-lg shadow-md transition-all mt-4"
          >
            Close
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal id="contact" isOpen={isOpen} onClose={onClose} title="Enquiry & Location Desk">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 p-1 md:p-2">
        {/* Left Location Info Column */}
        <div className="md:col-span-2 space-y-6 bg-slate-50/80 p-5 rounded-xl border border-slate-100">
          <div className="border-b border-slate-250 pb-2">
            <h4 className="font-display font-bold text-lg text-slate-950">Location</h4>
            <p className="text-xs text-gray-400">Birla Open Minds International School, Bengaluru</p>
          </div>
          
          <div className="space-y-5 text-sm text-slate-800">
            {/* Address */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-950/5 flex items-center justify-center shrink-0 text-blue-950">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="font-semibold block text-xs text-slate-400 uppercase tracking-wider mb-0.5">Address</span>
                <span className="text-xs sm:text-sm leading-relaxed block">
                  No. 50/1, Hebron Enclave Road,<br />
                  Kithagnur Main Road, Margondanahalli,<br />
                  Bengaluru, Karnataka 560036
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-950/5 flex items-center justify-center shrink-0 text-blue-950">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-semibold block text-xs text-slate-400 uppercase tracking-wider mb-0.5">Email</span>
                <a 
                  href="mailto:admissions.krpuram@birlaopenminds.com" 
                  className="text-xs sm:text-sm font-medium text-blue-900 hover:underline break-all"
                >
                  admissions.krpuram@birlaopenminds.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-950/5 flex items-center justify-center shrink-0 text-blue-950">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="font-semibold block text-xs text-slate-400 uppercase tracking-wider mb-0.5">Phone</span>
                <a 
                  href="tel:+918105466633" 
                  className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-blue-900"
                >
                  +91 81054 66633
                </a>
              </div>
            </div>

            {/* Office Hours */}
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-950/5 flex items-center justify-center shrink-0 text-blue-950">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="font-semibold block text-xs text-slate-400 uppercase tracking-wider mb-0.5">Office Hours</span>
                <span className="text-xs sm:text-sm text-slate-700 block font-medium">
                  Monday – Saturday<br />
                  8:30 AM – 4:30 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-750 uppercase tracking-wider mb-1">
                Parent's Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter parent or guardian name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-750 uppercase tracking-wider mb-1">
                Mail Address
              </label>
              <input
                type="email"
                required
                placeholder="parent@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-750 uppercase tracking-wider mb-1">
                Contact Number
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +91 99999-99999"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-750 uppercase tracking-wider mb-1">
                Kids Grade Selection Option
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent"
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

            <div>
              <label className="block text-xs font-bold text-gray-750 uppercase tracking-wider mb-1">
                Message
              </label>
              <textarea
                required
                rows={3}
                placeholder="Tell us how we can help you."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-950 focus:border-transparent resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-950 hover:bg-slate-900 text-white font-bold text-sm rounded-lg shadow-md transition-colors uppercase tracking-wider mt-4"
          >
            Submit Enquiry
          </button>
        </form>
      </div>
    </Modal>
  );
};

// 7. Fullscreen Search Overlay
export const SearchOverlay: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const articles = [
      'Inter-School Sports Meet schedule for 2026-2027 season release',
      'Birla Open Minds Admissions checklist and enrollment timelines',
      'Value development programs: Weekly themes and progressive study curriculum',
      'School sports programs & development fests',
      'Tuition guides, scholarships and fee structures for Birla Open Minds parents',
      'High School academics program: CBSE syllabus and AP subject modules',
      'Fine Arts department: Stage plays, band concerts, and visual arts galleries',
      'Middle school student leadership team openings'
    ];
    const filtered = articles.filter(a => a.toLowerCase().includes(query.toLowerCase()));
    setResults(filtered.length ? filtered : ['No matching campus articles or pages found.']);
  };

  if (!isOpen) return null;

  return (
    <div id="search-overlay" className="fixed inset-0 z-[110] bg-blue-950/98 flex flex-col p-6 overflow-y-auto">
      <div className="w-full max-w-4xl mx-auto flex justify-end">
        <button
          id="close-search-overlay"
          onClick={onClose}
          className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Close search"
        >
          <X className="w-8 h-8" />
        </button>
      </div>

      <div className="w-full max-w-2xl mx-auto mt-16 md:mt-24 space-y-8 flex-1">
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-widest text-[#a5b4fc]">
            School Search
          </label>
          <form onSubmit={handleSearch} className="relative flex items-center">
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you looking for today? (e.g. Sports, Tuition, CBSE)"
              className="w-full bg-white/10 border-b-2 border-white/40 focus:border-white px-4 py-3 pr-12 text-white placeholder-white/50 text-lg md:text-xl focus:outline-none transition-colors"
            />
            <button type="submit" className="absolute right-2 p-1 text-white/70 hover:text-white">
              <Search className="w-6 h-6" />
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {query.trim() && (
            <div className="flex items-center justify-between text-white/60 text-xs">
              <span>SEARCH RESULTS</span>
              <button onClick={() => { setQuery(''); setResults([]); }} className="hover:underline">Clear Search</button>
            </div>
          )}
          <div className="space-y-2">
            {results.map((res, index) => (
              <div 
                key={index} 
                className="p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-xl text-white font-sans text-sm md:text-base border border-white/5 cursor-pointer"
              >
                {res}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 8. Virtual Tour Video Modal Content
export const VirtualTourModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  return (
    <Modal id="virtual-tour" isOpen={isOpen} onClose={onClose}>
      <div className="w-full min-h-[460px] max-h-[85vh] bg-black flex flex-col items-center justify-center relative overflow-hidden group py-4">
        <video
          src="https://res.cloudinary.com/dspezarxg/video/upload/v1786345057/IMG_4773_adflns.mov"
          controls
          autoPlay
          loop
          muted
          playsInline
          className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
        />
      </div>
    </Modal>
  );
};
