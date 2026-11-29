import * as saleService from "../services/saleService.js";
import { sendError } from "../utils/appError.js";

export const createSales = async (req, res) => {
    try {
        const { item, quantity, price } = req.body;
        const saleId = await saleService.recordSale({ item, quantity, price });
        res.status(200).json({ success: true, message: saleId });
    } catch (e) {
        sendError(res, e);
    }
};
