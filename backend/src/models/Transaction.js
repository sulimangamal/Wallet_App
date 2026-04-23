export default class Transaction {
    constructor({ id = null, user_id, title, amount, category, created_at = null }) {
        this.id = id;
        this.user_id = user_id;
        this.title = title?.trim();
        this.amount = Number(amount);
        this.category = category?.trim();
        this.created_at = created_at;
    }

    validate() {
        if (!this.title || !this.category || !this.user_id || Number.isNaN(this.amount)) {
            throw new Error("All fields are required");
        }
    }

    toDatabaseFields() {
        return {
            user_id: this.user_id,
            title: this.title,
            amount: this.amount,
            category: this.category,
        };
    }
}
