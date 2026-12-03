import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  name: string;
  source: "Public" | "Private";
  platform?: string;
  rating: number;
  comment: string;
  replied: "Yes" | "No";
  clientId: string;
  email?: string;
  phone?: string;
  avatarBg?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    source: { type: String, enum: ["Public", "Private"], required: true },
    platform: { type: String, default: "Feedback Form" },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    replied: { type: String, enum: ["Yes", "No"], default: "No" },
    clientId: { type: String, default: "CL-1087" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    avatarBg: { type: String, default: "bg-blue-100 text-blue-600" },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Review || mongoose.model<IReview>("Review", ReviewSchema);
