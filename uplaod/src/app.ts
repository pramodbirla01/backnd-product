


import express from "express";
import path from "path";
import dotenv from "dotenv";

import uploadRoutes from "./routes/uploadRoutes";
import productRoutes from "./routes/productRoutes";

// Load environment variables
dotenv.config();

const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));


// Upload routes
app.use("/", uploadRoutes);

// Product routes
app.use("/products", productRoutes);

export default app;
