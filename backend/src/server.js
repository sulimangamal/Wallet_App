import express from "express";
import dotenv from "dotenv";
import { init } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import job from "./config/cron.js";

dotenv.config();

class AppServer {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 5001;
    }

    configureMiddleware() {
        this.app.use(express.json());
        this.app.use(rateLimiter);
    }

    configureRoutes() {
        this.app.get("/api/health", (req, res) => {
            res.status(200).json({ status: "ok" });
        });

        this.app.use("/api/transactions", transactionsRoute);
    }

    startCronJob() {
        if (process.env.NODE_ENV === "production") {
            job.start();
        }
    }

    async start() {
        this.configureMiddleware();
        this.configureRoutes();
        this.startCronJob();

        await init();

        this.app.listen(this.port, () => {
            console.log("server is running on port:", this.port);
        });
    }
}

const server = new AppServer();

server.start();
