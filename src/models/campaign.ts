export type CampaignCategory = 'Coupon' | 'On Top' | 'Seasonal';

export type DiscountType = 
  | 'FIXED_AMOUNT'           
  | 'PERCENTAGE_DISCOUNT'    
  | 'CATEGORY_PERCENTAGE'    
  | 'POINTS_DISCOUNT'        
  | 'EVERY_X_GET_Y';         

export interface BaseCampaign {
  id: string;
  name: string;
  category: CampaignCategory;
  type: DiscountType;
}

export interface FixedAmountCoupon extends BaseCampaign {
  category: 'Coupon';
  type: 'FIXED_AMOUNT';
  amount: number;
}

export interface PercentageCoupon extends BaseCampaign {
  category: 'Coupon';
  type: 'PERCENTAGE_DISCOUNT';
  percentage: number;
}

export interface CategoryPercentageOnTop extends BaseCampaign {
  category: 'On Top';
  type: 'CATEGORY_PERCENTAGE';
  targetCategory: 'Clothing' | 'Accessories' | 'Electronics';
  percentage: number;
}

export interface PointsOnTop extends BaseCampaign {
  category: 'On Top';
  type: 'POINTS_DISCOUNT';
  customerPoints: number;
}

export interface EveryXGetYSeasonal extends BaseCampaign {
  category: 'Seasonal';
  type: 'EVERY_X_GET_Y';
  everyX: number;
  discountY: number;
}

export type Campaign = 
  | FixedAmountCoupon 
  | PercentageCoupon 
  | CategoryPercentageOnTop 
  | PointsOnTop 
  | EveryXGetYSeasonal;