import * as employeeModel from '../models/employeeModel.js';
import * as attendanceModel from '../models/attendanceModel.js';
import * as saleModel from '../models/saleModel.js';
import * as notificationModel from '../models/notificationModel.js';
import { getSettings } from './settingsService.js';
import { today } from '../utils/dateTime.js';

export const getDashboard = async () => {
    const days = [...Array(5)].map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - 4 + i);
        return d.toLocaleDateString('en-CA');
    });
    const counts = await attendanceModel.presentCounts(days[0], days[4]);
    const last5 = days.map((date) => ({ date, total: counts.find((c) => c.date === date)?.total || 0 }));
    const { total_deduction } = await getSettings();

    return {
        totalEmployees: (await employeeModel.fetch()).length,
        presentToday: last5[4].total,
        monthSales: await saleModel.monthTotal(today().slice(0, 7)),
        totalDeduction: total_deduction,
        last5,
        notes: await notificationModel.fetchRecent(8),
    };
};
