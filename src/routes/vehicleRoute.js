import { Router } from "express";
import auth from "../middleware/auth.js";
import vehicleController from "../controllers/vehicleController.js";
const vehicleRouter = Router();

//Для пользователя
vehicleRouter.get("/getvehicle", vehicleController.Getveh);
vehicleRouter.get("/getvehicle/:id", vehicleController.GetVeh);
vehicleRouter.post("/addveh", auth.authUser, vehicleController.CreateVehicle);

//Для владельца или админа
vehicleRouter.patch(
  "/updateVeh/:id",
  auth.authUser,
  vehicleController.UpdateVeh,
);
vehicleRouter.delete(
  "/deleteVeh/:id",
  auth.authUser,
  vehicleController.DeleteVeh,
);

export default vehicleRouter;
