const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    const Player = sequelize.define("Player", {
        username:{
            type: DataTypes.STRING,
            allownull: false
        },
         email:{
            type: DataTypes.STRING,
            allownull: false
         },
         password: {
            type: DataTypes.STRING,
            allownull: false
         },

    })
    Player.associate = (models) => {
        Player.hasMany(models.Result)
    }
    return Player;
}