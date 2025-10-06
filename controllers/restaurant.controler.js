const db = require("../models");
const Restaurant = db.Restaurant;

// Listar todos los restaurantes
exports.findAll = async (req, res) => {
  try {
    const restaurants = await Restaurant.findAll();
    res.render("restaurants/list", { restaurants });
  } catch (error) {
    console.error("Error al obtener los restaurantes:", error);
    res.status(500).send("Error al obtener los restaurantes");
  }
};

// Mostrar formulario de creación (GET)
exports.create = async (req, res) => {
  res.render("restaurants/create");
};

// Procesar creación de restaurante (POST)
exports.store = async (req, res) => {
  try {
    const { nombre, direccion, telefono, categoria } = req.body;
    
    if (!nombre || !direccion) {
      return res.status(400).send("Nombre y dirección son obligatorios");
    }
    
    await Restaurant.create({ nombre, direccion, telefono, categoria });
    res.redirect("/restaurants");
  } catch (error) {
    console.error("Error al crear el restaurante:", error);
    res.status(500).send("Error al crear el restaurante");
  }
};

// Mostrar formulario de edición
exports.edit = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByPk(req.params.id);
    if (!restaurant) {
      return res.status(404).send("Restaurante no encontrado");
    }
    res.render("restaurants/edit", { restaurant });
  } catch (error) {
    console.error("Error al obtener el restaurante para editar:", error);
    res.status(500).send("Error al obtener el restaurante para editar");
  }
};

// Procesar actualización de restaurante
exports.update = async (req, res) => {
  try {
    const { nombre, direccion, telefono, categoria } = req.body;
    
    const [updated] = await Restaurant.update(
      { nombre, direccion, telefono, categoria }, 
      { where: { id: req.params.id } }
    );
    
    if (updated) {
      res.redirect("/restaurants");
    } else {
      res.status(404).send("Restaurante no encontrado");
    }
  } catch (error) {
    console.error("Error al actualizar el restaurante:", error);
    res.status(500).send("Error al actualizar el restaurante");
  }
};

// Eliminar restaurante
exports.delete = async (req, res) => {
  try {
    const deleted = await Restaurant.destroy({
      where: { id: req.params.id },
    });
    if (deleted) {
      res.redirect("/restaurants");
    } else {
      res.status(404).send("Restaurante no encontrado");
    }
  } catch (error) {
    console.error("Error al eliminar el restaurante:", error);
    res.status(500).send("Error al eliminar el restaurante");
  }
};