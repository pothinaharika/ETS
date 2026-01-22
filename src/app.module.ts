import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { CustomersModule } from './customers/customers.module';
import { EventsModule } from './events/events.module';
import { ZonesModule } from './zones/zones.module';
import { SeatsModule } from './seats/seats.module';
import { OrdersModule } from './orders/orders.module';
import { TicketsModule } from './tickets/tickets.module';
import { ScansModule } from './scans/scans.module';
import { RefundsModule } from './refunds/refunds.module';
import { LoyaltyMembersModule } from './loyalty-members/loyalty-members.module';
import { LoyaltyDiscountRulesModule } from './loyalty-discount-rules/loyalty-discount-rules.module';
import { LoyaltyTransactionsModule } from './loyalty-transactions/loyalty-transactions.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { WalletsModule } from './wallets/wallets.module';
import { TicketTransactionModule } from './ticket-transaction/ticket-transaction.module';

@Module({
  imports: [UsersModule, CustomersModule, EventsModule, ZonesModule, SeatsModule, OrdersModule, TicketsModule, ScansModule, RefundsModule, LoyaltyMembersModule, LoyaltyDiscountRulesModule, LoyaltyTransactionsModule, AuditLogsModule, WalletsModule, TicketTransactionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
