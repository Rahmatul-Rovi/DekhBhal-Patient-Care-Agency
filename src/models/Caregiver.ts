import { Schema, models, model } from "mongoose";

const CaregiverSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, index: true },
    email: { type: String, default: "" },
    gender: { type: String, enum: ["male", "female"], required: true },
    age: { type: Number, default: 0 },

    area: { type: String, default: "" },
    presentAddress: { type: String, default: "" },
    permanentAddress: { type: String, default: "" },

    experienceYears: { type: Number, default: 0 },
    skills: { type: [String], default: [] },
    education: { type: String, default: "" },
    bio: { type: String, default: "" },
    availability: { type: String, default: "any" },

    nid: { type: String, default: "", index: true },
    photoId: { type: String, default: "" },
    nidFrontId: { type: String, default: "" },
    nidBackId: { type: String, default: "" },

    refName: { type: String, default: "" },
    refPhone: { type: String, default: "" },
    emergencyName: { type: String, default: "" },
    emergencyPhone: { type: String, default: "" },

    // আবেদনের অবস্থা
    applicationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    adminNote: { type: String, default: "" },
    source: { type: String, default: "application" },
    ipHash: { type: String, default: "", index: true },

    // শুধু অনুমোদিত ও সক্রিয়রা বুকিংয়ে বসতে পারবে
    verified: { type: Boolean, default: false },
    active: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default models.Caregiver || model("Caregiver", CaregiverSchema);