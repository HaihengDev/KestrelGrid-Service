package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.models.Product;
import com.demo.ecommerce_web_service_api.services.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController extends BaseController<Product> {
  private final ProductService productService;

  public ProductController(ProductService service) {
    super(service);
    this.productService = service;
  }

  @GetMapping("/by-product-id/{productId}")
  public Product findProductById(@PathVariable String productId) {
    return productService.getProductById(productId);
  }
}
