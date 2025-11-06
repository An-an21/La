const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    const Player = sequelize.define("Result", {
        score:{
            type: DataTypes.int,
            allownull: false
        }
    })
    Result.associate = (models) => {
        Result.hasMany(models.Question)
    }
    return Result
}