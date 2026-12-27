const events = [
  {
    id: 1,
    title: "Frontend Meetup",
    category: "meetup",
    location: "Hub Hall A",
    capacity: 40,
  },
  {
    id: 2,
    title: "Node.js Workshop",
    category: "workshop",
    location: "Room 204",
    capacity: 25,
  },
  {
    id: 3,
    title: "UI Design Talk",
    category: "talk",
    location: "Main Auditorium",
    capacity: 80,
  },
  {
    id: 4,
    title: "Git Basics Workshop",
    category: "workshop",
    location: "Computer Lab 3",
    capacity: 20,
  },
];

let nextId = 5;

export function getEventById(id) {
  return events.find((item) => item.id === id) || null;
}

export function createEvent({ title, category, location, capacity }) {
  const newEvent = { id: nextId++, title, category, location, capacity };
  events.push(newEvent);
  return newEvent;
}

export function updateEvent(id, { title, category, location, capacity }) {
  const event = getEventById(id);
  if (!event) return null;

  event.title = title;
  event.category = category;
  event.location = location;
  event.capacity = capacity;

  return event;
}

export function deleteEvent(id) {
  const index = events.findIndex((item) => item.id === id);
  if (index === -1) return false;

  events.splice(index, 1);
  return true;
}

export function getAllEvents({ search, limit } = {}) {
  let result = [...events];

  if (search) {
    const text = search.toLowerCase();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(text) ||
        item.location.toLowerCase().includes(text)
    );
  }

  if (limit) {
    result = result.slice(0, limit);
  }

  return result;
}