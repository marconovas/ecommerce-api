import prisma from "../prisma/client.js";

class OrderService {
    static async createOrder(userId, items) {
        
        return await prisma.$transaction(async (tx) => {

            let total = 0;
            const productsToOrder = [];

            for (const item of items) {
                const product = await tx.product.findUnique({
                    where: {
                        id: item.productId
                    }
                });

                if(!product){
                    throw new Error(`Product ${item.productId} not found.`);
                }

                if(product.stock < item.quantity) {
                    throw new Error("Not enough stock.");
                }

                //total
                total += Number(product.price) * item.quantity;

                productsToOrder.push({
                    productId: product.id,
                    quantity: item.quantity,
                    unitPrice: product.price,
                    currentStock: product.stock
                });
            }
            
            //create order
            const order = await tx.order.create({
                data: {
                    userId,
                    total,
                    status: "PENDING"
                }
            })
            
            //orderItem creation and stock updt
            for(const item of productsToOrder) {

                await tx.orderItem.create({
                    data: {
                        orderId: order.id,
                        productId: item.productId,
                        quantity: item.quantity,
                        unitPrice: item.unitPrice
                    }
                });

                await tx.product.update({
                    where: {
                        id: item.productId
                    },
                    data: {
                        stock: item.currentStock - item.quantity
                    }
                });
            }

            //INFO SENT TO FRONT
            const createdOrder = await tx.order.findUnique({
                where: {
                    id: order.id
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            name: true,
                            role: true
                        }
                    },
                    orderItems: {
                        include: {
                            product: true
                        }
                    }
                }
            });

            return createdOrder;
        })

    }

    static async findAll(user) {
        return await prisma.order.findMany({
            where: user.role === "ADMIN" ? {} : { userId: user.id},
            include: {
                user: true,
                orderItems: {
                    include: {
                        product: true
                    }
                }
            }
        });
    }

    static async findById(id) {
        return await prisma.order.findUnique({
            where: { id },
            include: {
                user: true,
                orderItems: {
                    include: {
                        product: true
                    }
                }
            }
        });
    }

    static async update(id, data) {
        return prisma.$transaction(async (tx) => {
            const order = await tx.order.findUnique({
                where: { id },
                include: {
                    orderItems: true
                }
            });

            if(!order) {
                throw new Error("Order not found.");
            }

            if(
                order.status === "PAID" && data.status === "CANCELLED" || 
                order.status === "CANCELLED" && data.status !== "CANCELLED"                
            ) {
                throw new Error(`Status change forbidden.`);
            }

            if(order.status === "PENDING" && data.status === "CANCELLED") {
                const result = await tx.order.updateMany({
                    where: {
                        id,
                        status: "PENDING"
                    },
                    data: {
                        status: "CANCELLED"
                    }
                })

                if(result.count !== 1) {
                    throw new Error("Order status changed concurrently.");
                }

                for(const item of order.orderItems) {
                    await tx.product.update({
                        where: {
                            id: item.productId
                        },
                        data: {
                            stock: {
                                increment: item.quantity
                            }
                        }
                    })
                }
            } else {
                await tx.order.update({
                    where: { id },
                    data
                })
            }

            return tx.order.findUnique({
                where: { id },
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            name: true,
                            role: true
                        }
                    },
                    orderItems: true
                }
            })
        })    
    }

    static async remove(id) {
        return await prisma.order.delete({
            where: { id }
        });
    }
}

export default OrderService;