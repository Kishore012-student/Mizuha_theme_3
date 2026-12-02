import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, FileCheck2, IndianRupee, Leaf, Recycle, Zap } from 'lucide-react';
import { ESG_CALCULATOR_PRESETS } from '../data/esgContent';
import { PACK_PRODUCTS, PackProduct } from '../data/mizuhaContent';
import { formatINR } from '../utils/cartStore';
import {
  calculateEsgImpact,
  EsgInquiryInput,
  validateEsgInquiryForm,
} from '../utils/esgImpact';
import { PillActionButton } from './MizuhaWordmark';

interface EsgImpactCalculatorProps {
  onAddPack: (pack: PackProduct) => void;
}

export const EsgImpactCalculator: React.FC<EsgImpactCalculatorProps> = ({ onAddPack }) => {
  const [cansCount, setCansCount] = useState<number>(3000);
  const [showInquiry, setShowInquiry] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [form, setForm] = useState<EsgInquiryInput>({
    organization: '',
    contactName: '',
    email: '',
    eventType: 'corporate',
    estimatedCans: 3000,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EsgInquiryInput, string>>>({});

  const metrics = calculateEsgImpact(cansCount);

  const handleSelectPreset = (cans: number) => {
    setCansCount(cans);
    setForm((prev) => ({ ...prev, estimatedCans: cans }));
  };

  const handleSliderChange = (value: number) => {
    setCansCount(value);
    setForm((prev) => ({ ...prev, estimatedCans: value }));
  };

  const handleBuyMatchingPack = () => {
    const chosen =
      cansCount >= 1000
        ? PACK_PRODUCTS[3] // 48-Pack Utsav & Wedding Box
        : cansCount >= 200
          ? PACK_PRODUCTS[2] // 24-Pack Event Case
          : PACK_PRODUCTS[1]; // 12-Pack Home & Studio
    onAddPack(chosen);
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateEsgInquiryForm({ ...form, estimatedCans: cansCount });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const refCode = `BRSR-${String(Date.now()).slice(-4)}`;
    setSubmittedRef(refCode);
  };

  return (
    <section id="esg-calculator" className="relative py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-[1260px] mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-hand text-2xl sm:text-3xl text-[#D98A2B] -rotate-1">
            Quantify Your Plastic-Free Switch
          </p>
          <h2 className="mt-1 font-display font-bold tracking-tight leading-[1.04] text-[2.2rem] sm:text-[3.3rem] text-[#0A4D9C] text-balance">
            Calculate your Indian ESG &amp; BRSR impact.
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#356396] max-w-xl mx-auto">
            Model how switching your home, Bengaluru studio, Indian wedding, or corporate campus
            from single-use PET bottles to 300ml Mizuha aluminium cans lowers carbon, waste, and
            fuels local waste-picker recovery.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 bg-white rounded-[28px] p-6 sm:p-10 lg:p-12 shadow-[0_24px_64px_-24px_rgba(10,77,156,0.18)] border border-[#0A4D9C]/8"
        >
          {/* Presets + Slider Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5E82AB]">
                  Quick Indian Scenarios
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ESG_CALCULATOR_PRESETS.map((preset) => {
                    const active = cansCount === preset.cans;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset.cans)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C] ${
                          active
                            ? 'bg-[#0A4D9C] text-white border-[#0A4D9C] shadow-sm'
                            : 'bg-[#EDF5FB]/70 text-[#0A4D9C] border-[#0A4D9C]/12 hover:bg-[#D8ECFA]'
                        }`}
                      >
                        <span className="block truncate">{preset.label}</span>
                        <span
                          className={`block mt-0.5 tabular-nums ${
                            active ? 'text-white/80' : 'text-[#356396]'
                          }`}
                        >
                          {preset.cans.toLocaleString('en-IN')} cans
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="esg-cans-slider"
                    className="text-sm font-bold text-[#0A4D9C]"
                  >
                    Single-Use PET Bottles Replaced
                  </label>
                  <span
                    data-testid="esg-selected-cans"
                    className="font-display font-extrabold text-2xl sm:text-3xl text-[#0A4D9C] tabular-nums"
                  >
                    {metrics.cansCount.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="esg-cans-slider"
                  type="range"
                  min={36}
                  max={25000}
                  step={12}
                  value={Math.min(25000, Math.max(36, cansCount))}
                  onChange={(e) => handleSliderChange(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0A4D9C] cursor-pointer"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-medium text-[#5E82AB] tabular-nums">
                  <span>36 cans (Conscious Home)</span>
                  <span>25,000 cans</span>
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <PillActionButton
                  label="Add Matching Pack"
                  onClick={handleBuyMatchingPack}
                  ariaLabel="Add matching Mizuha aluminium pack to bag"
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowInquiry((v) => !v);
                    setSubmittedRef(null);
                  }}
                  className="px-4 py-2.5 rounded-full border border-[#0A4D9C]/25 text-xs sm:text-sm font-semibold text-[#0A4D9C] hover:bg-[#EDF5FB] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A4D9C]"
                >
                  {showInquiry ? 'Hide BRSR Quote Form' : 'Request BRSR / Event Sheet'}
                </button>
              </div>
            </div>

            {/* Right 7 Cols: Live ESG Output Metrics Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#EDF5FB] p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#356396]">
                    PET Plastic Waste Diverted
                  </span>
                  <Recycle className="w-4 h-4 text-[#0A4D9C]" aria-hidden="true" />
                </div>
                <p
                  data-testid="esg-plastic-kg"
                  className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#0A4D9C] tabular-nums"
                >
                  {metrics.plasticDivertedKg.toLocaleString('en-IN')} kg
                </p>
                <p className="mt-1 text-xs text-[#356396]">
                  {metrics.petBottlesEliminated.toLocaleString('en-IN')} single-use PET bottles kept
                  out of Indian landfills &amp; waterways.
                </p>
              </div>

              <div className="rounded-2xl bg-[#EDF5FB] p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#356396]">
                    Estimated CO₂e Avoided
                  </span>
                  <Leaf className="w-4 h-4 text-[#0A4D9C]" aria-hidden="true" />
                </div>
                <p
                  data-testid="esg-co2-kg"
                  className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#0A4D9C] tabular-nums"
                >
                  {metrics.co2SavedKg.toLocaleString('en-IN')} kg
                </p>
                <p className="mt-1 text-xs text-[#356396]">
                  Net carbon reduction from closed-loop recycled aluminium vs. virgin PET.
                </p>
              </div>

              <div className="rounded-2xl bg-[#EDF5FB] p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#356396]">
                    Recycling Energy Saved (95%)
                  </span>
                  <Zap className="w-4 h-4 text-[#D98A2B]" aria-hidden="true" />
                </div>
                <p
                  data-testid="esg-energy-kwh"
                  className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#0A4D9C] tabular-nums"
                >
                  {metrics.energySavedKwh.toLocaleString('en-IN')} kWh
                </p>
                <p className="mt-1 text-xs text-[#356396]">
                  Energy conserved remelting {metrics.recycledAluKg.toLocaleString('en-IN')} kg of
                  UBC aluminium instead of bauxite ore.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0A4D9C] text-white p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/80">
                    Closed-Loop Aluminium Recovered
                  </span>
                </div>
                <p
                  data-testid="esg-safai-value"
                  className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-white tabular-nums"
                >
                  {metrics.recycledAluKg.toLocaleString('en-IN')} kg
                </p>
                <p className="mt-1 text-xs text-white/80">
                  Infinitely recyclable aluminium returned to India’s 60-day closed loop.
                </p>
              </div>
            </div>
          </div>

          {/* Expandable Corporate BRSR / Indian Event Quote Form */}
          {showInquiry && (
            <div className="mt-8 pt-8 border-t border-[#0A4D9C]/12">
              {submittedRef ? (
                <div
                  data-testid="esg-inquiry-confirmed"
                  className="rounded-2xl bg-[#EDF5FB] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0A4D9C] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-bold text-lg text-[#0A4D9C]">
                        ESG &amp; BRSR Pack Sheet Requested ({submittedRef})
                      </p>
                      <p className="text-sm text-[#356396] mt-0.5">
                        Prepared for <span className="font-semibold text-[#0A4D9C]">{form.organization}</span>{' '}
                        ({metrics.cansCount.toLocaleString('en-IN')} cans · {metrics.plasticDivertedKg} kg PET diverted).
                        Our Indian institutional team will send your sample EPR &amp; BRSR summary to{' '}
                        <span className="font-semibold text-[#0A4D9C]">{form.email}</span>.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-4">
                  <div className="flex items-center gap-2 text-[#0A4D9C]">
                    <FileCheck2 className="w-5 h-5 text-[#D98A2B]" />
                    <h3 className="font-display font-bold text-lg">
                      Request SEBI BRSR Core / Zero-Plastic Event Supply Sheet
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label
                        htmlFor="esg-org"
                        className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                      >
                        Company / Event Name
                      </label>
                      <input
                        id="esg-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="e.g. Chennai Tech Campus"
                        className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                      />
                      {errors.organization && (
                        <p className="mt-1 text-xs text-red-600">{errors.organization}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="esg-contact"
                        className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                      >
                        Contact Name
                      </label>
                      <input
                        id="esg-contact"
                        type="text"
                        value={form.contactName}
                        onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                        placeholder="e.g. Divya Natarajan"
                        className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                      />
                      {errors.contactName && (
                        <p className="mt-1 text-xs text-red-600">{errors.contactName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="esg-email"
                        className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                      >
                        Work or Event Email
                      </label>
                      <input
                        id="esg-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="sustainability@company.in"
                        className="w-full rounded-xl border border-[#0A4D9C]/20 px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="esg-type"
                        className="block text-xs font-semibold text-[#0A4D9C] mb-1"
                      >
                        Use Case
                      </label>
                      <select
                        id="esg-type"
                        value={form.eventType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            eventType: e.target.value as EsgInquiryInput['eventType'],
                          })
                        }
                        className="w-full rounded-xl border border-[#0A4D9C]/20 bg-white px-3.5 py-2.5 text-sm text-[#0A4D9C] focus:border-[#0A4D9C] focus:outline-none"
                      >
                        <option value="corporate">Corporate Office / BRSR</option>
                        <option value="wedding">Indian Wedding / Utsav</option>
                        <option value="hospitality">Hotel / Boutique Café</option>
                        <option value="campus">University / Tech Park</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#0A4D9C] text-white text-sm font-semibold hover:bg-[#07366F] transition-colors cursor-pointer"
                    >
                      Generate ESG Partner Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
