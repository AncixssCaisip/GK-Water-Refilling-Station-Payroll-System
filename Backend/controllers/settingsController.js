import * as settingsService from "../services/settingsService.js";
import { sendError } from "../utils/appError.js";

// small helper so every handler follows the same try / catch pattern
const handle = (work) => async (req, res) => {
    try {
        res.status(200).json(await work(req));
    } catch (e) {
        sendError(res, e);
    }
};

export const fetchSettings = handle(() => settingsService.getSettings());
export const fetchAccount = handle(() => settingsService.getAccount());
export const editAccount = handle((req) => settingsService.updateAccount(req.body));
export const editPayroll = handle(async (req) => ({ success: true, message: await settingsService.updatePayrollSettings(req.body) }));
export const editAttendance = handle(async (req) => ({ success: true, message: await settingsService.updateAttendanceSettings(req.body) }));
export const fetchBackup = handle(() => settingsService.backup());
export const restoreBackup = handle(async (req) => ({ success: true, message: await settingsService.restore(req.body) }));
