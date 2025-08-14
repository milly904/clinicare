import mongoose, { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    fullname: {
      type: String,
      required: [true, "Fullname is required"],
      trim: true,
      maxlength: [50, "Fullname cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false, //prevent password from being returned in queries
    },
    dateofBirth: {
      type: Date,
    },
    phone: {
      type: String,
      maxlength: [15, "phone number must not exceed 11 digits"],
    },
    avatar: {
      type: String,
      default:
        "https://res.cloudinary.com/dq1xj3k2h/image/upload/v1735681234/clinicare/default_avatar.png",
    },
    avatarId: {
      type: String, //field is to track the id attatched to our avatar url from cloudinary
    },
    role: {
      type: String,
      enum: ["patient", "doctor", "nurse", "staff", "admin"], //predefined options that must be selected
      default: "patient", //default role is patient
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      select: false,
    },
    verificationTokenExpiry: {
      type: Date,
      select: false,
    },
    passwordResetToken: {
      type: String,
      select: false,
    },
    passwordResetTokenExpiry: {
      type: Date,
      select: false,
    },
    isCompletedOnboard: {
      type: Boolean,
      default: false,
      select: function () {
        return this.role === "patient";
      }, //only patients can have this field
    },
  },
  {
    timestamps: true, //automatically adds createdAt and updatedAt fields
  }
);

const User = mongoose.models.User || model("User", userSchema); //check if model already exists to avoid overwriting it. if it does not exist then it creates it. it is useful when compiling your schema as you make changes.
export default User;
