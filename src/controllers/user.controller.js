import UserService from "../services/user.service.js";

export async function getAllUsers(req, res, next) {
    try{
        const data = await UserService.findAll();

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        next(error);
    }
}

export async function getUserById(req, res, next) {
    const id = Number(req.params.id);

    try{
        const data = await UserService.findById(id);

        if(!data){
            const error = new Error("User not found.");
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

export async function createUser(req, res, next) {
    const data = req.body;

    try{
        const newUser = await UserService.create(data);

        return res.status(201).json({
            success: true,
            data: newUser
        });
    } catch(error) {
        next(error);
    }
}

export async function updateUser(req, res, next) {
    const id = Number(req.params.id);
    const data = req.body;

    try{
        const user = await UserService.findById(id);

        if(!user){
            const error = new Error("User not found.");
            error.status = 404;

            throw error;
        }

        const updatedUser = await UserService.update(id, data);

        return res.status(200).json({
            success: true,
            data: updatedUser
        });
    } catch(error) {
        next(error);
    }
}

export async function deleteUser(req, res, next) {
    const id = Number(req.params.id);

    try{
        const user = await UserService.findById(id);

        if(!user){
            const error = new Error("User not found.");
            error.status = 404;

            throw error;
        }

        await UserService.remove(id);

        return res.status(200).json({
            success: true,
            message: "User removed."
        });
    } catch(error) {
        next(error);    
    }
}