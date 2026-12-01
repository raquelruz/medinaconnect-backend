import { Request, Response } from "express";
import { Promotions } from "./promotions.model.js";

// GET - Obtener todas las promociones
export const getAllPromotions = async (req: Request, res: Response) => {
    try {
        const promotions = await Promotions.find();
        return res.json(promotions)
    } catch (error) {
        return res.status(500).json({ error: "Error al obtener las promociones", message: (error as Error).message})
    }
}

// GET - Obtener una promoción
export const getOnePromotion = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const promotion = await Promotions.findById(id)
    
        if (!promotion) {
            return res.status(404).json({ message: "Promoción no encontrada"})
        }

        return res.json(promotion)
    } catch (error) {
        return res.status(500).json({ error: "Error al obtener la promoción", message: (error as Error).message})
    }
}

// POST - Crear una promoción
export const createPromotion = async (req: Request, res: Response) => {
    try {
        const newPromotion = await Promotions.create(req.body);
        return res.status(201).json(newPromotion)
    } catch (error) {
        return res.status(500).json({ error: "Error al crear la promoción", message: (error as Error).message })
    }
}

// PATCH - Editar una promoción
export const updatePromotion = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const promotion = await Promotions.findByIdAndUpdate(id, req.body, { new: true });

        if (!promotion) {
            return res.status(404).json({ message: "Promoción no encontrada "})
        }

        return res.json(promotion)
    } catch (error) {
        return res.status(500).json({ error: "Error al editar la promoción", message: (error as Error).message })
    }
}

// DELETE - Eliminar una promoción
export const deletePromotion = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const promotion = await Promotions.findByIdAndDelete(id);

        if (!promotion) {
            return res.status(404).json({ message: "Promoción no encontrada "})
        }

        return res.json({ success: true, promotion })
    } catch (error) {
        return res.status(500).json({ error: "Error al eliminar la promoción", message: (error as Error).message})
    }
}