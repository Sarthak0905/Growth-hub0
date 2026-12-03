export interface LeadItem {
  _id: string;
  name: string;
  location: string;
  details: string;
  contactNo: string;
  email: string;
  source: "Website Form" | "Manual Entry" | "Google Profile" | "WhatsApp";
  leadPrice: number;
  status: "Open" | "Contacted" | "Closed" | "Lost";
  createdAt: string;
  avatarBg?: string;
}

export interface ReviewItem {
  _id: string;
  name: string;
  source: "Public" | "Private";
  platform?: "Google" | "Feedback Form";
  rating: number; // 1 to 5
  comment: string;
  replied: "Yes" | "No";
  clientId: string;
  createdAt: string;
  avatarBg?: string;
  email?: string;
  phone?: string;
}

export interface BusinessSettings {
  _id?: string;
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
