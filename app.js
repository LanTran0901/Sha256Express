const express = require("express");
const path = require("path");
const hashRoutes = require("./routes/hashRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", hashRoutes);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`SHA-256 demo is running at http://localhost:${port}`);
  });
}

module.exports = app;
