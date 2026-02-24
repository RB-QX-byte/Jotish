import express from "express";
import cors from "cors";

// Routes
import authRoutes from "../routes/auth.routes.js";
import listRoutes from "../routes/list.routes.js";
import photoConfigRoutes from "../routes/photo_result.routes.js";

// Middleware
import errorHandler from "../utils/errorHandler.js";


const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/data", listRoutes); // Using 'data' path as it's a generic list
app.use("/api/photo", photoConfigRoutes);

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running"
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
// Global Error Handler
app.use(errorHandler);

export default app;