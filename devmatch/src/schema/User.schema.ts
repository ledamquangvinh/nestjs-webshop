import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export enum Role {
  OWNER = "OWNER",
  CUSTOMER = "CUSTOMER"
}

@Schema({ timestamps: true })
export class User {

  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true, enum: Role, default: Role.OWNER })
  role: Role;

  createdAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);