import * as dashboardController from '../controllers/dashboardController.js';
import express from "express";

const dashboardRoutes = express.Router();

dashboardRoutes.get('/', dashboardController.fetchDashboard);

export default dashboardRoutes;
