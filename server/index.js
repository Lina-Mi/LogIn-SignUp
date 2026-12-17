/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Request = require("./models/request");
const User = require("./models/user");

const { addUser, loginUser } = require("./controllers/auth_controller");
const { addRequest, getRequests } = require("./controllers/request_controller");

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
    await addRequest(fullName, phone, problem);
    res.status(201).json({ success: true, message: "Заявка отправлена" });
  } catch (error) {
    console.error("Save error:", error);
    res.status(500).json({ success: false, message: "Ошибка при сохранении" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const token = await loginUser(email, password);
    res.json({ token });
  } catch (error) {
    res.status(400).json({ message: "Неверная почта или пароль" });
  }
});

app.get("/api/requests", auth, async (req, res) => {
  try {
    const requests = await getRequests();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении данных" });
  }
});

app.post("/api/register-operator", async (req, res) => {
  try {
    await addUser(req.body.email, req.body.password);
    res.json({ message: "Оператор создан" });
  } catch (error) {
    res.status(400).json({ message: error.message });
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
    console.error(error.message);
  });
