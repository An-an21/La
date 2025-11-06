const express = require("express");
const router = express.Router();

//router models
const { Player } = require("../models/");

//routes
router.post("/new", async (req, res) => {
  try {
    //add new player
    const player = req.body;
    Player.create(Player);
    await Player.create(Player);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Player data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofPlayer = await Player.findAll();
    res.status(200).json(listofQuestion);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Player data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { username, email, password } = req.body;

    const updatePlayer = await Player.update(
      {
        username: username,
        email: email,
        password: password,
      },
      { where: { id: id } }
    );
  } catch (error) {
    res.status(500).send({
      message: "Data updating error.",
      error,
    });
  }
});

module.exports = router;
