const db = require("../models");
const Dish = db.Dish;
const Restaurant = db.Restaurant;

//lista todo
// En dish.controller.js - exports.findAll
exports.findAll = async (req, res) => {
  try {
    const { restaurantId } = req.query;
    let whereCondition = {};
    
    if (restaurantId) {
      whereCondition.restaurantId = restaurantId;
    }
    
    const dishes = await Dish.findAll({ 
      include: "restaurant",
      where: whereCondition
    });
    
    res.render("dishes/list", { 
      dishes,
      restaurantId: restaurantId || null 
    });
  } catch (error) {
    console.error("Error al obtener los platos:", error);
    res.status(500).send("Error al obtener los platos");
  }
};


//ayuda a crear
exports.create = async (req, res) => {
  const restaurants = await Restaurant.findAll();
  res.render("dishes/create", { restaurants });
};


//validacionmm 
exports.store = async (req, res) => {
  const { nombre, precio, restaurantId } = req.body;
  const imagen = req.file ? req.file.filename : null;

  if (!nombre || !precio || !restaurantId) {
    return res.status(400).send("Todos los campos son obligatorios");
  }

  await Dish.create({ nombre, precio, imagen, restaurantId });
  res.redirect("/dishes");
};


//editar
exports.edit = async (req, res) => {
  const dish = await Dish.findByPk(req.params.id);
  const restaurants = await Restaurant.findAll();
  res.render("dishes/edit", { dish, restaurants });
};

//actualizar
exports.update = async (req, res) => {
  const { nombre, precio, restaurantId } = req.body;
  const imagen = req.file ? req.file.filename : req.body.oldImage;

  await Dish.update({ nombre, precio, imagen, restaurantId }, { where: { id: req.params.id } });
  res.redirect("/dishes");
};


//eliminar
exports.delete = async (req, res) => {
  await Dish.destroy({ where: { id: req.params.id } });
  res.redirect("/dishes");
};
