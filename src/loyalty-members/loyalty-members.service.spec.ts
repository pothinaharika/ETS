import { Test, TestingModule } from '@nestjs/testing';
import { LoyaltyMembersService } from './loyalty-members.service';

describe('LoyaltyMembersService', () => {
  let service: LoyaltyMembersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoyaltyMembersService],
    }).compile();

    service = module.get<LoyaltyMembersService>(LoyaltyMembersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
