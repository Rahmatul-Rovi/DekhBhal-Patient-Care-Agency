import { Schema, models, model } from "mongoose";

const NotificationSchema = new Schema(
  {
    caregiver: { type: String, required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    bookingId: { type: String, default: "" },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default models.Notification || model("Notification", NotificationSchema);