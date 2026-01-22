import { Module } from '@nestjs/common';
import { LoyaltyTransactionsService } from './loyalty-transactions.service';
import { LoyaltyTransactionsController } from './loyalty-transactions.controller';

@Module({
  providers: [LoyaltyTransactionsService],
  controllers: [LoyaltyTransactionsController]
})
export class LoyaltyTransactionsModule {}
