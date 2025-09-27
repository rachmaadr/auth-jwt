import app from "./app.js";
import  connectDB  from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.info(`Server running on http://localhost:${PORT}`);
        })
    } catch (error) {
        console.error("Server cannot run", error);
    }
}

startServer();