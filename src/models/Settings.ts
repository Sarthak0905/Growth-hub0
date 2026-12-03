import mongoose, { Schema, Document } from "mongoose";

export interface ISettings extends Document {
  businessName: string;
  userName: string;
  email: string;
  contactNumber: string;
  clientId: string;
  profilePicUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  formLogoName: string;
  formLogoSize: string;
  formLogoUrl?: string;
  gbpId: string;
  gbpConnected: boolean;
}

const SettingsSchema: Schema = new Schema(
  {
    businessName: { type: String, default: "Roto Energy" },
    userName: { type: String, default: "roto_admin" },
    email: { type: String, default: "admin@rotoenergy.com" },
    contactNumber: { type: String, default: "+61 412 345 678" },
    clientId: { type: String, default: "CL-1087" },
    profilePicUrl: { type: String, default: "" },
    primaryColor: { type: String, default: "#16A34A" },
    secondaryColor: { type: String, default: "#DCFCE7" },
    formLogoName: { type: String, default: "roto-energy-logo.png" },
    formLogoSize: { type: String, default: "512 × 512" },
    formLogoUrl: { type: String, default: "" },
    gbpId: { type: String, default: "12345678901234567890" },
    gbpConnected: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Settings || mongoose.model<ISettings>("Settings", SettingsSchema);
