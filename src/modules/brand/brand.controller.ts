import { Controller, Get } from '@nestjs/common';
import { BrandService } from './brand.service.js';

@Controller('/api/v1/brands')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Get()
  getAll() {
    return this.brandService.findAll();
  }
}
