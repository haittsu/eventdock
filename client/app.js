const errorBanner = document.getElementById("error-banner");
const eventForm = document.getElementById("event-form");
const formTitle = document.getElementById("form-title");
const eventIdInput = document.getElementById("event-id");
const titleInput = document.getElementById("title");
const categoryInput = document.getElementById("category");
const locationInput = document.getElementById("location");
const capacityInput = document.getElementById("capacity");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");

const filterForm = document.getElementById("filter-form");
const searchInput = document.getElementById("search-input");
const limitInput = document.getElementById("limit-input");
const resetFilterBtn = document.getElementById("reset-filter-btn");

const lookupForm = document.getElementById("lookup-form");
const lookupIdInput = document.getElementById("lookup-id-input");
const lookupResult = document.getElementById("lookup-result");

const eventsList = document.getElementById("events-list");

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.classList.remove("hidden");
}

function clearError() {
  errorBanner.textContent = "";
  errorBanner.classList.add("hidden");
}

function hideLookupResult() {
  lookupResult.textContent = "";
  lookupResult.classList.add("hidden");
}

function resetForm() {
  eventForm.reset();
  eventIdInput.value = "";
  formTitle.textContent = "Create Event";
  submitBtn.textContent = "Create";
  cancelBtn.classList.add("hidden");
}

function fillFormForEdit(event) {
  eventIdInput.value = String(event.id);
  titleInput.value = event.title;
  categoryInput.value = event.category;
  locationInput.value = event.location;
  capacityInput.value = String(event.capacity);
  formTitle.textContent = `Edit Event #${event.id}`;
  submitBtn.textContent = "Save Changes";
  cancelBtn.classList.remove("hidden");
  clearError();
}

function renderEvents(events) {
  eventsList.innerHTML = "";

  if (events.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No events found.";
    eventsList.appendChild(empty);
    return;
  }

  for (const event of events) {
    const item = document.createElement("article");
    item.className = "event-item";

    const info = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = event.title;

    const meta = document.createElement("p");
    meta.className = "event-meta";
    meta.textContent = `ID: ${event.id} • ${event.category} • ${event.location} • Capacity: ${event.capacity}`;

    info.append(heading, meta);

    const actions = document.createElement("div");
    actions.className = "event-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => fillFormForEdit(event));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => handleDelete(event.id));

    actions.append(editBtn, deleteBtn);
    item.append(info, actions);
    eventsList.appendChild(item);
  }
}

async function loadEvents() {
  clearError();
  const params = new URLSearchParams();

  if (searchInput.value.trim()) {
    params.set("search", searchInput.value.trim());
  }
  if (limitInput.value.trim()) {
    params.set("limit", limitInput.value.trim());
  }

  const query = params.toString();
  const url = query ? `/api/events?${query}` : "/api/events";

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      showError(data.message || "Failed to load events");
      return;
    }

    renderEvents(data);
  } catch {
    showError("Network error while loading events");
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();
  clearError();

  const rawCapacity = capacityInput.value.trim();
  const payload = {
    title: titleInput.value,
    category: categoryInput.value,
    location: locationInput.value,
    capacity: rawCapacity === "" ? "" : Number(rawCapacity),
  };

  const id = eventIdInput.value.trim();
  const isEditing = id !== "";
  const url = isEditing ? `/api/events/${id}` : "/api/events";
  const method = isEditing ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      showError(data.message || "Failed to save event");
      return;
    }

    resetForm();
    await loadEvents();
  } catch {
    showError("Network error while saving event");
  }
}

async function handleDelete(id) {
  clearError();

  try {
    const res = await fetch(`/api/events/${id}`, { method: "DELETE" });

    if (res.status === 204) {
      if (eventIdInput.value === String(id)) {
        resetForm();
      }
      if (lookupIdInput.value.trim() === String(id)) {
        hideLookupResult();
      }
      await loadEvents();
      return;
    }

    const data = await res.json();
    showError(data.message || "Failed to delete event");
  } catch {
    showError("Network error while deleting event");
  }
}

async function handleLookup(e) {
  e.preventDefault();
  clearError();
  hideLookupResult();

  const id = lookupIdInput.value.trim();

  try {
    const res = await fetch(`/api/events/${encodeURIComponent(id)}`);
    const data = await res.json();

    if (!res.ok) {
      showError(data.message || "Event lookup failed");
      return;
    }

    lookupResult.textContent = `#${data.id} — ${data.title} (${data.category}, ${data.location}, cap: ${data.capacity})`;
    lookupResult.classList.remove("hidden");
  } catch {
    showError("Network error during lookup");
  }
}

eventForm.addEventListener("submit", handleFormSubmit);
cancelBtn.addEventListener("click", resetForm);

filterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loadEvents();
});

resetFilterBtn.addEventListener("click", () => {
  searchInput.value = "";
  limitInput.value = "";
  loadEvents();
});

lookupForm.addEventListener("submit", handleLookup);

loadEvents();