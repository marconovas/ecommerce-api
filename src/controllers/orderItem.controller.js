import OrderItemService from "../services/orderItem.service.js";

export async function getAllOrderItems(req, res) {
    try{
        const data = await OrderItemService.findAll();

        return res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        console.error(error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}

export async function getOrderItemById(req, res) {
    const id = Number(req.params.id);

    try{
        const data = await OrderItemService.findById(id);

        if(!data) {
            return res.status(404).json({
                success: false,
                message: "Order item not found."
            });
        }

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        console.error(error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}

export async function createOrderItem(req, res) {
    const orderItemData = req.body;

    try{
        const data = await OrderItemService.create(orderItemData);

        return res.status(201).json({
            success: true,
            data
        });
    } catch(error) {
        console.error(error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}

export async function updateOrderItem(req, res) {
    const orderItemId = Number(req.params.id);
    const orderItemData = req.body;

    try{
        const orderItem = await OrderItemService.findById(orderItemId);

        if(!orderItem) {
            return res.status(404).json({
                success: false,
                message: "Order item not found."
            });
        }

        const data = await OrderItemService.update(orderItemId, orderItemData);

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        console.error(error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}

export async function deleteOrderItem(req, res) {
    const orderItemId = Number(req.params.id);

    try{
        const orderItem = await OrderItemService.findById(orderItemId);

        if(!orderItem) {
            return res.status(404).json({
                success: false,
                message: "Order item not found."
            });
        }

        await OrderItemService.remove(orderItemId);

        return res.status(200).json({
            success: true,
            message: "Order item removed."
        });
    } catch(error) {
        console.error(error);
        
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        })
    }
}