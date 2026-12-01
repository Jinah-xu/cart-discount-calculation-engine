import { CartItem } from '../models/cart';
import { CategoryPercentageOnTop, PointsOnTop } from '../models/campaign';

export function applyCategoryPercentageOnTop(
  currentTotal: number,
  items: CartItem[],
  campaign: CategoryPercentageOnTop
): number {
  if (campaign.percentage < 0 || campaign.percentage > 100) {
    throw new Error('Percentage must be between 0 and 100');
  }

  const categoryTotal = items
    .filter(item => item.category === campaign.targetCategory)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  const discountAmount = categoryTotal * (campaign.percentage / 100);

  const newTotal = currentTotal - discountAmount;
  return Math.max(0, newTotal);
}

export function applyPointsOnTop(
  currentTotal: number,
  campaign: PointsOnTop
): number {
  if (campaign.customerPoints < 0) {
    throw new Error('Customer points cannot be negative');
  }

  const maxDiscountAllowed = currentTotal * 0.20;

  const actualDiscount = Math.min(campaign.customerPoints, maxDiscountAllowed);

  const newTotal = currentTotal - actualDiscount;
  return Math.max(0, newTotal);
}