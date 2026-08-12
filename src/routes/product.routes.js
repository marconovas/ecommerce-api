import { Router } from "express";
import * as ProductController from "../controllers/product.controller.js";
import { createProductValidation, productIdValidation, updateProductValidation } from "../validators/product.validator.js";
import { validate } from "../middlewares/validation.middleware.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
const router = Router();

//  PUBLIC
router.get("/", ProductController.getAllProducts);
router.get(
    "/:id",
    productIdValidation,
    validate, 
    ProductController.getProductById
);

//  PRIVATE - ADMIN
router.post(
    "/",
    verifyToken,
    createProductValidation,
    validate,
    requireRole(["ADMIN"]),
    ProductController.createProduct
);

router.put(
    "/:id",
    verifyToken,
    updateProductValidation,
    validate,
    requireRole(["ADMIN"]),
    ProductController.updateProduct
);

router.delete(
    "/:id",
    verifyToken,
    productIdValidation,
    validate,    
    requireRole(["ADMIN"]),
    ProductController.deleteProduct
);

export default router;