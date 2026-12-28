import { body, param } from "express-validator";

export const orderIdValidation = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("Order id must be a positive integer.")
];

export const createOrderValidation = [
    body("items")
        .isArray({ min: 1 })
        .withMessage("Order must contain at least one item.")
        .bail()

        .custom(items => {
            return items.every(item => 
                typeof(item) === "object" && 
                !Array.isArray(item)    &&
                item !== null
            )
        }).withMessage("Each item must be a valid object.")
        .bail()
    
        .custom(items => {
            return items.every(item => {
                const keys = Object.keys(item);

                return  keys.includes("productId") && 
                        keys.includes("quantity") && 
                        keys.length === 2;
            })
        }).withMessage("Too many or invalid properties.")
        .bail()

        .custom(items => {
            const ids = items.map(item => item.productId);
            const uniqueIds = new Set(ids);
    
            return items.length === uniqueIds.size;
    
        }).withMessage("Duplicate products are not allowed."),

    body("items.*.productId")
    .isInt({ min: 1 })
    .withMessage("Product ID must be a positive integer.")
    .bail(),
    
    body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1.")
    .bail(),
    


]

export const updateOrderValidation = [
    ...orderIdValidation,

    body().custom(data => 
        Object.keys(data).every(key => key === "status") && Object.keys(data).length > 0
    ),

    body("status")
        .exists({ checkNull: true })
        .bail()
        .isIn(["PENDING", "PAID", "CANCELLED"])
        .withMessage("Invalid order status.")
];