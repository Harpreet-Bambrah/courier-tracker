"use strict";

const steps = ["Booked", "Picked up", "In transit", "Out for delivery", "Delivered"];
const shipments = {
  "CT-1042": {
    origin: "Ludhiana", destination: "Muktsar", state: "In transit",
    times: ["7 Dec, 09:10", "7 Dec, 12:40", "8 Dec, 06:25"],
  },
  "CT-1043": {
    origin: "Chandigarh", destination: "Bathinda", state: "Delayed",
    times: ["7 Dec, 08:30", "7 Dec, 15:15", "8 Dec, 05:45"],
    update: "A replacement vehicle is being arranged. Next update expected 9 Dec at 10:00 IST.",
  },
  "CT-1044": {
    origin: "Amritsar", destination: "Ferozepur", state: "Delivered",
    times: ["6 Dec, 10:00", "6 Dec, 14:50", "7 Dec, 04:30", "7 Dec, 09:00", "7 Dec, 13:10"],
  },
};

const field = document.querySelector("#tracking");
const notice = document.querySelector("#notice");
const result = document.querySelector("#result");
const timeline = document.querySelector("#timeline");
const badge = document.querySelector("#badge");
const update = document.querySelector("#update");

function track() {
  const id = field.value.trim().toUpperCase();
  const shipment = Object.hasOwn(shipments, id) ? shipments[id] : null;
  result.hidden = !shipment;
  if (!shipment) {
    notice.textContent = id ? "Tracking number not found. Try an example above." : "Enter a tracking number.";
    return;
  }

  document.querySelector("#parcel").textContent = "Parcel " + id;
  document.querySelector("#route").textContent = shipment.origin + " → " + shipment.destination + " · All times IST";
  badge.textContent = shipment.state;
  badge.dataset.state = shipment.state;
  update.textContent = shipment.update ?? "";
  update.hidden = !shipment.update;
  timeline.replaceChildren();

  steps.forEach((step, index) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const detail = document.createElement("span");
    const time = shipment.times[index];
    const current = index === shipment.times.length - 1 && shipment.state !== "Delivered";
    title.textContent = step;
    detail.textContent = time ? (current ? "Current · " : "Complete · ") + time : "Upcoming";
    if (current) item.setAttribute("aria-current", "step");
    item.append(title, detail);
    timeline.append(item);
  });
  notice.textContent = "Tracking result for " + id + " · " + shipment.state;
}

document.querySelector("#lookup").addEventListener("submit", (event) => {
  event.preventDefault();
  track();
});

for (const id of Object.keys(shipments)) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = id;
  button.addEventListener("click", () => {
    field.value = id;
    track();
  });
  document.querySelector("#samples").append(button);
}
field.value = "CT-1042";
track();
