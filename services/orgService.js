const Organization = require("../models/Organization");
const getDynamicModel = require("../models/DynamicModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const sanitize = (name) =>
  "org_" + name.toLowerCase().replace(/[^a-z0-9]/g, "_");
//UPDATE
exports.updateOrganizationFully = async (data) => {
  const { organization_name, email, password } = data;

  const org = await Organization.findOne({});
  if (!org) throw new Error("Organization not found");

  const oldName = org.organization_name;
  const oldCollection = org.collection_name;

  // Validate new name unique
  if (organization_name !== oldName) {
    const exists = await Organization.findOne({ organization_name });
    if (exists) throw new Error("New organization name exists");
  }

  const newCollectionName = sanitize(organization_name);

  const oldModel = getDynamicModel(oldCollection);
  const newModel = getDynamicModel(newCollectionName);

  const docs = await oldModel.find({});
  const cleaned = docs.map((d) => {
    const obj = d.toObject();
    delete obj._id;
    return obj;
  });

  if (cleaned.length > 0) {
    await newModel.insertMany(cleaned);
  }

  await oldModel.deleteMany({});

  org.organization_name = organization_name;
  org.collection_name = newCollectionName;
  org.admin.email = email;
  org.admin.password_hash = await bcrypt.hash(password, 10);

  await org.save();

  return org;
};
//ADMIN LOGIN
exports.login = async (email, password) => {
  const org = await Organization.findOne({ "admin.email": email });
  if (!org) throw new Error("Admin not found");

  const match = await bcrypt.compare(password, org.admin.password_hash);
  if (!match) throw new Error("Invalid password");

  const token = jwt.sign(
    {
      admin: email,
      org: org.organization_name,
      collection: org.collection_name
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return { token, org: org.organization_name };
};
//CREATE
exports.createOrg = async ({ organization_name, email, password }) => {
  const exists = await Organization.findOne({ organization_name });
  if (exists) throw new Error("Organization exists");

  const collectionName = sanitize(organization_name);

  const hashed = await bcrypt.hash(password, 10);

  const newOrg = await Organization.create({
    organization_name,
    collection_name: collectionName,
    admin: { email, password_hash: hashed }
  });

  return newOrg;
};
//GET
exports.getOrg = async (name) => {
  return await Organization.findOne({ organization_name: name });
};
//DELETE
exports.deleteOrg = async (name, adminEmail) => {
  const org = await Organization.findOne({ organization_name: name });
  if (!org) throw new Error("Not found");

  if (org.admin.email !== adminEmail) throw new Error("Not authorized");

  const model = getDynamicModel(org.collection_name);
  await model.deleteMany({});

  await Organization.deleteOne({ organization_name: name });

  return true;
};