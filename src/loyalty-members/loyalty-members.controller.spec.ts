import { Test, TestingModule } from '@nestjs/testing';
import { LoyaltyMembersController } from './loyalty-members.controller';

describe('LoyaltyMembersController', () => {
  let controller: LoyaltyMembersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LoyaltyMembersController],
    }).compile();

    controller = module.get<LoyaltyMembersController>(LoyaltyMembersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
