const express = require("express");
const router = express.Router();

//router models
const { Question } = require("../models/");

//routes
router.post("/new", async (req, res) => {
  try {
    const question = req.body;
    Question.create(Question);
    await Question.create(Question);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Question data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofQuestion = await Question.findAll();
    res.status(200).json(listofQuestion);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Question data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { question_text, question_type } = req.body;

    const updateQuestion = await Question.update(
      {
        question_text: question_text,
        question_type: question_type,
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
