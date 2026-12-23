package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.models.Category;
import com.demo.ecommerce_web_service_api.services.CategoryService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/categories")
public class CategoryController extends BaseController<Category> {
  public CategoryController(CategoryService service) {
    super(service);
  }
}
