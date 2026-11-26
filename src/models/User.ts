import mongoose, { Schema, models, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["family", "caregiver", "admin"],
      default: "family",
    },
  },
  { timestamps: true }
);

export default models.User || model("User", UserSchema);