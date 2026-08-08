import express from "express";
import cors from "cors";

import productRouter from "./routes/product.routes.js";
import categoriesRouter from "./routes/category.routes.js";
import userRouter from "./routes/user.routes.js";
import authRouter from "./routes/auth.routes.js";
import orderRouter from "./routes/order.routes.js";
import orderItemRouter from "./routes/orderItem.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productRouter);
app.use("/categories", categoriesRouter);
app.use("/users", userRouter);
app.use("/auth", authRouter);
app.use("/orders", orderRouter);
app.use("/order-items", orderItemRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Listening to port ${PORT}...`);
});