import { Test, TestingModule } from '@nestjs/testing';
import { LoyaltyDiscountRulesService } from './loyalty-discount-rules.service';

describe('LoyaltyDiscountRulesService', () => {
  let service: LoyaltyDiscountRulesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoyaltyDiscountRulesService],
    }).compile();

    service = module.get<LoyaltyDiscountRulesService>(LoyaltyDiscountRulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
