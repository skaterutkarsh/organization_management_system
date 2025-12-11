const mongoose = require("mongoose");

const dynamicSchema = new mongoose.Schema({}, { strict: false });

const getDynamicModel = (collectionName) => {
  if (mongoose.models[collectionName])
    return mongoose.models[collectionName];

  return mongoose.model(collectionName, dynamicSchema, collectionName);
};

module.exports = getDynamicModel;