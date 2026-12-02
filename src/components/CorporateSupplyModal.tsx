import React, { useState } from 'react';
import { Building2, CheckCircle2, X } from 'lucide-react';

interface CorporateSupplyModalProps {
  open: boolean;
  onClose: () => void;
}

export const CorporateSupplyModal: React.FC<CorporateSupplyModalProps> = ({ open, onClose }) => {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [useCase, setUseCase] = useState('Corporate Office & Boardrooms');
  const [volume, setVolume] = useState('500 – 2,000 cans');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setCompany('');
    setContactName('');
    setEmail('');
    setPhone('');
    setCity('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07264D]/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="corporate-supply-title"
    >
      <div className="relative w-full max-w-xl rounded-[28px] bg-white shadow-[0_32px_80px_-20px_rgba(7,38,77,0.45)] border border-[#0A4D9C]/10 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#EDF5FB] px-6 sm:px-8 py-5 flex items-center justify-between border-b border-[#0A4D9C]/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0A4D9C] text-white flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="corporate-supply-title"
                className="font-display font-bold text-lg sm:text-xl text-[#0A4D9C]"
              >
                Request Corporate Supply
              </h2>
              <p className="text-xs text-[#356396]">
                300ml 100% recyclable cans for offices, summits &amp; enterprise campuses
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close corporate supply form"
            className="w-9 h-9 rounded-full bg-white text-[#0A4D9C] hover:bg-[#0A4D9C] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-[#EDF5FB] text-[#0A4D9C] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="mt-4 font-display font-bold text-2xl text-[#0A4D9C]">
                Request Received
              </h3>
              <p className="mt-2 text-sm text-[#356396] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#0A4D9C]">{contactName || 'Partner'}</span>. Our
                B2B supply team will reach out to{' '}
                <span className="font-semibold text-[#0A4D9C]">{email}</span> within 24 hours with
                custom pricing and dispatch timelines for{' '}
                <span className="font-semibold text-[#0A4D9C]">{company || 'your organization'}</span>.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#0A4D9C] text-white text-sm font-bold hover:bg-[#083D7C] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Acme Tech India"
                    className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] placeholder:text-[#356396]/50 focus:outline-none focus:border-[#0A4D9C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] placeholder:text-[#356396]/50 focus:outline-none focus:border-[#0A4D9C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] placeholder:text-[#356396]/50 focus:outline-none focus:border-[#0A4D9C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] placeholder:text-[#356396]/50 focus:outline-none focus:border-[#0A4D9C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                    Primary Use Case
                  </label>
                  <select
                    value={useCase}
                    onChange={(e) => setUseCase(e.target.value)}
                    className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:outline-none focus:border-[#0A4D9C]"
                  >
                    <option>Corporate Office &amp; Boardrooms</option>
                    <option>Summit / Conference / Event</option>
                    <option>Hospitality &amp; Executive Lounge</option>
                    <option>Enterprise Campus</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                    Estimated Volume
                  </label>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:outline-none focus:border-[#0A4D9C]"
                  >
                    <option>500 – 2,000 cans</option>
                    <option>2,000 – 10,000 cans</option>
                    <option>10,000+ cans / Monthly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                  Delivery City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bengaluru, Mumbai, Hyderabad, Chennai"
                  className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] placeholder:text-[#356396]/50 focus:outline-none focus:border-[#0A4D9C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A4D9C] mb-1.5">
                  Additional Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Event date, recurring schedule, or custom branding inquiry..."
                  className="w-full rounded-xl border border-[#0A4D9C]/20 bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#0A4D9C] placeholder:text-[#356396]/50 focus:outline-none focus:border-[#0A4D9C] resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#356396] hover:text-[#0A4D9C] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-[#0A4D9C] hover:bg-[#083D7C] text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(10,77,156,0.45)] transition-all cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
