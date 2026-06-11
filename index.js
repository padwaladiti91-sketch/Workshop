const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(express.json());

const helloRoutes = require("./routes/helloRoute");
const authRoutes = require("./routes/authRoute");
const profileRoutes = require("./routes/profileRoute");

app.use(helloRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
  });
};

startServer();
