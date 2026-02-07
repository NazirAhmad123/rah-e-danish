import mongoose, { Document, Schema } from "mongoose";

export interface ICourse extends Document {
  title: string;
  description: string;
  provider: string;
  url: string;
  category: string;
  language: string[];
  isFree: boolean;
  thumbnailUrl: string;
  rating?: number;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true, index: true },
    description: { type: String, required: true },
    provider: { type: String, required: true, index: true },
    url: { type: String, required: true },
    category: { type: String, required: true, index: true },
    language: { type: [String], required: true, index: true },
    isFree: { type: Boolean, required: true, default: false, index: true },
    thumbnailUrl: { type: String, default: "" },
    rating: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true }
);

CourseSchema.index({ title: "text", description: "text" });

export default mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);
