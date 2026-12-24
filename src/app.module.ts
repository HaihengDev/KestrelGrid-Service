import { Module } from '@nestjs/common';
import { ProductModule } from './modules/product/product.module.js';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true}),
    DatabaseModule,
    ProductModule
  ],
})
export class AppModule {}
