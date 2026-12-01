import * as fs from 'fs';
import * as path from 'path';
import { DiscountService } from './discount-service';
import { ShoppingCart } from './models/cart';
import { Campaign } from './models/campaign';

interface InputData {
  cart: ShoppingCart;
  campaigns: Campaign[];
}

function runDiscountModule() {
  try {
    const filePath = path.join(__dirname, '../sample-input.json');
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const data: InputData = JSON.parse(fileContent);

    const discountService = new DiscountService();
    const result = discountService.calculateFinalPrice(data.cart, data.campaigns);

    console.log('====================================');
    console.log('       PLAYTORIUM DISCOUNT RESULT   ');
    console.log('====================================');
    console.log(`Initial Price:    ${result.initialPrice.toLocaleString()} THB`);
    console.log(`Applied Campaigns: ${result.appliedCampaigns.join(', ')}`);
    console.log(`Total Discount:   ${result.totalDiscount.toLocaleString()} THB`);
    console.log('------------------------------------');
    console.log(`FINAL PRICE:      ${result.finalPrice.toLocaleString()} THB`);
    console.log('====================================');
  } catch (error: any) {
    console.error('Error running discount module:', error.message);
  }
}

runDiscountModule();