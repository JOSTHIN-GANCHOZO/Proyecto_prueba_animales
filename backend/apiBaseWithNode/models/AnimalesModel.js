import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const AnimalesModel = sequelize.define("animales",{
    id:{
        autoIncrement:true,
        primaryKey:true,
        type: DataTypes.INTEGER,
    },
    nombre:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    peso: {
        type: DataTypes.DOUBLE,
        defaultValue: true,
      },
    fecha_registro:{
      type:DataTypes.DATE,
      defaultValue:Date.now,
    },
    estado: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },     
},
{
    timestamps:false
}
)
