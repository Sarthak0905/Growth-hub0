import fs from "fs";
import path from "path";
import { connectMongo } from "./mongodb";
import LeadModel from "../models/Lead";
import ReviewModel from "../models/Review";
import SettingsModel from "../models/Settings";
import { LeadItem, ReviewItem, BusinessSettings } from "./types";
import { initialLeads, initialReviews, initialSettings } from "./mockData";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "db.json");

interface LocalStore {
  leads: LeadItem[];
  reviews: ReviewItem[];
  settings: BusinessSettings;
}

function ensureLocalStore(): LocalStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial: LocalStore = {
        leads: initialLeads,
        reviews: initialReviews,
        settings: initialSettings,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    const content = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return {
      leads: initialLeads,
      reviews: initialReviews,
      settings: initialSettings,
    };
  }
}

function saveLocalStore(store: LocalStore) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save local store:", err);
  }
}

// LEADS
export async function getLeads(): Promise<LeadItem[]> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      const count = await LeadModel.countDocuments();
      if (count === 0) {
        // seed initial
        await LeadModel.insertMany(
          initialLeads.map((l) => ({
            name: l.name,
            location: l.location,
            details: l.details,
            contactNo: l.contactNo,
            email: l.email,
            source: l.source,
            leadPrice: l.leadPrice,
            status: l.status,
            avatarBg: l.avatarBg,
            createdAt: new Date(l.createdAt),
          }))
        );
      }
      const docs = await LeadModel.find().sort({ createdAt: -1 }).lean();
      return docs.map((d: any) => ({
        _id: d._id.toString(),
        name: d.name,
        location: d.location,
        details: d.details,
        contactNo: d.contactNo,
        email: d.email || "",
        source: d.source,
        leadPrice: d.leadPrice || 0,
        status: d.status,
        avatarBg: d.avatarBg || "bg-blue-100 text-blue-600",
        createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : new Date().toISOString(),
      }));
    } catch (err) {
      console.warn("Mongo getLeads failed, fallback to local:", err);
    }
  }

  const store = ensureLocalStore();
  return store.leads;
}

export async function createLead(data: Partial<LeadItem>): Promise<LeadItem> {
  const avatarColors = [
    "bg-blue-100 text-blue-600",
    "bg-purple-100 text-purple-600",
    "bg-emerald-100 text-emerald-600",
    "bg-sky-100 text-sky-600",
    "bg-fuchsia-100 text-fuchsia-600",
    "bg-amber-100 text-amber-600",
  ];
  const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];

  const mongo = await connectMongo();
  if (mongo) {
    try {
      const doc = await LeadModel.create({
        name: data.name,
        location: data.location,
        details: data.details,
        contactNo: data.contactNo,
        email: data.email || "",
        source: data.source || "Manual Entry",
        leadPrice: Number(data.leadPrice) || 0,
        status: data.status || "Open",
        avatarBg: data.avatarBg || randomColor,
      });
      return {
        _id: doc._id.toString(),
        name: doc.name,
        location: doc.location,
        details: doc.details,
        contactNo: doc.contactNo,
        email: doc.email,
        source: doc.source,
        leadPrice: doc.leadPrice,
        status: doc.status,
        avatarBg: doc.avatarBg,
        createdAt: doc.createdAt.toISOString(),
      };
    } catch (err) {
      console.warn("Mongo createLead failed, fallback to local:", err);
    }
  }

  const store = ensureLocalStore();
  const newLead: LeadItem = {
    _id: `lead_${Date.now()}`,
    name: data.name || "Unnamed Lead",
    location: data.location || "",
    details: data.details || "",
    contactNo: data.contactNo || "",
    email: data.email || "",
    source: (data.source as any) || "Manual Entry",
    leadPrice: Number(data.leadPrice) || 0,
    status: (data.status as any) || "Open",
    avatarBg: data.avatarBg || randomColor,
    createdAt: new Date().toISOString(),
  };
  store.leads.unshift(newLead);
  saveLocalStore(store);
  return newLead;
}

export async function updateLead(id: string, data: Partial<LeadItem>): Promise<LeadItem | null> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      const updated = await LeadModel.findByIdAndUpdate(id, data, { new: true }).lean();
      if (updated) {
        return {
          _id: (updated as any)._id.toString(),
          name: (updated as any).name,
          location: (updated as any).location,
          details: (updated as any).details,
          contactNo: (updated as any).contactNo,
          email: (updated as any).email,
          source: (updated as any).source,
          leadPrice: (updated as any).leadPrice,
          status: (updated as any).status,
          avatarBg: (updated as any).avatarBg,
          createdAt: (updated as any).createdAt.toISOString(),
        };
      }
    } catch (err) {
      console.warn("Mongo updateLead failed, fallback to local:", err);
    }
  }

  const store = ensureLocalStore();
  const index = store.leads.findIndex((l) => l._id === id);
  if (index !== -1) {
    store.leads[index] = { ...store.leads[index], ...data };
    saveLocalStore(store);
    return store.leads[index];
  }
  return null;
}

export async function deleteLead(id: string): Promise<boolean> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      await LeadModel.findByIdAndDelete(id);
    } catch (err) {
      console.warn("Mongo deleteLead failed, fallback to local:", err);
    }
  }
  const store = ensureLocalStore();
  store.leads = store.leads.filter((l) => l._id !== id);
  saveLocalStore(store);
  return true;
}

// REVIEWS
export async function getReviews(): Promise<ReviewItem[]> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      const count = await ReviewModel.countDocuments();
      if (count === 0) {
        await ReviewModel.insertMany(
          initialReviews.map((r) => ({
            name: r.name,
            source: r.source,
            platform: r.platform || "Google",
            rating: r.rating,
            comment: r.comment,
            replied: r.replied,
            clientId: r.clientId,
            avatarBg: r.avatarBg,
            createdAt: new Date(r.createdAt),
          }))
        );
      }
      const docs = await ReviewModel.find().sort({ createdAt: -1 }).lean();
      return docs.map((d: any) => ({
        _id: d._id.toString(),
        name: d.name,
        source: d.source,
        platform: d.platform,
        rating: d.rating,
        comment: d.comment,
        replied: d.replied,
        clientId: d.clientId,
        email: d.email,
        phone: d.phone,
        avatarBg: d.avatarBg || "bg-blue-100 text-blue-600",
        createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : new Date().toISOString(),
      }));
    } catch (err) {
      console.warn("Mongo getReviews fallback:", err);
    }
  }

  const store = ensureLocalStore();
  return store.reviews;
}

export async function createReview(data: Partial<ReviewItem>): Promise<ReviewItem> {
  const avatarColors = [
    "bg-blue-100 text-blue-600",
    "bg-purple-100 text-purple-600",
    "bg-emerald-100 text-emerald-600",
    "bg-sky-100 text-sky-600",
  ];
  const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];
  const source = data.rating && data.rating === 5 ? "Public" : "Private";

  const mongo = await connectMongo();
  if (mongo) {
    try {
      const doc = await ReviewModel.create({
        name: data.name || "Anonymous",
        source: data.source || source,
        platform: data.platform || "Feedback Form",
        rating: data.rating || 5,
        comment: data.comment || "",
        replied: "No",
        clientId: data.clientId || "CL-1087",
        email: data.email || "",
        phone: data.phone || "",
        avatarBg: randomColor,
      });
      return {
        _id: doc._id.toString(),
        name: doc.name,
        source: doc.source,
        platform: doc.platform,
        rating: doc.rating,
        comment: doc.comment,
        replied: doc.replied,
        clientId: doc.clientId,
        email: doc.email,
        phone: doc.phone,
        avatarBg: doc.avatarBg,
        createdAt: doc.createdAt.toISOString(),
      };
    } catch (err) {
      console.warn("Mongo createReview fallback:", err);
    }
  }

  const store = ensureLocalStore();
  const newReview: ReviewItem = {
    _id: `rev_${Date.now()}`,
    name: data.name || "Anonymous",
    source: (data.source as any) || source,
    platform: (data.platform as any) || "Feedback Form",
    rating: data.rating || 5,
    comment: data.comment || "",
    replied: "No",
    clientId: data.clientId || "CL-1087",
    email: data.email || "",
    phone: data.phone || "",
    avatarBg: randomColor,
    createdAt: new Date().toISOString(),
  };
  store.reviews.unshift(newReview);
  saveLocalStore(store);
  return newReview;
}

export async function updateReview(id: string, data: Partial<ReviewItem>): Promise<ReviewItem | null> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      const updated = await ReviewModel.findByIdAndUpdate(id, data, { new: true }).lean();
      if (updated) {
        return {
          _id: (updated as any)._id.toString(),
          name: (updated as any).name,
          source: (updated as any).source,
          platform: (updated as any).platform,
          rating: (updated as any).rating,
          comment: (updated as any).comment,
          replied: (updated as any).replied,
          clientId: (updated as any).clientId,
          email: (updated as any).email,
          phone: (updated as any).phone,
          avatarBg: (updated as any).avatarBg,
          createdAt: (updated as any).createdAt.toISOString(),
        };
      }
    } catch (err) {
      console.warn("Mongo updateReview fallback:", err);
    }
  }

  const store = ensureLocalStore();
  const index = store.reviews.findIndex((r) => r._id === id);
  if (index !== -1) {
    store.reviews[index] = { ...store.reviews[index], ...data };
    saveLocalStore(store);
    return store.reviews[index];
  }
  return null;
}

// SETTINGS
export async function getSettings(): Promise<BusinessSettings> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      let doc = await SettingsModel.findOne().lean();
      if (!doc) {
        doc = await SettingsModel.create(initialSettings);
      }
      return {
        businessName: (doc as any).businessName,
        userName: (doc as any).userName,
        email: (doc as any).email,
        contactNumber: (doc as any).contactNumber,
        clientId: (doc as any).clientId,
        profilePicUrl: (doc as any).profilePicUrl,
        primaryColor: (doc as any).primaryColor,
        secondaryColor: (doc as any).secondaryColor,
        formLogoName: (doc as any).formLogoName,
        formLogoSize: (doc as any).formLogoSize,
        formLogoUrl: (doc as any).formLogoUrl,
        gbpId: (doc as any).gbpId,
        gbpConnected: (doc as any).gbpConnected,
      };
    } catch (err) {
      console.warn("Mongo getSettings fallback:", err);
    }
  }

  const store = ensureLocalStore();
  return store.settings || initialSettings;
}

export async function updateSettings(data: Partial<BusinessSettings>): Promise<BusinessSettings> {
  const mongo = await connectMongo();
  if (mongo) {
    try {
      const updated = await SettingsModel.findOneAndUpdate({}, data, {
        new: true,
        upsert: true,
      }).lean();
      return {
        businessName: (updated as any).businessName,
        userName: (updated as any).userName,
        email: (updated as any).email,
        contactNumber: (updated as any).contactNumber,
        clientId: (updated as any).clientId,
        profilePicUrl: (updated as any).profilePicUrl,
        primaryColor: (updated as any).primaryColor,
        secondaryColor: (updated as any).secondaryColor,
        formLogoName: (updated as any).formLogoName,
        formLogoSize: (updated as any).formLogoSize,
        formLogoUrl: (updated as any).formLogoUrl,
        gbpId: (updated as any).gbpId,
        gbpConnected: (updated as any).gbpConnected,
      };
    } catch (err) {
      console.warn("Mongo updateSettings fallback:", err);
    }
  }

  const store = ensureLocalStore();
  store.settings = { ...store.settings, ...data };
  saveLocalStore(store);
  return store.settings;
}
