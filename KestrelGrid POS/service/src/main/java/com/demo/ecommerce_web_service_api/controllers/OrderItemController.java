package com.demo.ecommerce_web_service_api.controllers;

import com.demo.ecommerce_web_service_api.models.Order;
import com.demo.ecommerce_web_service_api.models.OrderItem;

public interface OrderItemController {
    public Order addItem(String orderId, OrderItem orderItem);
    public Order updateItem(String orderId, String itemId, OrderItem newOrderItem);
    public Order removeItem(String orderId, String itemId);
}
