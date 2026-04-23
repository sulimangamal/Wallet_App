import Transaction from "../models/Transaction.js";

export default class TransactionService {
    constructor(transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    async getTransactionsByUserId(userId) {
        return this.transactionRepository.findByUserId(userId);
    }

    async createTransaction(transactionData) {
        const transaction = new Transaction(transactionData);
        transaction.validate();

        return this.transactionRepository.create(transaction);
    }

    async deleteTransaction(id) {
        if (Number.isNaN(Number(id))) {
            throw new Error("Invalid Transaction ID");
        }

        return this.transactionRepository.deleteById(Number(id));
    }

    async getSummaryByUserId(userId) {
        return this.transactionRepository.getSummaryByUserId(userId);
    }
}
