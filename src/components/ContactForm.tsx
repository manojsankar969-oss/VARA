import React, { useState, useEffect } from 'react';
import { Send, MessageCircle, CheckCircle, AlertCircle, RefreshCw, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import { CONTACT } from '../constants';
import { submitInquiry, getWhatsAppUrl, formatWhatsAppMessage } from '../services/api';

export const ContactForm: React.FC = () => {
  const { selectedRoom, setSelectedRoom } = useBooking();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    roomType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // Sync selectedRoom context with form state
  useEffect(() => {
    if (selectedRoom) {
      setFormData((prev) => ({
        ...prev,
        roomType: selectedRoom === 'visit' ? 'visit' : selectedRoom
      }));
    }
  }, [selectedRoom]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Please enter your full name.';
    if (!formData.phone.trim() || formData.phone.length < 10) return 'Please enter a valid 10-digit phone number.';
    if (!formData.email.trim() || !formData.email.includes('@')) return 'Please enter a valid email address.';
    if (!formData.roomType) return 'Please select a room sharing preference.';
    return null;
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      triggerToast(error, 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitInquiry(formData);
      triggerToast(result.message, 'success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        roomType: '',
        message: ''
      });
      setSelectedRoom('');
    } catch {
      triggerToast('Failed to submit inquiry. Please try again or contact us via WhatsApp.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppClick = () => {
    const error = validateForm();
    if (error) {
      triggerToast(`${error} We will format it for WhatsApp!`, 'error');
      return;
    }

    const messageText = formatWhatsAppMessage(formData);
    window.open(getWhatsAppUrl(CONTACT.WHATSAPP_NUMBER, messageText), '_blank');
  };

  const triggerToast = (msg: string, type: 'success' | 'error') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#151515] relative overflow-hidden bg-secondary-bg border-t border-neutral-100">
      {/* Background glow shadow */}
      <div className="glow-light top-[30%] left-[10%] opacity-35 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Storytelling block (Left) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 text-left"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-200 bg-white text-neutral-600 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            Get in touch
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-neutral-900 mb-6">
            Begin Your <br />
            <span className="text-gold-pure-gradient">Luxury Journey.</span>
          </h2>
          <p className="text-neutral-600 text-base font-light leading-relaxed mb-8">
            Have questions about room layouts, onboarding checks, or customizable meals? Leave a message or trigger an instant WhatsApp chat to connect with our admissions officer directly.
          </p>

          {/* Quick contact detail cards */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#AA7C11]/10 border border-[#AA7C11]/25 flex items-center justify-center text-accent-gold">
                <Phone size={20} />
              </div>
              <div>
                <span className="block text-[10px] text-neutral-500 uppercase font-bold tracking-wider leading-none mb-1">Direct Admissions Office</span>
                <a href={`tel:${CONTACT.PHONE}`} className="text-sm font-semibold text-neutral-800 hover:text-accent-gold transition-colors font-sans">
                  {CONTACT.PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#AA7C11]/10 border border-[#AA7C11]/25 flex items-center justify-center text-accent-gold">
                <Mail size={20} />
              </div>
              <div>
                <span className="block text-[10px] text-neutral-500 uppercase font-bold tracking-wider leading-none mb-1 font-display">Email Support Desk</span>
                <a href={`mailto:${CONTACT.EMAIL}`} className="text-sm font-semibold text-neutral-800 hover:text-accent-gold transition-colors">
                  {CONTACT.EMAIL}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Lead Form Block (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="lg:col-span-7"
        >
          <div className="p-8 md:p-10 rounded-3xl glass-card border border-neutral-200 shadow-2xl relative bg-white">
            <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/45 to-transparent" />
            
            <h3 className="text-2xl font-bold text-neutral-900 mb-8 font-display">Inquiry & Visit Booking</h3>
            
            <form onSubmit={handleInquirySubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="relative">
                  <label htmlFor="name" className="block text-xs font-bold text-neutral-700 uppercase mb-2 tracking-wide">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/25 transition-all shadow-inner"
                  />
                </div>

                {/* Phone Number */}
                <div className="relative">
                  <label htmlFor="phone" className="block text-xs font-bold text-neutral-700 uppercase mb-2 tracking-wide">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit number"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/25 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email Address */}
                <div className="relative">
                  <label htmlFor="email" className="block text-xs font-bold text-neutral-700 uppercase mb-2 tracking-wide">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/25 transition-all shadow-inner"
                  />
                </div>

                {/* Room Preference Select */}
                <div className="relative">
                  <label htmlFor="roomType" className="block text-xs font-bold text-neutral-700 uppercase mb-2 tracking-wide">Room Preference</label>
                  <select
                    id="roomType"
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-850 text-sm focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/25 transition-all cursor-pointer shadow-sm"
                  >
                    <option value="" disabled className="text-neutral-500">Choose Sharing Type</option>
                    <option value="single" className="text-neutral-800 bg-white">Single Sharing Suite (₹14,500/mo)</option>
                    <option value="double" className="text-neutral-800 bg-white">Double Sharing Space (₹9,800/mo)</option>
                    <option value="triple" className="text-neutral-800 bg-white">Triple Sharing Suite (₹8,500/mo)</option>
                    <option value="visit" className="text-neutral-800 bg-white">Schedule A Physical Site Visit</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <label htmlFor="message" className="block text-xs font-bold text-neutral-700 uppercase mb-2 tracking-wide">Message (Optional)</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share any specific requirements (e.g. food choice, check-in date)..."
                  className="w-full px-5 py-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 placeholder-neutral-400 text-sm focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/25 transition-all resize-none shadow-inner"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-stretch">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-4 rounded-xl bg-accent-gold hover:bg-[#936a0d] text-white font-extrabold text-sm tracking-wider uppercase transition-all shadow-lg hover:shadow-gold-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      <span>Sending inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Digital Inquiry</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="flex-1 py-4 rounded-xl border border-neutral-200 bg-neutral-50 hover:bg-[#AA7C11]/10 hover:border-[#AA7C11]/35 text-neutral-700 hover:text-accent-gold font-bold text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <MessageCircle size={16} className="text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Floating Success/Error Toast notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-8 right-8 z-50 p-5 rounded-2xl shadow-2xl flex items-start gap-3.5 max-w-sm backdrop-blur-xl border ${
              toastType === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-red-50 border-red-200 text-red-950'
            }`}
          >
            {toastType === 'success' ? (
              <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            ) : (
              <AlertCircle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <h4 className="text-sm font-extrabold font-display">
                {toastType === 'success' ? 'Inquiry Logged' : 'Validation Alert'}
              </h4>
              <p className="text-xs mt-1 leading-normal font-medium">
                {toastMessage}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
