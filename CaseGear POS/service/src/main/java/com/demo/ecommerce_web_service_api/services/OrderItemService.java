package com.demo.ecommerce_web_service_api.services;

import com.demo.ecommerce_web_service_api.models.OrderItem;
import com.demo.ecommerce_web_service_api.utils.OrderItemCalc;
import com.demo.ecommerce_web_service_api.utils.UpdateUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class OrderItemService {
    public OrderItem getById(List<OrderItem> orderItems, String id) {
        for (OrderItem orderItem : orderItems) {
           if(!Objects.equals(orderItem.getProductId(), id)) {
               throw new RuntimeException("Item is not found");
           }

            return orderItem;
        }

        throw new RuntimeException("Item is not found");
    }

    public void create(OrderItem orderItem, List<OrderItem> orderItems) {
        double total = OrderItemCalc.getSubTotal(
            orderItem.getQuantity(),
            orderItem.getPrice(),
            orderItem.getDiscount()
        );
        orderItem.setSubTotal(total);

        orderItems.add(orderItem);
    }

    public void update(String id, List<OrderItem> orderItems, OrderItem newOrderItem) {
        for(OrderItem orderItem : orderItems) {
            if(Objects.equals(orderItem.getProductId(), id)) {

                orderItem.setProductId(
                    UpdateUtils.getValue(
                        newOrderItem.getProductId(),
                        orderItem.getProductId()
                    )
                );
                orderItem.setProductName(
                    UpdateUtils.getValue(
                        newOrderItem.getProductName(),
                        orderItem.getProductName()
                    )
                );
                orderItem.setImage(
                    UpdateUtils.getValue(
                        newOrderItem.getImage(),
                        orderItem.getImage()
                    )
                );
                orderItem.setQuantity(
                    UpdateUtils.getValue(
                        newOrderItem.getQuantity(),
                        orderItem.getQuantity()
                    )
                );
                orderItem.setDiscount(
                    UpdateUtils.getValue(
                        newOrderItem.getDiscount(),
                        orderItem.getDiscount()
                    )
                );
                orderItem.setPrice(
                    UpdateUtils.getValue(
                        newOrderItem.getPrice(),
                        orderItem.getPrice()
                    )
                );
                orderItem.setSubTotal(
                    OrderItemCalc
                        .getSubTotal(
                            UpdateUtils.getValue(
                                newOrderItem.getQuantity(),
                                orderItem.getQuantity()
                            ),
                            UpdateUtils.getValue(
                                newOrderItem.getPrice(),
                                orderItem.getPrice()
                            ),
                            UpdateUtils.getValue(
                                newOrderItem.getDiscount(),
                                orderItem.getDiscount()
                            )
                        )
                );
                break;
            }
        }
    }

    public void delete(String id, List<OrderItem> orderItems) {
        for(OrderItem orderItem : orderItems) {
            if(Objects.equals(orderItem.getProductId(), id)) {
                orderItems.remove(orderItem);
                break;
            }
        }
    }
}