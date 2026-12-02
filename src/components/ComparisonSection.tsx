import React from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { COMPARISON_ROWS, EDITORIAL_ASSETS } from '../data/mizuhaContent';
import { LotusCrestMedallion } from './IndianMotifs';

export const ComparisonSection: React.FC = () => {
  return (
    <section className="relative bg-[#EDF5FB] pb-20 sm:pb-28 px-4 sm:px-8 z-30">
      <div className="max-w-[1260px] mx-auto relative">
        {/* Contemporary Indian Lotus & Kaveri Droplet Crest Bridging the Top Border */}
        <LotusCrestMedallion className="absolute -top-9 left-1/2 -translate-x-1/2 z-20" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[28px] overflow-hidden shadow-[0_24px_64px_-24px_rgba(10,77,156,0.18)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Column: Crisp Editorial Pouring Water Macro Photo */}
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[560px] bg-[#D8ECFA] overflow-hidden">
            <img
              src={EDITORIAL_ASSETS.compareWater}
              alt="Crystal-clear six-stage purified Mizuha drinking water pouring over translucent ice cubes"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Headline + Clean Comparison Table */}
          <div className="lg:col-span-7 p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
            <h2 className="font-display font-bold tracking-tight leading-[1.06] text-[2rem] sm:text-[2.75rem] lg:text-[3.1rem]">
              <span className="block text-[#3E89D1]">Pure for you.</span>
              <span className="block text-[#0A4D9C]">See the difference.</span>
            </h2>

            <div className="mt-8 sm:mt-10 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0A4D9C]/12">
                    <th className="pb-4 pr-4 text-xs sm:text-sm font-semibold text-[#5E82AB]">
                      Benefits
                    </th>
                    <th className="pb-4 px-3 text-center w-28 sm:w-36">
                      <span className="inline-flex flex-col items-center font-display font-extrabold tracking-tight text-base sm:text-lg text-[#0A4D9C]">
                        <span>MIZUHA</span>
                        <span aria-hidden="true" className="mt-1 h-[2px] w-8 rounded-full bg-[#D98A2B]" />
                      </span>
                    </th>
                    <th className="pb-4 pl-3 text-center text-xs sm:text-sm font-semibold text-[#5E82AB] w-28 sm:w-36">
                      Plastic Bottles
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0A4D9C]/8">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.benefit} className="group">
                      <td className="py-4 pr-4 text-sm sm:text-[15px] font-medium text-[#184478]">
                        {row.benefit}
                      </td>
                      <td className="py-3 px-2 sm:px-3 text-center">
                        <div className="mx-auto w-20 sm:w-24 h-10 rounded-lg bg-[#EDF5FB] flex items-center justify-center text-[#0A4D9C]">
                          <Check className="w-5 h-5 stroke-[2.5]" aria-label="Included in Mizuha" />
                        </div>
                      </td>
                      <td className="py-3 pl-2 sm:pl-3 text-center">
                        <div className="mx-auto w-10 h-10 flex items-center justify-center text-[#0A4D9C]/45">
                          <X className="w-4 h-4 stroke-[2.2]" aria-label="Not in plastic bottles" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
