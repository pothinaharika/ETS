import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AuditLogDocument = AuditLog & Document;

@Schema({ timestamps: true })
export class AuditLog {
  @Prop({ type: Types.ObjectId, ref: 'User' })
  actorId!: Types.ObjectId;

  @Prop() action!: string;
  @Prop() entityType!: string;
  @Prop() entityId!: Types.ObjectId;
  @Prop({ type: Object }) metadata?: object;
}
export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);
