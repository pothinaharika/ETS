import { Test, TestingModule } from '@nestjs/testing';
import { TicketTransactionController } from './ticket-transaction.controller';

describe('TicketTransactionController', () => {
  let controller: TicketTransactionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TicketTransactionController],
    }).compile();

    controller = module.get<TicketTransactionController>(TicketTransactionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
