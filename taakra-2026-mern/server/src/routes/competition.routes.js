import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { Competition } from "../models/Competition.js";
import { Category } from "../models/Category.js";
import { competitionCreateSchema } from "../validation/competition.validation.js";
import { slugify } from "../lib/slug.js";

const router = Router();

// list with sort/search/filter
// query: q, category, from, to, sort=most|trending|new
router.get("/", async (req, res) => {
  const { q, category, from, to, sort } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (from || to) {
    filter.deadline = {};
    if (from) filter.deadline.$gte = new Date(from);
    if (to) filter.deadline.$lte = new Date(to);
  }
  let cursor = Competition.find(filter).populate("category");

  if (q) {
    cursor = Competition.find({ ...filter, $text: { $search: q } }).populate("category");
  }

  if (sort === "most") cursor = cursor.sort({ registrationCount: -1 });
  else if (sort === "trending") cursor = cursor.sort({ isTrending: -1, createdAt: -1 });
  else cursor = cursor.sort({ createdAt: -1 });

  const items = await cursor.limit(200);
  res.json(items);
});

router.get("/:slug", async (req, res) => {
  const item = await Competition.findOne({ slug: req.params.slug }).populate("category");
  if (!item) return res.status(404).json({ message: "Competition not found" });
  res.json(item);
});

// admin CRUD
router.post("/", requireAuth, requireRole("admin"), async (req, res, next) => {
  try {
    const data = competitionCreateSchema.parse(req.body);
    const category = await Category.findById(data.categoryId);
    if (!category) return res.status(400).json({ message: "Invalid category" });

    const slug = slugify(data.title);
    const exists = await Competition.findOne({ slug });
    if (exists) return res.status(409).json({ message: "Competition already exists" });

    const comp = await Competition.create({
      title: data.title,
      slug,
      description: data.description || "",
      rules: data.rules || "",
      prizes: data.prizes || "",
      startDate: new Date(data.startDate),
      deadline: new Date(data.deadline),
      isTrending: Boolean(data.isTrending),
      category: category._id
    });

    res.status(201).json(comp);
  } catch (e) { next(e); }
});

router.put("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const update = { ...req.body };
  if (update.title) update.slug = slugify(update.title);
  if (update.startDate) update.startDate = new Date(update.startDate);
  if (update.deadline) update.deadline = new Date(update.deadline);
  const comp = await Competition.findByIdAndUpdate(req.params.id, update, { new: true });
  res.json(comp);
});

router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  await Competition.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
