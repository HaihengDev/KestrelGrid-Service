package com.demo.ecommerce_web_service_api.utils;

public class UpdateUtils {
    public static String getValue(String newValue, String oldValue) {
        return newValue != null && !newValue.isBlank()
            ? newValue : oldValue;
    }

    public static double getValue(double newValue, double oldValue) {
        return newValue != 0 ? newValue : oldValue;
    }

    public static int getValue(int newValue, int oldValue) {
        return newValue != 0 ? newValue : oldValue;
    }
}
