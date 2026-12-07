import { Schema, models, model } from "mongoose";

const BookingUpdateSchema = new Schema(
  {
    bookingId: { type: String, required: true, index: true },
    kind: { type: String, default: "general" },
    message: { type: String, required: true },
    images: { type: [String], default: [] },
    createdBy: { type: String, default: "" },
    byRole: { type: String, default: "admin" }, // admin | caregiver
  },
  { timestamps: true }
);

export default models.BookingUpdate || model("BookingUpdate", BookingUpdateSchema);