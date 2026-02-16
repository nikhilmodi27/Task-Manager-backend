const express = require("express");
const connectDB = require("./config/database");
const dotenv = require("dotenv");
const userRouter = require("./routes/authRouter");
const taskRouter = require("./routes/taskRouter");
const profileRouter = require("./routes/user");
const cors = require("cors");
const { allowedOrigins } = require("./utils/constant");
const cookieParser = require("cookie-parser");

dotenv.config();
const app = express();
app.use(cookieParser());
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use("/auth", userRouter);
app.use("/task", taskRouter);
app.use("/profile", profileRouter);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server started successfully");
    });
  })
  .catch((err) => {
    console.log("Something went wrong", err);
  });
