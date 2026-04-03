require("dotenv").config();

const express = require("express");
const cors = require("cors");
const restaurantRoutes = require("./src/restaurants/routes");

const app = express();

const allowedOrigins = [
  "https://alexrestaurantapi.netlify.app",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:3000"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Point Park University");
});

app.use("/api/v1/restaurants", restaurantRoutes);

const PORT = process.env.PORT || 8004;
app.listen(PORT, () => console.log(`running on ${PORT}`));