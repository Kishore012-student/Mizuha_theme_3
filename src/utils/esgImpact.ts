export interface EsgImpactMetrics {
  cansCount: number;
  petBottlesEliminated: number;
  plasticDivertedKg: number;
  co2SavedKg: number;
  energySavedKwh: number;
  safaiSaathiValueInr: number;
  recycledAluKg: number;
}

export interface EsgInquiryInput {
  organization: string;
  contactName: string;
  email: string;
  eventType: 'corporate' | 'wedding' | 'hospitality' | 'campus';
  estimatedCans: number;
}

export interface EsgInquiryValidation {
  valid: boolean;
  errors: Partial<Record<keyof EsgInquiryInput, string>>;
}

/**
 * Industry-aligned lifecycle assumptions for a 300ml Indian beverage container:
 * - Standard 300-500ml PET bottle mass: ~18g (0.018 kg)
 * - 300ml sleek aluminium can mass: ~13g (0.013 kg)
 * - Net CO2e reduction switching from virgin PET to closed-loop recycled aluminium: ~0.068 kg CO2e / can
 * - Energy saved recycling aluminium vs primary smelting (~95% savings, ~14 kWh/kg primary): ~0.173 kWh / can
 * - Indian urban kabadiwala / MRF clean aluminium can scrap value: ~₹145 / kg
 */
const PET_BOTTLE_KG = 0.018;
const ALU_CAN_KG = 0.013;
const CO2_SAVED_PER_CAN_KG = 0.068;
const ENERGY_SAVED_PER_CAN_KWH = 0.173;
const INDIA_ALU_SCRAP_INR_PER_KG = 145;

export function calculateEsgImpact(rawCans: number): EsgImpactMetrics {
  const cansCount = Number.isFinite(rawCans) ? Math.max(1, Math.round(rawCans)) : 1;
  const plasticDivertedKg = Number((cansCount * PET_BOTTLE_KG).toFixed(1));
  const recycledAluKg = Number((cansCount * ALU_CAN_KG).toFixed(1));
  const co2SavedKg = Number((cansCount * CO2_SAVED_PER_CAN_KG).toFixed(1));
  const energySavedKwh = Math.round(cansCount * ENERGY_SAVED_PER_CAN_KWH);
  const safaiSaathiValueInr = Math.round(cansCount * ALU_CAN_KG * INDIA_ALU_SCRAP_INR_PER_KG);

  return {
    cansCount,
    petBottlesEliminated: cansCount,
    plasticDivertedKg,
    co2SavedKg,
    energySavedKwh,
    safaiSaathiValueInr,
    recycledAluKg,
  };
}

export function validateEsgInquiryForm(input: EsgInquiryInput): EsgInquiryValidation {
  const errors: Partial<Record<keyof EsgInquiryInput, string>> = {};

  if (input.organization.trim().length < 2) {
    errors.organization = 'Enter your company, café, or event name.';
  }
  if (input.contactName.trim().length < 2) {
    errors.contactName = 'Enter a contact person name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email address for the BRSR / ESG pack sheet.';
  }
  if (!Number.isFinite(input.estimatedCans) || input.estimatedCans < 48) {
    errors.estimatedCans = 'Minimum B2B / event volume is 48 cans (1 Utsav Box).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
