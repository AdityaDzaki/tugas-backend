require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const productRouter = require("./routes/productRoutes");

app.use("/api/products", productRouter);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server berjalan di port ${port}`);
});