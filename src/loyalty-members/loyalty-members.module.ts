import { Module } from '@nestjs/common';
import { LoyaltyMembersService } from './loyalty-members.service';
import { LoyaltyMembersController } from './loyalty-members.controller';

@Module({
  providers: [LoyaltyMembersService],
  controllers: [LoyaltyMembersController]
})
export class LoyaltyMembersModule {}
