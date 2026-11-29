import { Schema, models, model } from "mongoose";

const PatientSchema = new Schema(
  {
    user: { type: String, required: true, index: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    condition: { type: String, default: "" },
    allergies: { type: String, default: "" },
    medicines: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export default models.Patient || model("Patient", PatientSchema);