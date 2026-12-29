import { unlink } from "fs/promises";
import Vehicle from "../models/Vehicle.js";
import fileService from "../services/fileService.js";

export default new (class VehicleController {
  async CreateVehicle(req, res) {
    try {
      const { brand, model, rangeKm, price, categoryId } = req.body;

      if (!brand || !model || !rangeKm || !price || !categoryId) {
        return res.status(400).json({ message: "Заполните все поля" });
      }
      const imagesPath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];

        for (const file of files) {
          let checkFile = await fileService.saveFile(file);

          imagesPath.push(checkFile);
        }
      }

      const newVeh = await Vehicle.create({
        brand,
        model,
        rangeKm,
        price,

        userId: req.user._id,
        images: imagesPath,
      });

      res.status(200).json(newVeh);
    } catch (err) {
      res
        .status(500)
        .json({
          message: "Ошибка при добавлении транспортного средства : " + err,
        });
    }
  }

  async Getveh(req, res) {
    try {
      const { categoryId, brand, price } = req.query;
      const filter = {};

      if (categoryId) filter.categoryId = categoryId;
      if (brand) filter.brand = brand;
      if (price) filter.price = { $lte: Number(price) };

      const vehicle = await Vehicle.find(filter);
      res.status(200).json(vehicle);
    } catch (err) {
      console.log("Ошибка при получении траспортного средства: " + err);
      res
        .status(500)
        .json({ message: "Ошибка при получении транспортного средства" });
    }
  }

  async GetVeh(req, res) {
    try {
      const { id } = req.params;
      const vehicle = await Vehicle.findById(id);
      if (!vehicle) {
        return res
          .status(404)
          .json({ message: "транспортное средство не найдено" });
      }
      res.status(200).json(vehicle);
    } catch (err) {
      res
        .status(500)
        .json({
          message: "Ошибка при получении транспортного средства: " + err,
        });
    }
  }

  async UpdateVeh(req, res) {
    try {
      const { id } = req.params;
      const { brand, model, rangeKm, price, userId, images } = req.body;

      const vehicle = await Vehicle.findByIdAndUpdate(id, {
        brand,
        model,
        rangeKm,
        price,
        userId,
        images,
      });

      if (vehicle) {
        return res.json(vehicle);
      }
      res.send("Такой транспорт не найден");
    } catch (err) {
      console.log("Ошибка при обновлении транспортного средства : " + err);
    }
  }

  async DeleteVeh(req, res) {
    try {
      const { id } = req.params;
      const vehicle = await Vehicle.findByIdAndDelete(id);
      res.status(200).json(vehicle);
    } catch (err) {
      console.log("Ошибка при удалении транспортного средства : " + err);
    }
  }
})();
