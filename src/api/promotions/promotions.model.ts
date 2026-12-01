import mongoose, { Schema } from "mongoose";
import type { PromotionsType } from "./promotions.types.js";

const PromotionSchema: Schema = new Schema<PromotionsType>({
    title: { type: String, required: true },
    description: { type: String },
    discount: { type: Number, required: true, min: 1, max: 100 },
    startDate: { type: Date },
    endDate: { type: Date },
    isActive: { type: Boolean, default: true },
    business: { type: String, required: true }
});

export const Promotions = mongoose.model<PromotionsType>("promotions", PromotionSchema);