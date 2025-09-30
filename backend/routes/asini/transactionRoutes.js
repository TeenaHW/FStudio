import express from "express";
import {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();

// POST: create a transaction
router.post("/", createTransaction);

// GET: get all transactions
router.get("/", getTransactions);

// PUT: update a transaction
router.put("/:id", updateTransaction);

// DELETE: delete a transaction
router.delete("/:id", deleteTransaction);

export default router;
