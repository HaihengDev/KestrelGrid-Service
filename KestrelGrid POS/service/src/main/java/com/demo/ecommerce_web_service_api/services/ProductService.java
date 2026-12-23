package com.demo.ecommerce_web_service_api.services;

import com.demo.ecommerce_web_service_api.models.Product;
import com.demo.ecommerce_web_service_api.exceptions.ResourceNotFoundException;
import com.demo.ecommerce_web_service_api.repositories.ProductRepository;
import org.springframework.stereotype.Service;

@Service
public class ProductService extends BaseService<Product>{
  private final ProductRepository productRepository;

  public ProductService(ProductRepository repository) {
    super(repository);
    this.productRepository = repository;
  }

  @Override
  public Product update(String id, Product newData) {
    Product product = getById(id);

    product.setProductId(newData.getProductId());
    product.setProductName(newData.getProductName());
    product.setImage(newData.getImage());
    product.setStock(newData.getStock());
    product.setDiscount(newData.getDiscount());
    product.setPrice(newData.getPrice());
    product.setCategory(newData.getCategory());

    return repository.save(product);
  }

  public Product getProductById(String id) {
    return productRepository.findByProductId(id)
      .orElseThrow(() -> new ResourceNotFoundException("Product not found with productId: " + id));
  }
}
