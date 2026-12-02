import React from 'react';
import { motion } from 'motion/react';

interface PaymentBadge {
  id: string;
  label: string;
  sublabel: string;
  accentColor: string;
  offsetY: string;
}

const INDIAN_PAYMENTS: PaymentBadge[] = [
  { id: 'upi', label: 'UPI', sublabel: 'Instant Pay', accentColor: '#097969', offsetY: 'md:-translate-y-4' },
  { id: 'gpay', label: 'G Pay', sublabel: 'Google Pay', accentColor: '#1A73E8', offsetY: 'md:translate-y-3' },
  { id: 'phonepe', label: 'PhonePe', sublabel: 'UPI Verified', accentColor: '#5F259F', offsetY: 'md:translate-y-10' },
  { id: 'paytm', label: 'Paytm', sublabel: 'Wallet & UPI', accentColor: '#00BAF2', offsetY: 'md:translate-y-10' },
  { id: 'rupay', label: 'RuPay', sublabel: 'Domestic Card', accentColor: '#E86C1F', offsetY: 'md:translate-y-3' },
  { id: 'visa', label: 'VISA', sublabel: 'Cards & COD', accentColor: '#1434CB', offsetY: 'md:-translate-y-4' },
];

export const PaymentWaveSection: React.FC = () => {
  return (
    <section className="relative bg-[#EDF5FB] pt-10 sm:pt-16 pb-24 sm:pb-32 overflow-x-clip">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative">
        {/* Top-Left Handwritten Note (Matches "3-5 Days Delivery") */}
        <div className="hidden md:block absolute left-8 top-0">
          <p className="font-hand text-2xl sm:text-[26px] leading-tight text-[#0A4D9C] -rotate-6">
            2–4 Days
            <br />
            Pan-India Delivery
          </p>
        </div>

        {/* Centered Display Headline Matching "Don't just crave It. / Get It." */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display font-bold tracking-tight leading-[1.04] text-[2.4rem] sm:text-[3.5rem] lg:text-[4.1rem] text-[#0A4D9C]">
            <span className="block">Don&apos;t just sip It.</span>
            <span className="block text-[#3E89D1]">Switch It.</span>
          </h2>
        </motion.div>

        {/* Curved Horizontal Wave of Pure-White Circular Indian Payment Badges (Matches 01:00) */}
        <div className="mt-12 sm:mt-14 grid grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6 items-center justify-items-center pb-8 md:pb-16">
          {INDIAN_PAYMENTS.map((pm, idx) => (
            <motion.div
              key={pm.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full bg-white ring-1 ring-[#0A4D9C]/8 hover:ring-[#D98A2B]/60 shadow-[0_18px_38px_-14px_rgba(10,77,156,0.16)] flex flex-col items-center justify-center text-center p-3 transition-all duration-300 hover:scale-105 ${pm.offsetY}`}
            >
              <span
                style={{ color: pm.accentColor }}
                className="font-display font-extrabold text-lg sm:text-2xl tracking-tight leading-none"
              >
                {pm.label}
              </span>
              <span className="mt-1.5 text-[10px] sm:text-[11px] font-medium text-[#5E82AB]">
                {pm.sublabel}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom-Right Handwritten Note (Matches "Free Shipping over £40.00") */}
        <div className="mt-6 md:mt-2 flex justify-center md:justify-end md:pr-12">
          <p className="font-hand text-2xl sm:text-[28px] leading-tight text-[#0A4D9C] -rotate-3 text-center md:text-right">
            Free Shipping across India
            <br />
            over ₹499
          </p>
        </div>
      </div>
    </section>
  );
};
