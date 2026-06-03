import { Schema, model, models } from "mongoose";

const SubscriptionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    planId: { type: String, required: true },
    status: { type: String, enum: ["active", "cancelled"], default: "active" },
    startedAt: { type: Date, required: true, default: Date.now },
    cancelledAt: { type: Date },
  },
  { timestamps: true }
);

const Subscription = models.Subscription ?? model("Subscription", SubscriptionSchema);

export default Subscription;
