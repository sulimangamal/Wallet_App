import express from 'express';
import dotenv from 'dotenv';
import { init } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';
import transactionsRoute from "./routes/transactionsRoute.js"
import job from './config/cron.js';

dotenv.config();
const app=express();
const PORT=process.env.PORT || 5001;

if(process.env.NODE_ENV === "production") job.start();

//middleware
app.use(express.json());
app.use(rateLimiter);

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});


app.use("/api/transactions",transactionsRoute)

init().then(()=>{
    app.listen(PORT,()=>{
    console.log("server is running on port:",PORT);
})
})