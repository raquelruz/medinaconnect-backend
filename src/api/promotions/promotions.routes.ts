import { Router } from "express";
import { createPromotion, deletePromotion, getAllPromotions, getOnePromotion, updatePromotion } from "./promotions.controller.js";

export const PromotionsRoutes: Router = Router();

// GET /promotions
PromotionsRoutes.get("/", getAllPromotions);

// GET /promotions/:id
PromotionsRoutes.get("/:id", getOnePromotion);

// POST /promotions
PromotionsRoutes.post("/", createPromotion);

// PATCH /promotions/:id
PromotionsRoutes.patch("/:id", updatePromotion);

// DELETE /promotions/:id
PromotionsRoutes.delete("/:id", deletePromotion);