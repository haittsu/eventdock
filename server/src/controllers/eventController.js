import {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../models/eventModel.js";

export function listEvents(req, res) {
  const { search, limit } = req.query;
  let parsedLimit;

  if (limit !== undefined && limit !== "") {
    parsedLimit = Number(limit);
    if (!Number.isInteger(parsedLimit) || parsedLimit <= 0) {
      return res.status(400).json({
        message: "Query parameter limit must be a positive integer",
      });
    }
  }

  const events = getAllEvents({ search, limit: parsedLimit });
  return res.status(200).json(events);
}

export function getEvent(req, res) {
  const event = getEventById(req.eventId);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.status(200).json(event);
}

export function createEventHandler(req, res) {
  const created = createEvent(req.body);
  return res.status(201).json(created);
}

export function updateEventHandler(req, res) {
  const updated = updateEvent(req.eventId, req.body);

  if (!updated) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.status(200).json(updated);
}

export function deleteEventHandler(req, res) {
  const deleted = deleteEvent(req.eventId);

  if (!deleted) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.status(204).send();
}