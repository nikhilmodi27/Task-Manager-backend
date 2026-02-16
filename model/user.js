const { Schema, model } = require("mongoose");
const { isEmail, isStrongPassword } = require("validator");
const { sign } = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 50,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    emailId: {
      type: String,
      lowercase: true,
      required: true,
      unique: true,
      trim: true,
      validate(value) {
        if (!isEmail(value)) {
          throw new Error("Invalid email address: " + value);
        }
      },
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if (!isStrongPassword(value)) {
          throw new Error(
            "Password must be strong (min 8 chars, upper/lowercase, number, symbol).",
          );
        }
      },
    },
    role: {
        type: String,
        enum: ['user', 'admin'], // Define the possible roles
        default: 'user' // Set a default role for new users
    },
  },
  {
    timestamps: true,
  },
);

userSchema.methods.getJWT = function () {
  const token = sign({ _id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return token;
};

userSchema.methods.validatePassword = async function (passwordInputByUser) {
  const isPasswordValid = await bcrypt.compare(
    passwordInputByUser,
    this.password,
  );

  return isPasswordValid;
};

const User = model("User", userSchema);

module.exports = User;
