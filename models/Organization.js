const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema({
  organization_name: { type: String, required: true, unique: true },
  collection_name: { type: String, required: true },
  admin: {
    email: { type: String, required: true },
    password_hash: { type: String, required: true }
  },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Organization", organizationSchema);