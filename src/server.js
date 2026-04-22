import express from "express";
import configViewEngine from "./config/viewEngine.js";
import initWebRouters from "./route/web.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

configViewEngine(app);
initWebRouters(app);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("app running on port" + port);
});
