import AuthService from "../services/auth.service.js";

export async function register(req, res, next) {
    const { name, email, password } = req.body;

    try{
        const user = await AuthService.register({email, name, password});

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
            success: true,
            user
        });
    } catch(error) {
        next(error);
    }
}