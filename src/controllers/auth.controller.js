import AuthService from "../services/auth.service.js";

export async function register(req, res, next) {
    const data = req.body;

    try{
        const user = await AuthService.register(data);

        return res.status(201).json({
            success: true,
            data: user
        })
    } catch(error) {
        next(error);
    }
}

export async function login(req, res, next) {
    const data = req.body;

    try{
        const user = await AuthService.login(data);

        return res.status(200).json({
            succes: true,
            user
        });
    } catch(error) {
        next(error);
    }
}