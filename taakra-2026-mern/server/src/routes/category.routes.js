import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Category } from "../models/Category.js";
import { categoryCreateSchema } from "../validation/category.validation.js";
import { slugify } from "../lib/slug.js";

const router = Router();

router.get("/", async (_req, res) => {
  const cats = await Category.find().sort({ name: 1 });
  res.json(cats);
});

router.post("/", requireAuth, requireRole("admin"), async (req, res, next) => {
  try {
    const data = categoryCreateSchema.parse(req.body);
    const slug = slugify(data.name);
    const exists = await Category.findOne({ $or: [{ name: data.name }, { slug }] });
    if (exists) return res.status(409).json({ message: "Category already exists" });
    const cat = await Category.create({ name: data.name, slug });
    res.status(201).json(cat);
  } catch (e) { next(e); }
});

router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
