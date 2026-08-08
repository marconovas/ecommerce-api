import CategoryService from "../services/category.service.js";

export async function getAllCategories(req, res, next) {
    try{
        const data = await CategoryService.findAll();

        return res.status(200).json({
            success: true,
            data
        });
    } catch(error) {
        next(error);
    }
}

export async function getCategoryById(req, res, next) {
    const id = Number(req.params.id);

    try{
        const data = await CategoryService.findById(id);

        if(!data) {
            const error = new Error("Category not found.");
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

export async function createCategory(req, res, next) {
    const data = req.body;

    try{
        const newCategory = await CategoryService.create(data);

        return res.status(201).json({
            success: true,
            data: newCategory
        })
    } catch(error) {
        next(error);
    }
}

export async function updateCategory(req, res, next) {
    const id = Number(req.params.id);
    const data = req.body;

    try{
        const category = await CategoryService.findById(id);

        if(!category){
            const error = new Error("Category not found.");
            error.status = 404;

            throw error;
        }

        const updatedCategory = await CategoryService.update(id, data);

        return res.status(200).json({
            success: true,
            data: updatedCategory
        });
    } catch(error) {
        next(error);
    }
}

export async function deleteCategory(req, res, next) {
    const id = Number(req.params.id);

    try{
        const category = await CategoryService.findById(id);

        if(!category){            
            const error = new Error("Category not found.");
            error.status = 404;

            throw error;
        }

        await CategoryService.remove(id);

        res.status(200).json({
            success: true,
            message: "Category removed."
        });
    } catch(error) {
        next(error);       
    }
}

