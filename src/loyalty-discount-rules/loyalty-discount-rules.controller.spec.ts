import { Test, TestingModule } from '@nestjs/testing';
import { LoyaltyDiscountRulesController } from './loyalty-discount-rules.controller';

describe('LoyaltyDiscountRulesController', () => {
  let controller: LoyaltyDiscountRulesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LoyaltyDiscountRulesController],
    }).compile();

    controller = module.get<LoyaltyDiscountRulesController>(LoyaltyDiscountRulesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
