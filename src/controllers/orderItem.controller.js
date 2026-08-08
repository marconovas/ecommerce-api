import OrderItemService from "../services/orderItem.service.js";

export async function getAllOrderItems(req, res, next) {
    try{
        const data = await OrderItemService.findAll();

        return res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        next(error);
    }
}

export async function getOrderItemById(req, res, next) {
    const id = Number(req.params.id);

    try{
        const data = await OrderItemService.findById(id);

        if(!data) {
            const error = new Error("Order item not found.");
            error.status = 404;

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

export async function createOrderItem(req, res, next) {
    const orderItemData = req.body;

    try{
        const data = await OrderItemService.create(orderItemData);

        return res.status(201).json({
            success: true,
            data
        });
    } catch(error) {
        next(error);
    }
}

export async function updateOrderItem(req, res, next) {
    const orderItemId = Number(req.params.id);
    const orderItemData = req.body;

    try{
        const orderItem = await OrderItemService.findById(orderItemId);

        if(!orderItem) {
            const error = new Error("Order item not found.");
            error.status = 404;

            throw error;
        }

        const data = await OrderItemService.update(orderItemId, orderItemData);

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        next(error);
    }
}

export async function deleteOrderItem(req, res, next) {
    const orderItemId = Number(req.params.id);

    try{
        const orderItem = await OrderItemService.findById(orderItemId);

        if(!orderItem) {
            const error = new Error("Order item not found.");
            error.status = 404;

            throw error;
        }

        await OrderItemService.remove(orderItemId);

        return res.status(200).json({
            success: true,
            message: "Order item removed."
        });
    } catch(error) {
        next(error);
    }
}