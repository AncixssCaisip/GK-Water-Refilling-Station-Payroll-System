import * as saleController from '../controllers/saleController.js';
import express from "express";

const saleRoutes = express.Router();

saleRoutes.post('/', saleController.createSales);

export default saleRoutes;
