import { neon } from "@neondatabase/serverless";
import "dotenv/config";

class Database {
    constructor(connectionString) {
        this.sql = neon(connectionString);
    }

    getClient() {
        return this.sql;
    }

    async init() {
        try {
            await this.sql`CREATE TABLE IF NOT EXISTS transactions(
               id SERIAL PRIMARY KEY,
               user_id VARCHAR(255) NOT NULL,
               title VARCHAR(255) NOT NULL,
               amount DECIMAL(10,2) NOT NULL,
               category VARCHAR(255) NOT NULL,
               created_at DATE NOT NULL DEFAULT CURRENT_DATE
            )`;
            console.log("table initialized successfully");
        } catch (error) {
            console.log("error initializing table:", error);
            process.exit(1);
        }
    }
}

export const database = new Database(process.env.DATABASE_URL);
export const sql = database.getClient();
export const init = () => database.init();
