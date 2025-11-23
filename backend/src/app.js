import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./modules/auth/auth.routes.js";
import productRoutes from "./modules/products/product.routes.js";
import warehouseRoutes from "./modules/warehouses/warehouse.routes.js";
import locationRoutes from "./modules/locations/location.routes.js";
import receiptRoutes from "./modules/receipts/receipt.routes.js";
import deliveryRoutes from "./modules/deliveries/delivery.routes.js";
import transferRoutes from "./modules/transfers/transfer.routes.js";
import adjustmentRoutes from "./modules/adjustments/adjustment.routes.js";
import stockRoutes from "./modules/stock/stock.routes.js";
import activityRoutes from "./modules/activity/activity.routes.js";
import exportRoutes from "./modules/export/export.routes.js";
import errorHandler from "./middlewares/errorHandler.js";
import authenticate from "./middlewares/auth.js";

dotenv.config();

const app = express();

const origins = (process.env.ORIGIN_URLS || "").split(",").filter(Boolean);
app.use(
  cors({
    origin: origins.length > 0 ? origins : true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", app: "StockMaster" });
});

app.use("/auth", authRoutes);

app.use(authenticate);
app.use("/products", productRoutes);
app.use("/warehouses", warehouseRoutes);
app.use("/locations", locationRoutes);
app.use("/receipts", receiptRoutes);
app.use("/deliveries", deliveryRoutes);
app.use("/transfers", transferRoutes);
app.use("/adjustments", adjustmentRoutes);
app.use("/stock", stockRoutes);
app.use("/activity", activityRoutes);
app.use("/export", exportRoutes);

app.use(errorHandler);

export default app;
