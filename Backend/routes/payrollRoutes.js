import * as payrollController from '../controllers/payrollController.js'
import express from 'express'

const payrollRoutes = express.Router()

payrollRoutes.post('/calculate',          payrollController.calculatePayroll)
payrollRoutes.put('/approve/:id',         payrollController.approvePayroll)
payrollRoutes.get('/history',             payrollController.getPayrollHistory)
payrollRoutes.get('/period/:id',          payrollController.getPayrollPeriod)
payrollRoutes.post('/cash-advance',       payrollController.addCashAdvance)

export default payrollRoutes
