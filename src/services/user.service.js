import prisma from "../prisma/client.js";

class UserService {
    static async findAll() {
        return await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                role: true
            }
        });
    }

    static async findById(id) {
        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                name: true,
                role: true
            }
        });
    }

    static async findByEmail(email) {
        return await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                name: true,
                password: true,
                role: true
            }
        })
    }

    static async update(id, data) {
        return await prisma.user.update({
            where: { id },
            data,
            select: {
                id: true,
                email: true,
                name: true
            }
        });
    }

    static async remove(id) {
        try {
            return await prisma.user.delete({
                where: { id }
            });
        } catch (error) {
            if (
                error.message.includes("violates RESTRICT setting") ||
                error.message.includes("Order_userId_fkey")
            ) {
                const newError = new Error(
                    "Cannot delete user because they have associated orders."
                );

                newError.status = 409;

                throw newError;
            }

            throw error;
        }
    }
}

export default UserService;