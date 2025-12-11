const express = require("express");
const router = express.Router();
const controller = require("../controllers/orgController");
const auth = require("../middleware/auth");

router.post("/org/create", controller.createOrg);
router.get("/org/get", controller.getOrg);
router.put("/org/update", auth, controller.updateOrg);
router.delete("/org/delete", auth, controller.deleteOrg);
router.post("/admin/login", controller.login);

module.exports = router;