const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const app = express();

/* ================= DATABASE ================= */
mongoose
  .connect("mongodb://127.0.0.1:27017/labexam")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* ================= MIDDLEWARE ================= */
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

/* ================= SESSION ================= */
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: "mongodb://127.0.0.1:27017/labexam",
    }),
    cookie: {
      maxAge: 1000 * 60 * 60, // 1 hour
    },
  }),
);

/* ================= GLOBAL USER ================= */
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

/* ================= ROUTES ================= */
app.use("/", require("./routes/authRoutes"));
app.use("/courses", require("./routes/courseRoutes"));

/* ================= SERVER ================= */
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
