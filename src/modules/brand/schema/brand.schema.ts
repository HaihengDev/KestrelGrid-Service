import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BrandDocument = HydratedDocument<Brand>;

@Schema({ timestamps: true, collection: 'brands' })
export class Brand {
  @Prop({ required: true, unique: true })
  brandId: string;

  @Prop({ required: true })
  brandName: string;

  @Prop({required: true})
  brandImage: string;

  @Prop({ required: true })
  categories: string[];
}

export const BrandSchema = SchemaFactory.createForClass(Brand);