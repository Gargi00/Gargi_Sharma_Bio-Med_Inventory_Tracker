import express from "express";
import {
  getInventory,
  addMedicine
} from "../controllers/inventory-controller.js";
import verifyToken from "../middleware/auth-middleware.js";

const router = express.Router();

/*
 Public route
*/
router.get("/", getInventory);

/*
 Protected route
*/
router.post("/", verifyToken, addMedicine);

export default router;