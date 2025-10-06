const express = require("express");
const router = express.Router();
const restaurantController = require("../controllers/restaurant.controler");


router.get("/", restaurantController.findAll);
router.get("/create", restaurantController.create); // GET - mostrar formulario
router.post("/create", restaurantController.store); // POST - procesar formulario
router.get("/edit/:id", restaurantController.edit);
router.post("/update/:id", restaurantController.update);
router.get("/delete/:id", restaurantController.delete);

module.exports = router;