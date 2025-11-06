const express = require("express");
const router = express.Router();

//router models
const { Option } = require("../models/");

//routes
router.post("/new", async (req, res) => {
  try {
    const option = req.body;
    Option.create(Option);
    await Option.create(Option);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while choosing Option data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofOption = await Option.findAll();
    res.status(200).json(listofOption);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while choosing Option data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { option_text, is_correct } = req.body;

    const updateOption = await Option.update(
      {
        option_text: option_text,
        is_correct: is_correct,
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
