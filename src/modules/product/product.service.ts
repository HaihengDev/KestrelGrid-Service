import { Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Model, Connection } from 'mongoose';
import { Product } from './schemas/product.schema.js';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
  ) {}

  async findAll(): Promise<Product[]> {
    return await this.productModel.find().lean().exec();
  }

  async findProductsByCategory(categoryId: string): Promise<Product[]> {
    return await this.productModel.find({ category: categoryId }).lean().exec();
  }

  async findProductsByBrand(brandId: string): Promise<Product[]> {
    return await this.productModel.find({ brand: brandId }).lean().exec();
  }

  async findProductsByCategoryAndBrand(
    categoryId: string,
    brandId: string,
  ): Promise<Product[]> {
    return this.productModel
      .find({ category: categoryId, brand: brandId })
      .lean()
      .exec();
  }
}
