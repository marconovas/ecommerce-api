import ProductService from "../services/product.service.js";

export async function getAllProducts(req, res, next) {
    try{
        const products = await ProductService.findAll();
        
        return res.status(200).json({
            success: true,
            data: products
        })
    } catch(error) {
        next(error);
    }
}

export async function getProductById(req, res, next) {
    const  id  = Number(req.params.id);

    try{
        const product = await ProductService.findById(id);

        if(!product){
            const error = new Error("Product not found.");
            error.status = 404;

            throw error;
        }

        return res.status(200).json({
            success: true,
            data: product
        });
    } catch(error) {
        next(error);
    }
}

export async function createProduct(req, res, next) {
    const data  = req.body;

    try{
        const product = await ProductService.create(data);

        return res.status(201).json({
            success: true,
            data: product
        });
    } catch(error) {
        next(error);
    }
}

export async function updateProduct(req, res, next) {
    const  id  = Number(req.params.id);
    const data = req.body;

    try{
        const product = await ProductService.findById(id);

        if(!product){
            const error = new Error("Product not found.");
            error.status = 404;

            throw error;
        }

        const updatedProduct = await ProductService.update(id, data);

        return res.status(200).json({
            success: true,
            data: updatedProduct
        });
    } catch(error) {
        next(error);
    }
}

export async function deleteProduct(req, res, next) {
    const id = Number(req.params.id);

    try{
        const product = await ProductService.findById(id);

        if(!product){
            const error = new Error("Product not found.");
            error.status = 404;

            throw error;
        }

        await ProductService.remove(id);

        return res.status(200).json({
            success: true,
            message: "Product removed."
        });
    } catch(error) {
        next(error);
    }
}
