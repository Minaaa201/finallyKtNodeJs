import express from "express";
import path from "path";
import vehicleRoute from "./src/routes/vehicleRoute.js";
import userRouter from "./src/routes/userRoute.js";
import categoryRouter from "./src/routes/categoryRoute.js";
import connect from "./src/config/db.js";
import cors from "cors";
import { fileURLToPath } from "url";
import fileUpload from "express-fileupload";
import "dotenv/config";

// Задание 40. Каталог электровелосипедов и самокатов

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(fileUpload({ createParentPath: true }));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use(cors());
connect();

app.use("/api/categories", categoryRouter);
app.use("/api/vehicle", vehicleRoute);
app.use("/api/user", userRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен:", `http://localhost:${PORT}`);
});
