import { Sequelize, DataTypes } from 'sequelize' 
import { sequelize } from '../config/db.js'



const Payment = sequelize.define(
  "Payment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
          allowNull: false,
      autoIncrement:true
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      validate: {
        min: 0.01,
      },
    },
    method: {
      type: DataTypes.ENUM('card', 'cash', 'transfer'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'successful', 'failed'),
      defaultValue: 'pending',
      allowNull: false,
    },
    references: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },

    {
        tableName: "payments",
      timestamps: true
  },
);

export default Payment;