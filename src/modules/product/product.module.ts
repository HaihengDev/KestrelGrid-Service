import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './schemas/product.schema.js';
import { ProductService } from './product.service.js';
import { ProductsController } from './product.controller.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Product.name, schema: ProductSchema },
    ])
  ],
  controllers: [ProductsController],
  providers: [ProductService],
})
export class ProductModule {}
