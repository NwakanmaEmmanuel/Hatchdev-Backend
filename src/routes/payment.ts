import express, { Request, Response } from 'express'
import { firstMiddleware, secondMiddleware } from '../middlewares/index.js';
import Payment from '../models/payment.js';

const router = express.Router();



router.get("/payments", async (req: Request, res: Response) => {

    const payments = await Payment.findAll();

  res.status(200).json({ message: "Payments retrieved successfully", data: payments });
});

router.get("/payment/:id", async (req: Request, res: Response) => {
    const id = req.params.id;

    const payment = await Payment.findByPk(id);

    if (!payment) {
        return res.status(404).json({ message: "Payment not found" });
    }

    res.status(200).json({ message: "Payment retrieved successfully", data: payment });
});

router.post("/payment", async (req: Request, res: Response) => {
    const { amount, method, references } = req.body;

    const payment = await Payment.create({ amount, method, references });

    res.status(201).json({ message: "Payment created successfully", data: payment });
});

router.patch("/payment/:id", async (req: Request, res: Response) => {
    const id = req.params.id;
    const { amount, method, status, references } = req.body;

    const payment = await Payment.findByPk(id);

    if (!payment) {
        return res.status(404).json({ message: "Payment not found" });
    }

    await payment.update({ amount, method, status, references });

    res.status(200).json({ message: "Payment updated successfully", data: payment });
});

router.delete("/payment/:id", async (req: Request, res: Response) => {
    const id = req.params.id;

    const payment = await Payment.findByPk(id);

    if (!payment) {
        return res.status(404).json({ message: "Payment not found" });
    }

    await payment.destroy();

    res.status(200).json({ message: "Payment deleted successfully" });
});



export default router