import { Module } from '@nestjs/common';
import { TicketTransactionController } from './ticket-transaction.controller';
import { TicketTransactionService } from './ticket-transaction.service';

@Module({
  controllers: [TicketTransactionController],
  providers: [TicketTransactionService]
})
export class TicketTransactionModule {}
