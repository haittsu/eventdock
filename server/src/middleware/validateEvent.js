export function validateEvent(req, res, next) {
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({ message: "Request body is required" });
  }

  const { title, category, location, capacity } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ message: "Title must be a non-empty string" });
  }

  if (typeof category !== "string" || category.trim() === "") {
    return res.status(400).json({ message: "Category must be a non-empty string" });
  }

  if (typeof location !== "string" || location.trim() === "") {
    return res.status(400).json({ message: "Location must be a non-empty string" });
  }

  if (!Number.isInteger(capacity) || capacity <= 0) {
    return res.status(400).json({ message: "Capacity must be a positive integer" });
  }

  req.body = {
    title: title.trim(),
    category: category.trim(),
    location: location.trim(),
    capacity,
  };
  next();
}