import express from "express";
import {
  getAllSupplierTransactions,
  updateSupplierTransaction,
  deleteSupplierTransaction,
  createSupplierTransaction
} from "../controllers/supplierController.js";

const router = express.Router();

router.get("/", getAllSupplierTransactions);
router.post("/", createSupplierTransaction);
router.put("/:id", updateSupplierTransaction);
router.delete("/:id", deleteSupplierTransaction);

export default router;
