import { body, param } from "express-validator";

export const orderItemIdValidation = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("Order item id must be a positive integer.")
];

export const createOrderItemValidation = [
    body("orderId")
        .isInt({ gt: 0 })
        .withMessage("Order id is invalid."),
    
    body("productId")
        .isInt({ gt: 0 })
        .withMessage("Product id is invalid."),
    
    body("quantity")
        .isInt({ gt: 0 })
        .withMessage("Quantity must be greater than 0."),
    
    body("unitPrice")
        .isFloat({ gt: 0 })
        .withMessage("Unit price must be greater than 0.")
        .toFloat(),    
];

export const updateOrderItemValidation = [
    ...orderItemIdValidation,

    body("orderId")
        .optional()
        .isInt({ gt: 0 })
        .withMessage("Order id is invalid."),
    
    body("productId")
        .optional()
        .isInt({ gt: 0 })
        .withMessage("Product id is invalid."),
    
    body("quantity")
        .optional()
        .isInt({ gt: 0 })
        .withMessage("Quantity must be greater than 0."),
    
    body("unitPrice")
        .optional()
        .isFloat({ gt: 0 })
        .withMessage("Unit price must be greater than 0.")
        .toFloat()
]