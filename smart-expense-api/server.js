import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SmartExpense MySQL API running ✅");
});

// GET transactions
app.get("/api/transactions", async (req, res) => {
  const data = await prisma.transaction.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(data);
});

// POST transaction
app.post("/api/transactions", async (req, res) => {
  try {
    const { type, title, amount, date, category } = req.body;

    if (!type || !title || !amount || !date || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const txn = await prisma.transaction.create({
      data: {
        type,
        title: title.trim(),
        amount: Number(amount),
        date,
        category,
      },
    });

    res.status(201).json(txn);
  } catch (err) {
    console.log("POST ERROR:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// DELETE transaction
app.delete("/api/transactions/:id", async (req, res) => {
  await prisma.transaction.delete({
    where: { id: Number(req.params.id) },
  });
  res.json({ success: true });
});

app.listen(5001, () => {
  console.log("API running on http://localhost:5001");
});