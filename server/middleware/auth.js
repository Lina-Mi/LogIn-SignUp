/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../constants");

function auth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Ошибка авторизации" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const verifyResult = jwt.verify(token, JWT_SECRET);

    req.user = {
      email: verifyResult.email,
    };

    next();
  } catch (error) {
    res.status(401).json({ message: "Ошибка авторизации" });
  }
}

module.exports = auth;
