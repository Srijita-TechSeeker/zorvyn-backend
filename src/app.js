const express = require("express");
const dotenv = require("dotenv");

dotenv.config(); // ✅ FIRST

const connectDB = require("./config/db");

const userRoutes = require("./routes/user.routes");
const recordRoutes = require("./routes/record.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

connectDB();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use((req, res, next) => {
    console.log("SERVER RECEIVED A REQUEST!");
    next();
});

app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});