import { Schema, model, models } from "mongoose";

const ExclusiveServiceSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String },
    features: { type: [String], default: [] },
    icon: { type: String },
  },
  { _id: false }
);

const TalentSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    specialty: { type: String },
    category: { type: String },
    rating: { type: String },
    reviews: { type: Number },
    price: { type: String },
    image: { type: String },
    availabilityDates: { type: [String], default: [] },
    availabilityTimeSlots: { type: [String], default: [] },
    eventHighlights: { type: [String], default: [] },
    exclusiveServices: { type: [ExclusiveServiceSchema], default: [] },
  },
  { timestamps: true }
);

const Talent = models.Talent ?? model("Talent", TalentSchema);

export default Talent;
