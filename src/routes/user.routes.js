import { Router } from "express";
import * as UserController from "../controllers/user.controller.js";
import { createUserValidation, updateUserValidation, userIdValidation } from "../validators/user.validator.js";
import { validate } from "../middlewares/validation.middleware.js";
import { verifyToken } from "../middlewares/auth.middleware.js"; 
import { requireRole } from "../middlewares/role.middleware.js";
const router = Router();

router.get("/", 
    verifyToken,
    requireRole(["ADMIN"]),
    UserController.getAllUsers
);
router.get("/:id", 
    userIdValidation,
    validate,
    verifyToken,
    requireRole(["ADMIN"]),
    UserController.getUserById
);

router.put("/:id", 
    updateUserValidation,
    validate,
    verifyToken,
    requireRole(["ADMIN"]),
    UserController.updateUser
);

router.delete("/:id", 
    userIdValidation,
    validate,
    verifyToken,
    requireRole(["ADMIN"]),
    UserController.deleteUser
);

export default router;