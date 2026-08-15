const sequelize = require("../config/database");
const User = require("./user.model");
const Todo = require("./todo.model");

// Relasi: 1 User punya banyak Todo
User.hasMany(Todo, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
});
Todo.belongsTo(User, {
  foreignKey: "user_id",
});

module.exports = {
  sequelize,
  User,
  Todo,
};
