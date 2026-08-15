require("dotenv").config();
const path = require("path");
const express = require("express");
const session = require("express-session");
const { sequelize } = require("./models");

const authRoutes = require("./routes/auth.routes");
const todoRoutes = require("./routes/todo.routes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret-default",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 hari
      httpOnly: true,
    },
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// ---- Halaman (view) ----
app.get("/", (req, res) => {
  res.redirect(req.session.userId ? "/todos" : "/login");
});

app.get("/login", (req, res) => {
  if (req.session.userId) return res.redirect("/todos");
  res.render("auth/login");
});

app.get("/todos", (req, res) => {
  if (!req.session.userId) return res.redirect("/login");
  res.render("todos/index", { username: req.session.username });
});

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Koneksi database berhasil");

    // sync model ke db (bikin tabel kalo belum ada)
    await sequelize.sync();
    console.log("Sync model selesai");

    app.listen(PORT, () => {
      console.log(`Server jalan di http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Gagal konek ke database:", err.message);
  }
}

start();
