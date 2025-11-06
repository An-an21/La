const express = require("express");
const router = express.Router();

//router models
const { Result } = require("../models/");

//routes
router.post("/new", async (req, res) => {
  try {
    const result = req.body;
    Result.create(Result);
    await Result.create(Result);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Result data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofResult = await Result.findAll();
    res.status(200).json(listofResult);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Result data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { score } = req.body;

    const updateResult = await Result.update(
      {
        score: score,
      },
      { where: { id: id } }
    );
  } catch (error) {
    res.status(500).send({
      message: "Data updating error",
      error,
    });
  }
});

module.exports = router;
