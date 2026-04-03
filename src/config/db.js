import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const dialect = process.env.DB_DIALECT || "mysql";

const sequelizeOptions = dialect === "sqlite" ? {
  dialect: "sqlite",
  storage: process.env.DB_STORAGE || "./database.sqlite",
  logging: false
} : {
  host: process.env.DB_HOST || "127.0.0.1",
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  dialect: "mysql",
  logging: false
};

const sequelize = dialect === "sqlite"
  ? new Sequelize({ ...sequelizeOptions })
  : new Sequelize(
      process.env.DB_NAME || "test",
      process.env.DB_USER || "root",
      process.env.DB_PASSWORD || "",
      sequelizeOptions
    );

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
    return sequelize;
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    throw error;
  }
};

export default sequelize