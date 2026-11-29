import { hashPassword } from '../utils/password.js';
import * as settingsModel from '../models/settingsModel.js';
import * as userModel from '../models/userModel.js';
import * as backupModel from '../models/backupModel.js';
import { AppError } from '../utils/appError.js';

// The one built-in owner account (same as the original system). Change it in Settings > Manage account.
export const ensureOwner = async () => {
    if (await userModel.findOwner()) return;
    await userModel.insert({ name: 'Owner', username: 'gkowner', password_hash: hashPassword('GK-Owner#2026') });
};

export const getAccount = async () => {
    const owner = await userModel.findOwner();
    return { name: owner.name, username: owner.username };
};

export const updateAccount = async ({ name, username, password }) => {
    const owner = await userModel.findOwner();
    const newName = (name || '').trim(), newUser = (username || '').trim().toLowerCase();
    if (!newName || !newUser) throw new AppError('Name and username are required.');
    const taken = await userModel.findByUsername(newUser);
    if (taken && taken.id !== owner.id) throw new AppError('That username is taken.');
    if (password && password.length < 6) throw new AppError('Use a password of at least 6 characters.');
    await userModel.update({ id: owner.id, name: newName, username: newUser, password_hash: password ? hashPassword(password) : owner.password_hash });
    return { name: newName, username: newUser };
};

// ----- payroll and attendance settings
export const getSettings = async () => {
    const s = await settingsModel.fetchAll();
    return {
        workdays:             Number(s.workdays)             || 26,
        hours:                Number(s.hours)                || 8,
        start_time:           (s.start_time || '08:00').slice(0, 5),
        total_deduction:      Number(s.total_deduction)      || 0,
        commission_per_gallon: Number(s.commission_per_gallon) || 5,
    };
};

export const updatePayrollSettings = async ({ workdays, commission_per_gallon }) => {
    if (!(Number(workdays) > 0)) throw new AppError('Enter a number above zero for working days.')
    if (commission_per_gallon !== undefined && Number(commission_per_gallon) < 0)
        throw new AppError('Commission per gallon cannot be less than zero.')
    await settingsModel.save('workdays', Number(workdays))
    if (commission_per_gallon !== undefined) {
        await settingsModel.save('commission_per_gallon', Number(commission_per_gallon))
    }
};

export const updateAttendanceSettings = async ({ start_time, hours }) => {
    if (!start_time || !(Number(hours) > 0)) throw new AppError('Enter a start time and hours above zero.');
    await settingsModel.save('start_time', start_time);
    await settingsModel.save('hours', Number(hours));
};

// ----- backup / restore
export const backup = () => backupModel.exportAll();

export const restore = async (data) => {
    const lists = ['employees', 'attendance', 'sales', 'notifications', 'settings'];
    if (!data || !lists.every((k) => Array.isArray(data[k]))) throw new AppError("That isn't a valid backup. Paste the full text.");
    try {
        await backupModel.restoreAll(data);
    } catch (e) {
        console.log(e);
        throw new AppError("That backup could not be restored. Nothing was changed.");
    }
};
