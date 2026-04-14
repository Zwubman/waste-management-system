const Kebele = require("../models/Kebele");

async function getAllKebeles() {
  try {
    // በ MongoDB ሁሉንም ቀበሌዎች ያመጣል
    const kebeles = await Kebele.find({}).sort({ name: 1 });
    return kebeles;
  } catch (err) {
    throw new Error("Database error: " + err.message);
  }
}

module.exports = { getAllKebeles };