const express = require("express");

module.exports = (paymentRepository) => {
    const router = express.Router();

    router.get("/", async (req, res) => {
        try {
            const payments = await paymentRepository.findAll();
            res.json(payments);
        } catch (err) {
            res.status(500).json({ error: "failed to fetch payments" });
        }
    });

    router.get("/:id", async (req, res) => {
        try {
            const payment = await paymentRepository.findById(req.params.id);
            if (!payment) {
                return res.status(404).json({ error: "payment not found" });
            }
            res.json(payment);
        } catch (err) {
            res.status(500).json({ error: "failed to fetch payment" });
        }
    });

    router.post("/", async (req, res) => {
        try {
            await paymentRepository.create(req.body);
            res.status(201).json({ message: "payment created" });
        } catch (err) {
            res.status(500).json({ error: "failed to create payment" });
        }
    });

    router.put("/:id", async (req, res) => {
        try {
            await paymentRepository.update(req.params.id, req.body);
            res.json({ message: "payment updated" });
        } catch (err) {
            res.status(500).json({ error: "failed to update payment" });
        }
    });

    router.delete("/:id", async (req, res) => {
        try {
            await paymentRepository.delete(req.params.id);
            res.json({ message: "payment deleted" });
        } catch (err) {
            res.status(500).json({ error: "failed to delete payment" });
        }
    });

    return router;
};
