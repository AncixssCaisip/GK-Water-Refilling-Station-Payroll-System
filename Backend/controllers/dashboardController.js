import * as dashboardService from "../services/dashboardService.js";
import { sendError } from "../utils/appError.js";

export const fetchDashboard = async (req, res) => {
    try {
        res.status(200).json(await dashboardService.getDashboard());
    } catch (e) {
        sendError(res, e);
    }
};
