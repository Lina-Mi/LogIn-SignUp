/* eslint-disable no-undef */
const Request = require("../models/request");

async function addRequest(fullName, phone, problem) {
  await Request.create({ fullName, phone, problem });
}

async function getRequests() {
  return await Request.find().sort({ createdAt: -1 });
}

module.exports = { addRequest, getRequests };
