const { Router } = require("express");

const userRouter = Router();
const { userAuth } = require("../middleware/auth");

userRouter.get("/view", userAuth, async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "User not found" });
    }
    // Remove sensitive fields like password
    const { password, ...userWithoutPassword } = req.user.toObject();
    res.status(200).json({
      message: "User profile retrieved successfully",
      user: userWithoutPassword,
    });
  } catch (err) {
    console.error("Profile View Error:", err);
    res.status(500).json({ error: "Failed to retrieve user profile" });
  }
});

module.exports = userRouter;
