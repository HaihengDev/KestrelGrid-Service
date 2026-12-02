package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.models.Product;
import com.demo.ecommerce_web_service_api.services.ProductService;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController extends BaseController<Product> {
  public ProductController(ProductService service) {
    super(service);
  }
}
