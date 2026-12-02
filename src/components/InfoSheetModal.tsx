import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Recycle, ShieldCheck, Truck, X } from 'lucide-react';
import { FACILITY_DETAILS, NUTRITION_FACTS } from '../data/mizuhaContent';

export type InfoTab = 'nutrition' | 'shipping' | 'sustainability';

interface InfoSheetModalProps {
  activeTab: InfoTab | null;
  onChangeTab: (tab: InfoTab) => void;
  onClose: () => void;
}

export const InfoSheetModal: React.FC<InfoSheetModalProps> = ({
  activeTab,
  onChangeTab,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {activeTab && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Mizuha Product Information"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#07264D]/55"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[560px] rounded-[24px] bg-white shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#0A4D9C]/10">
              <h2 className="font-display font-bold text-xl text-[#0A4D9C]">
                Mizuha Product Transparency
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close information modal"
                className="w-9 h-9 rounded-full bg-[#EDF5FB] text-[#0A4D9C] flex items-center justify-center hover:bg-[#0A4D9C] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Clean Segmented Tabs */}
            <div className="px-6 pt-4">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EDF5FB]">
                {(
                  [
                    { id: 'nutrition', label: 'Nutrition & Facility' },
                    { id: 'shipping', label: 'Pan-India Shipping' },
                    { id: 'sustainability', label: '60-Day Loop' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeTab(t.id)}
                    className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === t.id
                        ? 'bg-white text-[#0A4D9C] shadow-xs'
                        : 'text-[#356396] hover:text-[#0A4D9C]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 text-sm text-[#285385] space-y-4">
              {activeTab === 'nutrition' && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-base text-[#0A4D9C]">
                      Nutritional Information (per 100 ml)
                    </span>
                    {/* Authentic FSSAI Indian Vegetarian Green Dot Symbol */}
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800"
                      title="100% Vegetarian"
                    >
                      <span className="w-4 h-4 border-2 border-emerald-700 flex items-center justify-center rounded-[2px]">
                        <span className="w-2 h-2 rounded-full bg-emerald-700" />
                      </span>
                      100% Veg
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#0A4D9C]/15 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <tbody className="divide-y divide-[#0A4D9C]/10">
                        {NUTRITION_FACTS.map((fact) => (
                          <tr key={fact.label}>
                            <td className="px-4 py-2.5 font-medium text-[#184478]">{fact.label}</td>
                            <td className="px-4 py-2.5 text-right font-bold text-[#0A4D9C] tabular-nums">
                              {fact.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-xl bg-[#EDF5FB] p-4 space-y-1 text-xs leading-relaxed">
                    <p className="font-bold text-[#0A4D9C]">Manufactured &amp; Packed By:</p>
                    <p>{FACILITY_DETAILS.manufacturer}</p>
                    <p>{FACILITY_DETAILS.address}</p>
                    <p className="pt-1 text-[#356396]">
                      Ingredients: Purified Drinking Water · {FACILITY_DETAILS.netVolume} · Best
                      Before 12 Months.
                    </p>
                  </div>
                </>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-[#0A4D9C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#0A4D9C]">
                        2–4 Day Dispatch Across India
                      </h3>
                      <p className="mt-1 leading-relaxed">
                        Orders placed before 2:00 PM IST ship the same day from our Indian
                        bottling facility and regional hubs in Bengaluru, Chennai, and Mumbai.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#EDF5FB] p-4 space-y-2 text-xs">
                    <p className="font-bold text-[#0A4D9C]">Shipping Rates</p>
                    <p>• Orders ₹499 and above: Free Pan-India Shipping</p>
                    <p>• Orders under ₹499: Flat ₹69 delivery fee</p>
                    <p>• Payments accepted: UPI (GPay, PhonePe, Paytm), RuPay, Visa, Mastercard, and Cash on Delivery.</p>
                  </div>
                </div>
              )}

              {activeTab === 'sustainability' && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Recycle className="w-5 h-5 text-[#0A4D9C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#0A4D9C]">
                        Back on Shelves in 60 Days
                      </h3>
                      <p className="mt-1 leading-relaxed">
                        Unlike PET plastic bottles that downcycle and linger in landfills for
                        centuries, aluminium is infinitely recyclable with 95% less energy than
                        mining virgin metal.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0A4D9C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#0A4D9C]">
                        BPA-NI Food-Grade Interior &amp; Six-Stage Cascade
                      </h3>
                      <p className="mt-1 leading-relaxed">
                        Every can is lined with an FDA-approved BPA-NI protective layer and filled
                        with six-stage cascade purified drinking water free of animal-derived
                        filtration aids.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
