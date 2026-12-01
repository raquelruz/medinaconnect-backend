import express, { Application, Request, Response } from "express";
import cors from "cors";
import 'dotenv/config';
import { BusinessesRouter } from "./api/businesses/businesses.routes.js";
import db from "./config/db.js";
import dns from "node:dns";
import { CategoriesRoutes } from "./api/categories/categories.routes.js";
import { PromotionsRoutes } from "./api/promotions/promotions.routes.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

db.connect();

const app: Application = express();
const PORT: number = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use(cors());

app.get("/", (req: Request, res: Response) => {
	return res.json({ message: "Servidor funcionando correctamente" });
});

app.use("/businesses", BusinessesRouter);
app.use("/categories", CategoriesRoutes);
app.use("/promotions", PromotionsRoutes);

app.listen(PORT, () => {
	console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
