import mongoose from "mongoose";

const VehicleSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: true,
    min: 0,
  },
  model: {
    type: String,
    required: true,
    trim: true,
  },
  rangeKm: {
    type: Number,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    trim: true,
  },
  images: {
    type: Array,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: false,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.model("Vehicle", VehicleSchema);
