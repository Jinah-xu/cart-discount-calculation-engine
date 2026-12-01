import { ShoppingCart } from './models/cart';
import { Campaign, CampaignCategory } from './models/campaign';
import { calculateCartTotal, applyFixedAmountCoupon, applyPercentageCoupon } from './calculators/coupon';
import { applyCategoryPercentageOnTop, applyPointsOnTop } from './calculators/ontop';
import { applyEveryXGetYSeasonal } from './calculators/seasonal';

export interface DiscountResult {
  initialPrice: number;
  finalPrice: number;
  totalDiscount: number;
  appliedCampaigns: string[];
}

export class DiscountService {

  public calculateFinalPrice(cart: ShoppingCart, campaigns: Campaign[]): DiscountResult {
    this.validateInputs(cart, campaigns);

    const initialPrice = calculateCartTotal(cart.items);
    let currentPrice = initialPrice;
    const appliedCampaigns: string[] = [];

    const couponCampaign = campaigns.find(c => c.category === 'Coupon');
    const onTopCampaign = campaigns.find(c => c.category === 'On Top');
    const seasonalCampaign = campaigns.find(c => c.category === 'Seasonal');

    if (couponCampaign) {
      if (couponCampaign.type === 'FIXED_AMOUNT') {
        currentPrice = applyFixedAmountCoupon(currentPrice, couponCampaign);
      } else if (couponCampaign.type === 'PERCENTAGE_DISCOUNT') {
        currentPrice = applyPercentageCoupon(currentPrice, couponCampaign);
      }
      appliedCampaigns.push(couponCampaign.name);
    }

    if (onTopCampaign) {
      if (onTopCampaign.type === 'CATEGORY_PERCENTAGE') {
        currentPrice = applyCategoryPercentageOnTop(currentPrice, cart.items, onTopCampaign);
      } else if (onTopCampaign.type === 'POINTS_DISCOUNT') {
        currentPrice = applyPointsOnTop(currentPrice, onTopCampaign);
      }
      appliedCampaigns.push(onTopCampaign.name);
    }

    if (seasonalCampaign) {
      if (seasonalCampaign.type === 'EVERY_X_GET_Y') {
        currentPrice = applyEveryXGetYSeasonal(currentPrice, seasonalCampaign);
      }
      appliedCampaigns.push(seasonalCampaign.name);
    }

    return {
      initialPrice,
      finalPrice: Number(currentPrice.toFixed(2)), // ปัดเศษทศนิยม 2 ตำแหน่ง
      totalDiscount: Number((initialPrice - currentPrice).toFixed(2)),
      appliedCampaigns,
    };
  }

  private validateInputs(cart: ShoppingCart, campaigns: Campaign[]): void {
    if (!cart || !cart.items || cart.items.length === 0) {
      throw new Error('Shopping cart cannot be empty');
    }

    const categoriesSeen = new Set<CampaignCategory>();
    for (const campaign of campaigns) {
      if (categoriesSeen.has(campaign.category)) {
        throw new Error(`Cannot apply more than one campaign from the '${campaign.category}' category`);
      }
      categoriesSeen.add(campaign.category);
    }
  }
}