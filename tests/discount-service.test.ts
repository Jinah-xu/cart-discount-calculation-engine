import { describe, test, expect, beforeEach } from '@jest/globals';
import { DiscountService } from '../src/discount-service';
import { ShoppingCart } from '../src/models/cart';
import { Campaign } from '../src/models/campaign';


describe('DiscountService - Playtorium Examples & Edge Cases', () => {
  let discountService: DiscountService;

  beforeEach(() => {
    discountService = new DiscountService();
  });

  describe('Playtorium Standard Examples', () => {
    test('1. Coupon - Fixed Amount: 50 THB discount on 600 THB cart', () => {
      const cart: ShoppingCart = {
        items: [
          { id: '1', name: 'T-Shirt', price: 350, category: 'Clothing', quantity: 1 },
          { id: '2', name: 'Hat', price: 250, category: 'Accessories', quantity: 1 },
        ],
      };
      const campaigns: Campaign[] = [
        { id: 'c1', name: 'Fixed 50 THB', category: 'Coupon', type: 'FIXED_AMOUNT', amount: 50 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.initialPrice).toBe(600);
      expect(result.finalPrice).toBe(550);
    });

    test('2. Coupon - Percentage: 10% discount on 600 THB cart', () => {
      const cart: ShoppingCart = {
        items: [
          { id: '1', name: 'T-Shirt', price: 350, category: 'Clothing', quantity: 1 },
          { id: '2', name: 'Hat', price: 250, category: 'Accessories', quantity: 1 },
        ],
      };
      const campaigns: Campaign[] = [
        { id: 'c2', name: '10% Off', category: 'Coupon', type: 'PERCENTAGE_DISCOUNT', percentage: 10 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.initialPrice).toBe(600);
      expect(result.finalPrice).toBe(540);
    });

    test('3. On Top - Category Discount: 15% Off on Clothing (Total 2,540 -> Final 2,382.5 THB)', () => {
      const cart: ShoppingCart = {
        items: [
          { id: '1', name: 'T-Shirt', price: 350, category: 'Clothing', quantity: 1 },
          { id: '2', name: 'Hoodie', price: 700, category: 'Clothing', quantity: 1 },
          { id: '3', name: 'Watch', price: 850, category: 'Accessories', quantity: 1 },
          { id: '4', name: 'Bag', price: 640, category: 'Accessories', quantity: 1 },
        ],
      };
      const campaigns: Campaign[] = [
        {
          id: 'o1',
          name: '15% Off Clothing',
          category: 'On Top',
          type: 'CATEGORY_PERCENTAGE',
          targetCategory: 'Clothing',
          percentage: 15,
        },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.initialPrice).toBe(2540);
      expect(result.finalPrice).toBe(2382.5);
    });

    test('4. On Top - Points Discount: 68 Points on 830 THB cart (Final 762 THB)', () => {
      const cart: ShoppingCart = {
        items: [
          { id: '1', name: 'T-Shirt', price: 350, category: 'Clothing', quantity: 1 },
          { id: '2', name: 'Hat', price: 250, category: 'Accessories', quantity: 1 },
          { id: '3', name: 'Belt', price: 230, category: 'Accessories', quantity: 1 },
        ],
      };
      const campaigns: Campaign[] = [
        { id: 'o2', name: 'Points Discount', category: 'On Top', type: 'POINTS_DISCOUNT', customerPoints: 68 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.initialPrice).toBe(830);
      expect(result.finalPrice).toBe(762);
    });

    test('5. Seasonal - Every X get Y: 40 THB at every 300 THB on 830 THB cart (Final 750 THB)', () => {
      const cart: ShoppingCart = {
        items: [
          { id: '1', name: 'T-Shirt', price: 350, category: 'Clothing', quantity: 1 },
          { id: '2', name: 'Hat', price: 250, category: 'Accessories', quantity: 1 },
          { id: '3', name: 'Belt', price: 230, category: 'Accessories', quantity: 1 },
        ],
      };
      // Total = 830 THB. Math.floor(830 / 300) = 2. Discount = 2 * 40 = 80 THB -> Final 750 THB
      const campaigns: Campaign[] = [
        { id: 's1', name: 'Every 300 get 40', category: 'Seasonal', type: 'EVERY_X_GET_Y', everyX: 300, discountY: 40 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.initialPrice).toBe(830);
      expect(result.finalPrice).toBe(750);
    });
  });

  describe('Multiple Campaigns Combination (Coupon -> On Top -> Seasonal)', () => {
    test('Applies Coupon, On Top, and Seasonal in strict order', () => {
      const cart: ShoppingCart = {
        items: [
          { id: '1', name: 'T-Shirt', price: 1000, category: 'Clothing', quantity: 1 },
        ],
      };

      const campaigns: Campaign[] = [
        { id: 's1', name: 'Seasonal', category: 'Seasonal', type: 'EVERY_X_GET_Y', everyX: 300, discountY: 40 },
        { id: 'o1', name: 'On Top', category: 'On Top', type: 'CATEGORY_PERCENTAGE', targetCategory: 'Clothing', percentage: 10 },
        { id: 'c1', name: 'Coupon', category: 'Coupon', type: 'FIXED_AMOUNT', amount: 100 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.finalPrice).toBe(720);
      expect(result.appliedCampaigns).toEqual(['Coupon', 'On Top', 'Seasonal']);
    });
  });

  describe('Edge Cases & Validation Rules', () => {
    test('Throws error when selecting multiple campaigns from the same category', () => {
      const cart: ShoppingCart = {
        items: [{ id: '1', name: 'Item', price: 100, category: 'Electronics', quantity: 1 }],
      };
      const campaigns: Campaign[] = [
        { id: 'c1', name: 'Coupon 1', category: 'Coupon', type: 'FIXED_AMOUNT', amount: 10 },
        { id: 'c2', name: 'Coupon 2', category: 'Coupon', type: 'PERCENTAGE_DISCOUNT', percentage: 5 },
      ];

      expect(() => discountService.calculateFinalPrice(cart, campaigns)).toThrow(
        "Cannot apply more than one campaign from the 'Coupon' category"
      );
    });

    test('Enforces 20% cap on Points Discount', () => {
      const cart: ShoppingCart = {
        items: [{ id: '1', name: 'Laptop', price: 1000, category: 'Electronics', quantity: 1 }],
      };
      const campaigns: Campaign[] = [
        { id: 'o1', name: 'Points', category: 'On Top', type: 'POINTS_DISCOUNT', customerPoints: 500 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.finalPrice).toBe(800); // 1000 - 200 = 800 THB
    });

    test('Prevents final price from going below zero', () => {
      const cart: ShoppingCart = {
        items: [{ id: '1', name: 'Pen', price: 50, category: 'Accessories', quantity: 1 }],
      };
      const campaigns: Campaign[] = [
        { id: 'c1', name: 'Huge Coupon', category: 'Coupon', type: 'FIXED_AMOUNT', amount: 500 },
      ];

      const result = discountService.calculateFinalPrice(cart, campaigns);
      expect(result.finalPrice).toBe(0);
    });

    test('Throws error for empty shopping cart', () => {
      const cart: ShoppingCart = { items: [] };
      expect(() => discountService.calculateFinalPrice(cart, [])).toThrow('Shopping cart cannot be empty');
    });
  });
});