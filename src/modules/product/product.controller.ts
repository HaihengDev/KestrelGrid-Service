import { Controller, Get } from '@nestjs/common';
import { ProductService } from './product.service.js';

@Controller('/api/v1/products')
export class ProductsController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  getAll() {
    return this.productService.findAll();
  }
}
