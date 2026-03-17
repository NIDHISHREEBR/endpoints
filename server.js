const express = require("express");
const app = express();

const logger = require("./middleware/logger");

const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const orderRoutes = require("./routes/orderRoutes");

const requestTimer = require("./middleware/requestTimer");

app.use(requestTimer);

app.use(express.json());

// Logger Middleware
app.use(logger);

// Routes
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use("/orders", orderRoutes);

app.listen(3000, () => {
    console.log("E-commerce backend running on port 3000");
});