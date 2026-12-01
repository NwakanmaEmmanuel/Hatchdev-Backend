import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("hatchdev-4", "postgres", "MyPostgres123", {
  host: "localhost",
  dialect: "postgres",
  port: 5432,
});
