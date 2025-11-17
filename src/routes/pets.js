import { Router } from "express";
import * as pets from "../services/petsService.js";

const router = Router();

// GET /pets?limit=
router.get("/", (req, res) => {
  const limit = Number(req.query.limit ?? 100);
  const data = pets.list(limit);
  res.json(data);
});

// GET /pets/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const pet = pets.getById(id);
  if (!pet) return res.status(404).json({ message: "Not found" });
  res.json(pet);
});

// POST /pets
router.post("/", (req, res) => {
  try {
    const payload = req.body ?? {};
    const created = pets.add(payload);
    return res.status(201).json(created);
  } catch (err) {
    // validation error from service -> 400, otherwise 500
    if (err && err.message && err.message.toLowerCase().includes('invalid')) {
      return res.status(400).json({ message: err.message });
    }
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

// NOTE: POST was previously absent for the failing test
export default router;
