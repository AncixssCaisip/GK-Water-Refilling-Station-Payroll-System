import * as settingsController from '../controllers/settingsController.js';
import express from "express";

const settingsRoutes = express.Router();

settingsRoutes.get('/', settingsController.fetchSettings);
settingsRoutes.get('/account', settingsController.fetchAccount);
settingsRoutes.put('/account', settingsController.editAccount);
settingsRoutes.put('/payroll', settingsController.editPayroll);
settingsRoutes.put('/attendance', settingsController.editAttendance);
settingsRoutes.get('/backup', settingsController.fetchBackup);
settingsRoutes.post('/restore', settingsController.restoreBackup);

export default settingsRoutes;
