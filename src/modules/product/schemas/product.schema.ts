import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {HydratedDocument} from 'mongoose';

export type ProductDocument = HydratedDocument<Product>

@Schema({timestamps: true, collection: 'products'})
export class Product {
  @Prop({required: true, unique: true})
  productId: string;

  @Prop({required: true})
  productName: string;

  @Prop({required: true})
  productImage: string;

  @Prop({default: 0})
  stock: number;

  @Prop({default: 0})
  discount: number;

  @Prop({required: true})
  basePrice: number;

  @Prop({required: true})
  category: string;

  @Prop({required: true})
  brand: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);