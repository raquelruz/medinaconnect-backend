import mongoose from "mongoose";
import db from "../../config/db.js";
import { Promotions } from "./promotions.model.js";
import type { PromotionsType } from "./promotions.types.js";

const promotionsData: Partial<PromotionsType>[] = [
    {
        title: "Desayuno especial",
        description: "Disfruta de un desayuno completo con café y tostada a un precio especial.",
        discount: 15,
        startDate: new Date("2026-12-01T00:00:00.000Z"),
        endDate: new Date("2026-12-31T23:59:59.000Z"),
        isActive: true,
        business: "Cafetería La Plaza",
    },
    {
        title: "Renueva tu armario",
        description: "Consigue un descuento especial en prendas de nueva temporada.",
        discount: 20,
        startDate: new Date("2026-12-01T00:00:00.000Z"),
        endDate: new Date("2027-01-15T23:59:59.000Z"),
        isActive: true,
        business: "Moda Medina",
    },
    {
        title: "Especial Navidad",
        description: "Prepara tus celebraciones con un descuento en productos de repostería artesanal.",
        discount: 10,
        startDate: new Date("2026-12-01T00:00:00.000Z"),
        endDate: new Date("2026-12-25T23:59:59.000Z"),
        isActive: true,
        business: "Dulces Tradicionales",
    },
];

mongoose
    .connect(db.DB_URL)
    .then(async () => {
        const allPromotions = await Promotions.find();

        if (allPromotions.length) {
            console.log("Deleting promotions collection...");
            await Promotions.collection.drop();
        } else {
            console.log("No existing promotions found, creating promotions...");
        }
    })
    .catch((error: unknown) => console.log("There was an error when deleting promotions.", error))
    .then(async () => {
        await Promotions.insertMany(promotionsData);
        console.log("Promotions added successfully!");
    })
    .catch((error: unknown) => console.log("Error adding promotions to database", error))
    .finally(() => mongoose.disconnect());