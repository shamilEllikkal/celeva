import { Schema, model, models } from "mongoose";

const PasswordResetSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date },
  },
  { timestamps: true }
);

const PasswordReset = models.PasswordReset ?? model("PasswordReset", PasswordResetSchema);

export default PasswordReset;
