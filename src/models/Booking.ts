import { Schema, model, models } from "mongoose";

const BookingSchema = new Schema(
  {
    userName: { type: String, required: true },
    userEmail: { type: String, required: true, index: true },
    talentPrice: { type: String, required: true },
    talentSlug: { type: String, required: true, index: true },
    eventDate: { type: String, required: true },
    eventTime: { type: String, required: true },
    eventType: { type: String },
    notes: { type: String },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Booking = models.Booking ?? model("Booking", BookingSchema);

export default Booking;
