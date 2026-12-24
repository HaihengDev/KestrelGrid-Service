import { Controller, Get } from '@nestjs/common';
import { CategoryService } from './category.service.js';

@Controller('/api/v1/categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  getAll() {
    return this.categoryService.findAll();
  }
}
