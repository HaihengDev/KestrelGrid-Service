package com.demo.ecommerce_web_service_api.services;

import com.demo.ecommerce_web_service_api.models.Category;
import com.demo.ecommerce_web_service_api.repositories.CategoryRepository;
import org.springframework.stereotype.Service;

@Service
public class CategoryService extends BaseService<Category> {
  public CategoryService(CategoryRepository repository) {
    super(repository);
  }

  @Override
  public Category update(String id, Category newCategory) {
    Category category = getById(id);

    category.setCategoryId(newCategory.getCategoryId());
    category.setCategoryName(newCategory.getCategoryName());
    category.setCategoryImage(newCategory.getCategoryImage());

    return repository.save(category);
  }
}
