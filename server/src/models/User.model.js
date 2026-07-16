import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    userName: {
      required: [true, "User name is required"],
      unique: [true, "User name already exist"],
      type: String,
    },

    email: {
      required: [true, "email is required"],
      unique: [true, "email already exist"],
      type: String,
    },

    password: {
      required: [true, "password is required"],
      type: String,
    },

    bio: {
      type: String,
    },

    profileImg: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", UserSchema);
export default User;
