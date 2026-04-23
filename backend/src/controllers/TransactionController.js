export default class TransactionController {
    constructor(transactionService) {
        this.transactionService = transactionService;

        this.getTransactionsByUserId = this.getTransactionsByUserId.bind(this);
        this.createTransaction = this.createTransaction.bind(this);
        this.deleteTransaction = this.deleteTransaction.bind(this);
        this.getSummaryByUserId = this.getSummaryByUserId.bind(this);
    }

    async getTransactionsByUserId(req, res) {
        try {
            const { userId } = req.params;
            const transactions = await this.transactionService.getTransactionsByUserId(userId);

            res.status(200).json(transactions);
        } catch (error) {
            console.log("Error getting the transactions", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async createTransaction(req, res) {
        try {
            const transaction = await this.transactionService.createTransaction(req.body);
            res.status(201).json(transaction);
        } catch (error) {
            if (error.message === "All fields are required") {
                return res.status(400).json({ message: error.message });
            }

            console.log("Error creating the transactions", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async deleteTransaction(req, res) {
        try {
            const { id } = req.params;
            const deletedTransaction = await this.transactionService.deleteTransaction(id);

            if (!deletedTransaction) {
                return res.status(404).json({ message: "Transaction not found" });
            }

            return res.status(200).json({ message: "Transaction deleted successfully" });
        } catch (error) {
            if (error.message === "Invalid Transaction ID") {
                return res.status(400).json({ message: error.message });
            }

            console.log("Error deleting the transactions", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    async getSummaryByUserId(req, res) {
        try {
            const { userId } = req.params;
            const summary = await this.transactionService.getSummaryByUserId(userId);

            res.status(200).json(summary);
        } catch (error) {
            console.log("Error getting the summary", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
