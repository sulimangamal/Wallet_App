export default class TransactionRepository {
    constructor(database) {
        this.sql = database.getClient();
    }

    async findByUserId(userId) {
        return this.sql`
            SELECT * FROM transactions
            WHERE user_id = ${userId}
            ORDER BY created_at DESC
        `;
    }

    async create(transaction) {
        const { user_id, title, amount, category } = transaction.toDatabaseFields();

        const result = await this.sql`
            INSERT INTO transactions(user_id, title, amount, category)
            VALUES(${user_id}, ${title}, ${amount}, ${category})
            RETURNING *
        `;

        return result[0];
    }

    async deleteById(id) {
        const result = await this.sql`
            DELETE FROM transactions
            WHERE id = ${id}
            RETURNING *
        `;

        return result[0] ?? null;
    }

    async getSummaryByUserId(userId) {
        const balanceResult = await this.sql`
            SELECT COALESCE(SUM(amount), 0) AS balance
            FROM transactions
            WHERE user_id = ${userId}
        `;

        const incomeResult = await this.sql`
            SELECT COALESCE(SUM(amount), 0) AS income
            FROM transactions
            WHERE user_id = ${userId} AND amount > 0
        `;

        const expensesResult = await this.sql`
            SELECT COALESCE(SUM(amount), 0) AS expenses
            FROM transactions
            WHERE user_id = ${userId} AND amount < 0
        `;

        return {
            balance: balanceResult[0].balance,
            income: incomeResult[0].income,
            expenses: expensesResult[0].expenses,
        };
    }
}
