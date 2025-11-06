const express = require("express");
const app = express();
const port = 3005;
const db = require(".models");

const playerRouter = required("../routes/player/");
const optionRouter = required("../routes/option/");
const questionRouter = required("../routes/question/");
const resultRouter = required("../routes/result/");

app.use(express.json());

app.use("/api/player", playerRouter);
pp.use("/api/option", optionRouter);
pp.use("/api/question", questionRouter);
pp.use("/api/result", resultRouter);

app.get("/", (req, res) => {
  res.send("Enter");
});

db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`Server Running http://localhost:${PORT}`)
  );
});
