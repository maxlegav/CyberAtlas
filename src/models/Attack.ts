import mongoose, { Schema, type Document } from "mongoose";

export interface IAttack extends Document {
  title: string;
  company: string;
  country: string;
  city?: string;
  coordinates: { lat: number; lng: number };
  attackType: string;
  industry?: string;
  summary: string;
  sourceUrl: string;
  publishedAt: Date;
  createdAt: Date;
}

const AttackSchema = new Schema<IAttack>(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    attackType: {
      type: String,
      required: true,
      enum: ["Ransomware", "Data Breach", "Phishing", "DDoS", "Supply Chain"],
    },
    industry: { type: String },
    summary: { type: String, required: true },
    sourceUrl: { type: String, required: true },
    publishedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

AttackSchema.index({ publishedAt: -1 });
AttackSchema.index({ attackType: 1 });
AttackSchema.index({ country: 1 });

export default mongoose.models.Attack ||
  mongoose.model<IAttack>("Attack", AttackSchema);
