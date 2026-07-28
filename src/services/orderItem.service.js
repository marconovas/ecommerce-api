 import  prisma  from "../prisma/client.js";

class OrderItemService {
    static async findAll() {
        return prisma.orderItem.findMany({
            include: {
                order: true,
                product: true
            }
        });
    }

    static async findById(id) {
        return prisma.orderItem.findUnique({
            where: { id },
            include: {
                order: true,
                product: true
            }
        })
    }

    static async create(data) {
        return prisma.orderItem.create({
            data,
            include: {
                order: true,
                product: true
            }
        });
    }

    static async update(id, data) {
        return prisma.orderItem.update({
            where: { id },
            data,
            include: {
                order: true,
                product: true
            }
        })
    }

    static async remove(id) {
        return prisma.orderItem.delete({
            where: { id }
        });
    }
}


export default OrderItemService;
