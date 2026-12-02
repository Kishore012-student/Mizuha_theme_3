export interface CartItem {
  packId: string;
  name: string;
  unitPriceInr: number;
  cansPerPack: number;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  totalCans: number;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  freeShippingRemainingInr: number;
  qualifiesForFreeShipping: boolean;
}

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  city: string;
  pincode: string;
  paymentMethod: 'upi' | 'cod';
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export const FREE_SHIPPING_THRESHOLD_INR = 499;
export const STANDARD_SHIPPING_INR = 69;

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function addOrIncrementItem(items: CartItem[], incoming: Omit<CartItem, 'quantity'>, qty = 1): CartItem[] {
  const safeQty = Math.max(1, Math.floor(qty));
  const existing = items.find((item) => item.packId === incoming.packId);
  if (existing) {
    return items.map((item) =>
      item.packId === incoming.packId ? { ...item, quantity: item.quantity + safeQty } : item
    );
  }
  return [...items, { ...incoming, quantity: safeQty }];
}

export function updateItemQuantity(items: CartItem[], packId: string, delta: number): CartItem[] {
  return items
    .map((item) => (item.packId === packId ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalCans = items.reduce((sum, i) => sum + i.cansPerPack * i.quantity, 0);
  const subtotalInr = items.reduce((sum, i) => sum + i.unitPriceInr * i.quantity, 0);
  const qualifiesForFreeShipping = subtotalInr >= FREE_SHIPPING_THRESHOLD_INR;
  const shippingInr = subtotalInr === 0 || qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_INR;
  const freeShippingRemainingInr = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotalInr);

  return {
    itemCount,
    totalCans,
    subtotalInr,
    shippingInr,
    totalInr: subtotalInr + shippingInr,
    freeShippingRemainingInr,
    qualifiesForFreeShipping,
  };
}

export function validateCheckoutForm(input: CheckoutFormInput): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitsPhone = input.phone.replace(/\D/g, '');
  const normalizedPhone = digitsPhone.length === 12 && digitsPhone.startsWith('91')
    ? digitsPhone.slice(2)
    : digitsPhone;
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (input.city.trim().length < 2) {
    errors.city = 'Enter your delivery city.';
  }

  const digitsPin = input.pincode.replace(/\D/g, '');
  if (!/^[1-9]\d{5}$/.test(digitsPin)) {
    errors.pincode = 'Enter a valid 6-digit Indian PIN code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateOrderNumber(seed = Date.now()): string {
  const tail = String(Math.abs(seed) % 10000).padStart(4, '0');
  return `MZH-${tail}`;
}
