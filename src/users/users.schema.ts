import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
export enum UserRole {
  ADMIN = 'ADMIN',
  TICKETING = 'TICKETING',
  GATE = 'GATE',
  MANAGEMENT = 'MANAGEMENT',
}

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ type: String, enum: UserRole, required: true })
  role!: UserRole;

  @Prop({ type: [String], default: [] })
  permissions!: string[];

  @Prop({
    type: {
      passwordHash: { type: String, required: true },
      mfaEnabled: { type: Boolean, default: false },
    },
    _id: false,
  })
  auth!: {
    passwordHash: string;
    mfaEnabled: boolean;
  };

  @Prop({ default: true })
  isActive!: boolean;

  @Prop()
  lastLoginAt?: Date;
}
export const UserSchema = SchemaFactory.createForClass(User);
