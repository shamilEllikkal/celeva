import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true, index: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String },
    type: { type: String, enum: ["admin", "user"], required: true, default: "user" },
  },
  { timestamps: true }
);

const User = models.User ?? model("User", UserSchema);

export default User;