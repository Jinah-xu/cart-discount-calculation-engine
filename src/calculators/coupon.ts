import { CartItem } from '../models/cart';
import { FixedAmountCoupon, PercentageCoupon } from '../models/campaign';

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    if (item.price < 0 || item.quantity < 0) {
      throw new Error('Item price and quantity must non-negative');
    }
    return total + item.price * item.quantity;
  }, 0);
}

export function applyFixedAmountCoupon(
  currentTotal: number,
  campaign: FixedAmountCoupon
): number {
  if (campaign.amount < 0) {
    throw new Error('Coupon amount cannot be negative');
  }

  const newTotal = currentTotal - campaign.amount;
  // ป้องกันยอดรวมติดลบ หากส่วนลดมากกว่าราคาสินค้า
  return Math.max(0, newTotal);
}

export function applyPercentageCoupon(
  currentTotal: number,
  campaign: PercentageCoupon
): number {
  if (campaign.percentage < 0 || campaign.percentage > 100) {
    throw new Error('Percentage must be between 0 and 100');
  }

  const discountAmount = currentTotal * (campaign.percentage / 100);
  const newTotal = currentTotal - discountAmount;
  
  return Math.max(0, newTotal);
}