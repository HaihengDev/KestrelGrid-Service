import { Module } from '@nestjs/common';
import { ProductModule } from './modules/product/product.module.js';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module.js';
import { CategoryModule } from './modules/category/category.module.js';
import { BrandModule } from './modules/brand/brand.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true}),
    DatabaseModule,
    ProductModule,
    CategoryModule,
    BrandModule
  ],
})
export class AppModule {}
