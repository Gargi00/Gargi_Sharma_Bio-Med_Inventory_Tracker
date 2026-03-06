import { Request, Response } from "express";
import Medicine from "../models/medicine-model.js";

export const getInventory = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const medicines = await Medicine.find();

    res.json(medicines);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch inventory"
    });
  }
};

export const addMedicine = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { batchId, name, expiryDate, storageTemp } = req.body;

    const medicine = new Medicine({
      batchId,
      name,
      expiryDate,
      storageTemp
    });

    await medicine.save();

    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add medicine"
    });
  }
};