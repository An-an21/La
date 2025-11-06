const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    const Player = sequelize.define("Question", {
        question_text:{
            type: DataTypes.STRING,
            allownull: false
        },
         question_type:{
            type: DataTypes.STRING,
            allownull: false
         }

    })
    Question.associate = (models) => {
        Question.hasMany(models.Result)
        Question.hasMany(models.Options)
    }
    return Question;
}