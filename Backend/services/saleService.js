import * as saleModel from '../models/saleModel.js';
import * as notificationModel from '../models/notificationModel.js';
import { AppError } from '../utils/appError.js';
import { today, peso } from '../utils/dateTime.js';

export const recordSale = async ({ item, quantity, price }) => {
    const qty = parseFloat(quantity) || 0, each = parseFloat(price) || 0, amount = qty * each;
    if (!item) throw new AppError('Choose an item.');
    if (!(amount > 0)) throw new AppError('Enter a quantity and price above zero.');
    const id = await saleModel.insert({ date: today(), item, quantity: qty, price: each, amount });
    await notificationModel.insert(`Sale: ${qty} × ${item} = ${peso(amount)}`);
    return id;
};
