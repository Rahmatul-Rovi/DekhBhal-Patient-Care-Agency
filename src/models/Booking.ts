import mongoose, { Schema, models, model } from "mongoose";

const BookingSchema = new Schema(
  {
    family: { type: Schema.Types.ObjectId, ref: "User", required: true },
    patientName: { type: String, required: true },
    patientAge: { type: Number },
    patientCondition: { type: String },
    serviceType: {
      type: String,
      enum: [
        "doctor_visit",
        "test_assistance",
        "hospital_admission",
        "hospital_attendant",
        "home_care",
      ],
      required: true,
    },
    location: { type: String, required: true },
    startDate: { type: Date, required: true },
    durationDays: { type: Number, default: 1 },
    notes: { type: String },
    caregiver: { type: Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "ongoing", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default models.Booking || model("Booking", BookingSchema);