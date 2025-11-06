const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define("Option", {
    option_text: {
      type: DataTypes.STRING,
      allownull: false,
    },
    is_correct: {
      type: DataTypes.BOOLEAN,
      allownull: false,
    },
  });

     Option.associate = (models) => {
        Option.hasMany(models.Question)
    }
  return Option;
};
