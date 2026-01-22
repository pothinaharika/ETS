import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LoyaltyTransactionDocument = LoyaltyTransaction & Document;

@Schema({ timestamps: true })
export class LoyaltyTransaction {
  @Prop({ type: Types.ObjectId, ref: 'LoyaltyMember' })
  loyaltyMemberId!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Ticket' }) ticketId!: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Order' }) orderId!: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Event' }) eventId!: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Zone' }) zoneId!: Types.ObjectId;

  @Prop() discountApplied!: number;
  @Prop() pointsEarned!: number;
}
export const LoyaltyTransactionSchema =
  SchemaFactory.createForClass(LoyaltyTransaction);
