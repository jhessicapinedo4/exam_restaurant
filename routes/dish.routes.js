const express = require("express");
const router = express.Router();
const dishController = require("../controllers/dish.controler");
const upload = require("../middleware/upload");

router.get("/", dishController.findAll);
router.get("/create", dishController.create);
router.post("/create", upload.single("imagen"), dishController.store);
router.get("/edit/:id", dishController.edit);
router.post("/update/:id", upload.single("imagen"), dishController.update);
router.get("/delete/:id", dishController.delete);

module.exports = router;
