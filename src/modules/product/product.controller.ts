import { Controller, Get, Query } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { GetProductsQueryDto } from './dto/get-products-query.dto.js';
import { Product } from './schemas/product.schema.js';

@Controller('/api/v1/products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async getAll(@Query() query: GetProductsQueryDto): Promise<Product[]> {
    const categoryId = query.category;
    const brandId = query.brand;

    if (categoryId && brandId) {
      return this.productService.findProductsByCategoryAndBrand
        ? this.productService.findProductsByCategoryAndBrand(
            categoryId,
            brandId,
          )
        : this.productService.findProductsByCategory(categoryId);
    }

    if (categoryId) {
      return this.productService.findProductsByCategory(categoryId);
    }

    if (brandId) {
      return this.productService.findProductsByBrand(brandId);
    }

    return this.productService.findAll();
  }
}
