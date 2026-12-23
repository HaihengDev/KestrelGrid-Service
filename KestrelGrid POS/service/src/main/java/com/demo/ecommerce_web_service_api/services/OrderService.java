package com.demo.ecommerce_web_service_api.services;

import com.demo.ecommerce_web_service_api.models.Order;
import com.demo.ecommerce_web_service_api.models.OrderItem;
import com.demo.ecommerce_web_service_api.repositories.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService extends BaseService<Order> {
    private final OrderItemService orderItemService;

    public OrderService(
      OrderRepository repository,
      OrderItemService orderItemService
    ) {
        super(repository);
        this.orderItemService = orderItemService;
    }

    @Override
    public Order update(String id, Order newData) {
        Order order = getById(id);

        order.setId(order.getOrderId());
        order.setItems(order.getItems());
        order.setPaymentMethods(order.getPaymentMethods());
        order.setTotal(order.getTotal());

        return repository.save(order);
    }

    public List<OrderItem> getAllItems(String orderId) {
        Order order = getById(orderId);

        return order.getItems();
    }

    public OrderItem getItemById(String orderId, String itemId) {
        Order order = getById(orderId);

        if(order == null) {
            throw new RuntimeException("Order not found.");
        }

        return orderItemService.getById(order.getItems(), itemId);
    }

    public Order addItem(String orderId, OrderItem item) {
        Order order = getById(orderId);
        List<OrderItem> orderItemList = order.getItems();

        orderItemService.create(item, orderItemList);

        order.setItems(orderItemList);

        return order;
    }
    public Order updateItem(String orderId, String itemId, OrderItem newOrderItem) {
        Order order = getById(orderId);
        List<OrderItem> orderItemList = order.getItems();

        orderItemService.update(itemId, orderItemList, newOrderItem);

        order.setItems(orderItemList);

        return order;
    }
    public Order removeItem(String orderId, String itemId) {
        Order order = getById(orderId);
        List<OrderItem> orderItemList = order.getItems();

        orderItemService.delete(itemId, orderItemList);

        order.setItems(orderItemList);

        return order;
    }
}