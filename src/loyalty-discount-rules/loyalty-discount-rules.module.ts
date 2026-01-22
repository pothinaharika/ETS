import { Module } from '@nestjs/common';
import { LoyaltyDiscountRulesService } from './loyalty-discount-rules.service';
import { LoyaltyDiscountRulesController } from './loyalty-discount-rules.controller';

@Module({
  providers: [LoyaltyDiscountRulesService],
  controllers: [LoyaltyDiscountRulesController]
})
export class LoyaltyDiscountRulesModule {}
