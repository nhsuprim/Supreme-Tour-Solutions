import { Server } from "http";
import mongoose from "mongoose";
import app from "./app.ts";
import { envVars } from "./app/config/env.ts";

let server: Server;

const startServer = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://supreme-tour:kgqcZZypMKxFk5Ak@cluster0.ql1sr.mongodb.net/supreme-tour-management?appName=Cluster0",
        );
        console.log("connect to DB");
        server = app.listen(envVars.PORT, () => {
            console.log(`Server is running on port ${envVars.PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
    }
};

startServer();

process.on("SIGTERM", (error) => {
    console.error("SIGTERM received: server shutting down....", error);
    if (server) {
        server.close(() => {
            console.log("Server closed due to SIGTERM");
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
});

// Promise.reject(new Error("Simulated unhandled rejection"));
