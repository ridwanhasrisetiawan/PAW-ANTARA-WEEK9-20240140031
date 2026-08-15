require("dotenv").config();
const bcrypt = require("bcrypt");
const { sequelize, User, Todo } = require("../models");

const SALT_ROUNDS = 10;

async function seedUser(username, plainPassword) {
  let user = await User.findOne({ where: { username } });
  if (user) {
    console.log(`User "${username}" udah ada, skip.`);
    return user;
  }
  const hashed = await bcrypt.hash(plainPassword, SALT_ROUNDS);
  user = await User.create({ username, password: hashed });
  console.log(`User "${username}" berhasil dibuat.`);
  return user;
}

async function seedTodos(user, titles) {
  for (const title of titles) {
    const existing = await Todo.findOne({ where: { title, user_id: user.id } });
    if (existing) continue;
    await Todo.create({ title, user_id: user.id, is_done: false });
  }
  console.log(`Todo dummy untuk "${user.username}" berhasil ditambahkan.`);
}

async function run() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const rizki = await seedUser("rizki", "password123");
    const budi = await seedUser("budi", "password123");

    await seedTodos(rizki, [
      "Belajar Sequelize",
      "Kerjain tugas PAW week 9",
      "Push ke GitHub",
    ]);

    await seedTodos(budi, [
      "Review PR temen",
      "Nonton tutorial Express.js",
    ]);

    console.log("Seeding selesai ✅");
    process.exit(0);
  } catch (err) {
    console.error("Seeding gagal:", err.message);
    process.exit(1);
  }
}

run();
