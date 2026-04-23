import express from "express";
import { database } from "../config/db.js";
import TransactionController from "../controllers/TransactionController.js";
import TransactionRepository from "../repositories/TransactionRepository.js";
import TransactionService from "../services/TransactionService.js";

const router = express.Router();
const transactionRepository = new TransactionRepository(database);
const transactionService = new TransactionService(transactionRepository);
const transactionController = new TransactionController(transactionService);

router.get("/summary/:userId", transactionController.getSummaryByUserId);

router.get("/:userId", transactionController.getTransactionsByUserId);

router.post("/", transactionController.createTransaction);

router.delete("/:id", transactionController.deleteTransaction);

export default router;
