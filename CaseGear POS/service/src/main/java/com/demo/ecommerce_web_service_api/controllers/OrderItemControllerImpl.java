package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.models.Order;
import com.demo.ecommerce_web_service_api.models.OrderItem;
import com.demo.ecommerce_web_service_api.services.OrderService;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/orders/{orderId}/items")
public class OrderItemControllerImpl implements OrderItemController {
    private final OrderService service;

    public OrderItemControllerImpl(OrderService service) {
        this.service = service;
    }

    @PostMapping
    public Order addItem(
        @PathVariable String orderId,
        @RequestBody OrderItem orderItem
    ) {
        return service.addItem(orderId, orderItem);
    }

    @PutMapping("/{itemId}")
    public Order updateItem(
        @PathVariable String orderId,
        @PathVariable String itemId,
        @RequestBody OrderItem orderItem
    ) {
        return service.updateItem(orderId, itemId, orderItem);
    }

    @DeleteMapping("/{itemId}")
    public Order removeItem(
        @PathVariable String orderId,
        @PathVariable String itemId
    ) {
        return service.removeItem(orderId, itemId);
    }
}
