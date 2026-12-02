package com.demo.ecommerce_web_service_api.models;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.mongodb.core.mapping.Field;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {

    @Field("product_id")
    private String productId;

    @Field("product_name")
    private String productName;
    private String image;
    private int quantity;
    private double price;
    private int discount;
    private double subTotal;
}