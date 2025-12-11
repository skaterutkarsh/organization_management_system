const orgService = require("../services/orgService");

exports.updateOrg = async (req, res) => {
  try {
    const result = await orgService.updateOrganizationFully(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.createOrg = async (req, res) => {
  try {
    const org = await orgService.createOrg(req.body);
    res.json(org);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getOrg = async (req, res) => {
  try {
    const org = await orgService.getOrg(req.query.organization_name);
    res.json(org);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.deleteOrg = async (req, res) => {
  try {
    await orgService.deleteOrg(req.body.organization_name, req.admin.admin);
    res.json({ message: "Organization deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const token = await orgService.login(req.body.email, req.body.password);
    res.json(token);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};