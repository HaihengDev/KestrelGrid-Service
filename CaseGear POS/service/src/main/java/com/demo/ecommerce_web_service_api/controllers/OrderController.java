package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.models.Order;
import com.demo.ecommerce_web_service_api.services.OrderService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/orders/")
public class OrderController extends BaseController<Order> {
    public OrderController(
        OrderService orderService
    ) {
        super(orderService);
    }
}
