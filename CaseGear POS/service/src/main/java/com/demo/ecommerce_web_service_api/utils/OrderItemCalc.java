package com.demo.ecommerce_web_service_api.utils;

public class OrderItemCalc {
    public static double getSubTotal(int quantity, double price, int discount) {
        return (quantity * price) * ((double) discount / 100);
    }
}
