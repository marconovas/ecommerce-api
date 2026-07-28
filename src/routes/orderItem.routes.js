import { Router } from "express";
import * as OrderItemController from "../controllers/orderItem.controller.js";
import { orderItemIdValidation, createOrderItemValidation, updateOrderItemValidation } from "../validators/orderItem.validator.js";
import { validate } from "../middlewares/validation.middleware.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
const router = Router();

router.get(
    "/", 
    verifyToken,
    OrderItemController.getAllOrderItems
);

router.get(
    "/:id", 
    verifyToken,
    orderItemIdValidation,
    validate,
    OrderItemController.getOrderItemById
);

router.post(
    "/", 
    verifyToken,
    createOrderItemValidation,
    validate,
    OrderItemController.createOrderItem
);

router.put(
    "/:id", 
    verifyToken,
    updateOrderItemValidation,
    validate,
    OrderItemController.updateOrderItem
);

router.delete(
    "/:id", 
    verifyToken,
    orderItemIdValidation,
    validate,
    OrderItemController.deleteOrderItem
);

export default router;