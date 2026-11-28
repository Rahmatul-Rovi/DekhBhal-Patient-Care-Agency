import { Schema, models, model } from "mongoose";

const BookingSchema = new Schema(
  {
    bookingId: { type: String, required: true, unique: true },
        user: { type: String, index: true },

    // যিনি বুক করছেন
    contactName: { type: String, required: true },
    contactPhone: { type: String, required: true },

    // রোগী
    patientName: { type: String, required: true },
    patientAge: { type: Number, required: true },
    patientCondition: { type: String },

    // সেবা
    serviceType: {
      type: String,
      enum: [
        "doctor_visit",
        "test_assistance",
        "hospital_admission",
        "hospital_attendant",
        "home_care",
        "transport",
      ],
      required: true,
    },
    area: { type: String, required: true },
    address: { type: String, required: true },
    startDate: { type: Date, required: true },
    durationDays: { type: Number, default: 1 },
    notes: { type: String },

    // Admin পরে ঠিক করবে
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