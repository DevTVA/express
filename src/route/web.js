import express from "express";
import homeControllers from "../controllers/homeControllers.js";
const router = express.Router();

const initWebRouters = (app) => {
  app.get("/", homeControllers.getHomePage);
  app.get("/about", homeControllers.getAbout);
  return app.use("/", router);
};

export default initWebRouters;
