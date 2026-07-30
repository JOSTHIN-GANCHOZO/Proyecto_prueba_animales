import { Router } from "express";
import {
  getAnimales,
  getAnimal,
  createAnimal,
  updateAnimal,
  deleteAnimal,
} from "../controller/AnimalesController.js";

const routerAnimales = Router();

routerAnimales.get("/animales", getAnimales);
routerAnimales.get("/animales/:id", getAnimal);
routerAnimales.post("/animales", createAnimal);
routerAnimales.put("/animales/:id", updateAnimal);
routerAnimales.delete("/animales/:id", deleteAnimal);

export default routerAnimales;