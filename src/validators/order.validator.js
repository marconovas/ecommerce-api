import { body, param } from "express-validator";

export const orderIdValidation = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("Order id must be a positive integer.")
];

export const createOrderValidation = [
    body("items")
        .isArray({ min: 1 })
        .withMessage("Order must contain at least one item."),
    
    body("items.*.productId")
        .isInt({ min: 1 })
        .withMessage("Product ID must be a positive integer."),
    
    body("items.*.quantity")
        .isInt({ min: 1 })
        .withMessage("Quantity must be at least 1."),

    body("items").custom(items => {
        const ids = items.map(item => item.productId);
        const uniqueIds = new Set(ids);

        return items.length === uniqueIds.size;

    }).withMessage("Duplicate products are not allowed.")
]

export const updateOrderValidation = [
    ...orderIdValidation,

    body("status")
        .optional()
        .isIn(["PENDING", "PAID", "CANCELLED"])
        .withMessage("Invalid order status.")
];