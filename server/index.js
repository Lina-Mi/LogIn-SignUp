/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const Request = require("./models/request");
const User = require("./models/user");

const { JWT_SECRET } = require("./constants");
const auth = require("./middleware/auth");

const PORT = 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is working!");
});

app.post("/api/requests", async (req, res) => {
  try {
    const { fullName, phone, problem } = req.body;

    const newRequest = await Request.create({ fullName, phone, problem });

    res.status(201).json({ success: true, data: newRequest });
  } catch (error) {
    console.error("Save error:", error);
    res.status(500).json({ success: false, message: "Ошибка при сохранении" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Почта неверна или пароль" });
    }

    const token = jwt.sign({ email: user.email }, JWT_SECRET);
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/api/requests", auth, async (req, res) => {
  try {
    // Получаем все заявки, сортируем: новые сверху
    const requests = await Request.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении данных" });
  }
});

// 4. СОЗДАНИЕ ОПЕРАТОРА (одноразовый роут, чтобы завести себя в базу)
app.post("/api/register-operator", async (req, res) => {
  try {
    const { email, password } = req.body;
    const newUser = await User.create({ email, password });
    res.json({ message: "Оператор создан", user: newUser });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

const MONGO_URI = process.env.MONGO_URI;

console.log("Connecting MongoDB...");

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Database connected!");
    app.listen(PORT, () => {
      console.log(` Server started on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Connection error:");
    console.error(err.message);
  });
