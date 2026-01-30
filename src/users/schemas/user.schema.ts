import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Exclude, Transform } from 'class-transformer';

export type UserDocument = User & Document;

@Schema({
  timestamps: true, // Automatically adds createdAt and updatedAt
  toJSON: {
    virtuals: true,
    transform: function (doc, ret) {
      // @ts-ignore
      ret.id = ret._id.toString();
      // @ts-ignore
      delete ret._id;
      // @ts-ignore
      delete ret.__v;
      // @ts-ignore
      delete ret.password; // Excludes the password from JSON responses
      // @ts-ignore
      delete ret.refreshToken; // Excludes the refresh password from JSON responses
      return ret;
    },
  },
})
export class User {
  @Transform(({ value }) => value.toString())
  _id: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  @Exclude()
  password: string;

  @Prop()
  firstName?: string;

  @Prop()
  lastName?: string;

  @Prop({ type: [String], default: ['user'] })
  roles: string[];

  @Prop()
  @Exclude()
  refreshToken?: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Index
UserSchema.index({ email: 1 });
