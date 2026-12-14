import express from 'express';
import { connectDB } from './config/db';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

async function startServer() {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on ${PORT}...`);
    });
}

startServer();
