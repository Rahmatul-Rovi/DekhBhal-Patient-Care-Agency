import { Schema, models, model } from "mongoose";

const CaregiverSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    gender: { type: String, enum: ["male", "female"], required: true },
    area: { type: String, default: "" },
    experienceYears: { type: Number, default: 0 },
    skills: { type: [String], default: [] },
    bio: { type: String, default: "" },
    nid: { type: String, default: "" }, // শুধু Admin দেখবে
    photoId: { type: String, default: "" },
    verified: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.Caregiver || model("Caregiver", CaregiverSchema);