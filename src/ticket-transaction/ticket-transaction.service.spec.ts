import { Test, TestingModule } from '@nestjs/testing';
import { TicketTransactionService } from './ticket-transaction.service';

describe('TicketTransactionService', () => {
  let service: TicketTransactionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TicketTransactionService],
    }).compile();

    service = module.get<TicketTransactionService>(TicketTransactionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
