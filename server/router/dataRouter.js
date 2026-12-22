import express, { Router } from "express";
import { dataController } from "../controller/dataController.js";

const router = express.Router();

router.post("/data", dataController);

export default router;
