import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth-routes.js";
import inventoryRoutes from "./routes/inventory-routes.js";
import connectDB from "./config/db.js";


dotenv.config();

const app: Application = express();

app.use(cors({
    origin:"*"
}));
app.use(express.json());

connectDB();

/*
 Routes
*/
app.get("/", (req, res) => {
  res.send("Welcome to the Bio-Med Inventory Tracker API");
});

app.use("/api/auth", authRoutes);
app.use("/api/inventory", inventoryRoutes);

const PORT: number = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});