const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) {
    return { isValid: false, message: "First and last name are required." };
  } else if (!validator.isEmail(emailId)) {
    return { isValid: false, message: "Email is not valid." };
  } else if (!password || !validator.isStrongPassword(password)) {
    return {
      isValid: false,
      message:
        "Password must be strong. It should contain at least 8 characters, including uppercase, lowercase, number, and symbol.",
    };
  }
  return { isValid: true };
};

module.exports = {
  validateSignUpData
};