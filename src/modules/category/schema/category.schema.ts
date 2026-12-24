import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Optional} from '@nestjs/common';
import { HydratedDocument } from 'mongoose';

export type CategoryDocument = HydratedDocument<Category>;

@Schema({ timestamps: true, collection: 'categories'})
export class Category {
  @Prop({required: true, unique: true})
  categoryId: string;

  @Prop({required: true})
  categoryName: string;

  @Prop({required: true})
  categoryImage: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category);