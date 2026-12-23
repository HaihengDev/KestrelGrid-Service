package com.demo.ecommerce_web_service_api.repositories;

import com.demo.ecommerce_web_service_api.models.Product;
import java.util.Optional;

public interface ProductRepository extends BaseRepository<Product> {
    Optional<Product> findByProductId(String productId);
}
