import express from "express";
import productRoutes from "./routes/products.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
