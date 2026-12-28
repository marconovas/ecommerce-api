import OrderService from "../services/order.service.js";

export async function getAllOrders(req, res, next) {
    try{
        const data = await OrderService.findAll(req.user);

        return res.status(200).json({
            success: true,
            data
        })
    } catch(error) {
        next(error);
    }
}

export async function getOrderById(req, res, next) {
    const id = Number(req.params.id);

    try{
        const data = await OrderService.findById(id);

        if(!data) {
            const error = new Error("Order not found.");
            error.status = 404;
            
            throw error;
        }
        
        if(req.user.role !== "ADMIN" && data.userId !== req.user.id) {
            const error = new Error("Order property mismatch.");
            error.status = 403;

            throw error;
        }

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        next(error);
    }
}

export async function createOrder(req, res, next) {
    const userId = req.user.id;
    const { items } = req.body;

    try{
        const data = await OrderService.createOrder(userId, items);

        return res.status(201).json({
            success: true,
            order: data
        });
    } catch(error) {
        next(error);
    }
}

export async function updateOrder(req, res, next) {
    const orderId = Number(req.params.id);

    try{
        const order = await OrderService.findById(orderId);

        if(!order) {
            const error = new Error("Order not found.");
            error.status = 404;

            throw error;
        }

        if(req.user.id !== order.userId && req.user.role !== "ADMIN"){
            const error = new Error("Order property mismatch.");
            error.status = 403;

            throw error;
        }

        const data = await OrderService.update(orderId, {
            status: req.body.status
        });

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        next(error);
    }
}

export async function deleteOrder(req, res, next) {
    const orderId = Number(req.params.id);

    try{
        const order = await OrderService.findById(orderId);

        if(!order) {
            const error = new Error("Order not found.");
            error.status = 404;

            throw error;
        }

        await OrderService.remove(orderId);

        return res.status(200).json({
            success: true,
            message: "Order removed."
        });
    } catch(error) {
        next(error);
    }
}
