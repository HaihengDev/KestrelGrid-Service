import { Module } from '@nestjs/common';
import { BrandService } from './brand.service.js';
import { BrandController } from './brand.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Brand, BrandSchema } from './schema/brand.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Brand.name, schema: BrandSchema},
    ])
  ],
  controllers: [BrandController],
  providers: [BrandService],
})
export class BrandModule {}
