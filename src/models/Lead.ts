import mongoose, { Schema, Document } from "mongoose";

export interface ILead extends Document {
  name: string;
  location: string;
  details: string;
  contactNo: string;
  email: string;
  source: string;
  leadPrice: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  avatarBg?: string;
}

const LeadSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    details: { type: String, required: true },
    contactNo: { type: String, required: true },
    email: { type: String, default: "" },
    source: {
      type: String,
      enum: ["Website Form", "Manual Entry", "Google Profile", "WhatsApp"],
      default: "Manual Entry",
    },
    leadPrice: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["Open", "Contacted", "Closed", "Lost"],
      default: "Open",
    },
    avatarBg: { type: String, default: "bg-blue-100 text-blue-600" },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
