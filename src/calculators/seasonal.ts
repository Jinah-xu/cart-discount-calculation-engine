import { EveryXGetYSeasonal } from '../models/campaign';

export function applyEveryXGetYSeasonal(
  currentTotal: number,
  campaign: EveryXGetYSeasonal
): number {
  if (campaign.everyX <= 0) {
    throw new Error('everyX parameter must be greater than 0');
  }

  if (campaign.discountY < 0) {
    throw new Error('discountY parameter cannot be negative');
  }

  const count = Math.floor(currentTotal / campaign.everyX);

  const totalDiscount = count * campaign.discountY;

  const newTotal = currentTotal - totalDiscount;
  return Math.max(0, newTotal);
}