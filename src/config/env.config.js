import dotenv from "dotenv";
dotenv.config();

const requiredVars = ["PORT", "NODE_ENV"];

requiredVars.forEach(v => {
  if (!process.env[v]) {
    console.error(`Falta la variable de entorno: ${v}`);
    process.exit(1);
  }
});

export const config = {
  port: process.env.PORT,
  env: process.env.NODE_ENV
};