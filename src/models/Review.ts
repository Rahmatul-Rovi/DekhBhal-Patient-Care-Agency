import { Schema, models, model } from "mongoose";

const ReviewSchema = new Schema(
  {
    bookingId: { type: String, required: true, unique: true },
    user: { type: String, required: true },
    userName: { type: String, default: "" },
    caregiver: { type: String, required: true, index: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: "" },
  },
  { timestamps: true }
);

export default models.Review || model("Review", ReviewSchema);