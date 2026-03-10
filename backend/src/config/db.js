import {neon} from "@neondatabase/serverless";
import "dotenv/config";
 

export const sql = neon(process.env.DATABASE_URL);

export async function init() {
    try {
        await sql`CREATE TABLE IF NOT EXISTS transactions(
           id SERIAL PRIMARY KEY,
           user_id VARCHAR(255) NOT NULL,
           title VARCHAR(255) NOT NULL,
           amount DECIMAL(10,2) NOT NULL,
           category VARCHAR(255) NOT NULL,
           created_at DATE NOT NULL DEFAULT CURRENT_DATE
        )`
        console.log("table initialized successfully");
    } catch (error) {
        console.log("error initializing table:",error);
        process.exit(1); // 1 means theres an error and 0 means success but we're in the catch so 1.
    }
}
