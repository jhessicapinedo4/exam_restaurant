const Sequelize = require("sequelize");
const sequelize = require("../config/db.config");

const Restaurant = require("./restaurant.model")(sequelize, Sequelize.DataTypes);
const Dish = require("./dish.model")(sequelize, Sequelize.DataTypes);

// Relaciones
Restaurant.hasMany(Dish, { foreignKey: "restaurantId", as: "dishes" });
Dish.belongsTo(Restaurant, { foreignKey: "restaurantId", as: "restaurant" });

const db = { Sequelize, sequelize, Restaurant, Dish };
module.exports = db;
