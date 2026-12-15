const bookings = { locations: [], categories: [], rooms: [], records: [] };
const options = { locations: [], categories: [], rooms: [] };

const BOOKING_KEY = "booking";
let isUpdate = loadUpdate();
// ══════════════════════════════ Transition ══════════════════════════════
function find(list, name) {
    if (!Array.isArray(list) || !name) return null;
    return list.find((item) => item.name.trim().toLowerCase() === name.trim().toLowerCase()) || null;
}

function getCategory(name) {
    const location = find(bookings.locations, name);
    if (!location) return [];
    return bookings.categories.filter((category) => Number(category.lid) === Number(location.lid)).map((category) => category.name).filter(Boolean);
}

function getRooms(lname, cname) {
    const location = find(bookings.locations, lname);
    const category = find(bookings.categories, cname);
    if (!location || !category) return [];
    if (Number(location.lid) !== Number(category.lid)) return [];
    return bookings.rooms.filter((room) => Number(room.cid) === Number(category.cid)).map((room) => room.name).filter(Boolean);
}

function emptyList(list) {
    let empty = list.querySelector("li.empty");
    if (!empty) {
        empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "No matching results";
        list.appendChild(empty);
    }
    return empty;
}

function openList(list) {
    if (list) list.classList.add("open");
}

function closeList(list) {
    if (list) list.classList.remove("open");
}

function filterList(input, items, list, empty) {
    const filter = input.value.toLowerCase().trim();
    let found = false;

    items.forEach(item => {
        const text = item.textContent.toLowerCase().trim();
        const matched = text.includes(filter);
        item.style.display = matched ? "" : "none";
        if (matched) found = true;
    });

    if (empty) empty.style.display = found ? "none" : "";
    openList(list);
}

function selectFromList(input, list, item, e, select) {
    e.preventDefault();
    if (item.classList.contains("empty")) return;
    input.value = item.textContent.trim();
    closeList(list);
    if (typeof select === "function") select(item.textContent.trim());
    focusNext(input);
}

function focusNext(current) {
    const input = current.closest(".input-box");
    if (!input) return;

    const form = input.parentElement;
    const fields = Array.from(form.querySelectorAll(".input-box"));
    const index = fields.indexOf(input);
    if (index === -1) return;

    for (let i = index + 1; i < fields.length; i++) {
        const next = fields[i].querySelector("input[type='text'], input[type='date']");
        if (next && !next.disabled && next.offsetParent !== null) {
            next.focus();
            return;
        }
    }
}

function displayList(items, list, empty) {
    items.forEach((li) => { li.style.display = ""; });
    if (empty) empty.style.display = "none";
    openList(list);
}

function focusWithInput(input, items, list, empty) {
    if (input.value.trim() !== "") filterList(input, items, list, empty);
    else displayList(items, list, empty);
}

function loadUpdate() {
    try {
        const data = sessionStorage.getItem(BOOKING_KEY);
        if (!data) return null;
        return JSON.parse(data);
    } catch { return null; }
}

function clearUpdate() {
    isUpdate = null;
    sessionStorage.removeItem(BOOKING_KEY);
    setUpdate();
}

function setUpdate() {
    const btn = document.querySelector(".book");
    btn.innerHTML = isUpdate
        ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z"/></svg>
           <span>Update</span>`
        : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M17,23V20H14V18h3V15h2v3h3v2H19v3H17ZM5,19V5V19Zm0,2q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5v8.82q-0.45-0.28-0.95-0.45T19,13.1V5H5V19h7q0,0.52 0.08,1.02T12.33,21H5Zm3.71-4.29Q9,16.43 9,16T8.71,15.29T8,15q-0.42,0-0.71,0.29T7,16t0.29,0.71T8,17t0.71-0.29Zm0-4Q9,12.43 9,12T8.71,11.29T8,11q-0.42,0-0.71,0.29T7,12t0.29,0.71T8,13t0.71-0.29Zm0-4Q9,8.42 9,8Q9,7.57 8.71,7.29T8,7Q7.58,7 7.29,7.29T7,8Q7,8.42 7.29,8.71T8,9T8.71,8.71ZM11,13h6V11H11v2Zm0-4h6V7H11V9Zm0,8h1.35q0.2-0.57 0.5-1.08q0.3-0.5 0.7-0.92H11v2Z"/></svg>
           <span>book</span>`;
    btn.classList.toggle("update", Boolean(isUpdate));
}

function setUpSearch(field, options, select) {
    const origin = field.querySelector("input[type='text']");
    const list = field.querySelector(".dropdown-list");
    if (!origin || !list) return;

    origin.setAttribute("autocomplete", "off");

    const input = origin.cloneNode(true);
    origin.replaceWith(input);

    let items = [];
    const empty = emptyList(list);
    empty.style.display = "none";

    function loadOptions(options) {
        list.innerHTML = "";
        options.forEach((option) => {
            const text = option;
            if (!text) return;
            const li = document.createElement("li");
            li.textContent = text;
            li.addEventListener("mousedown", (e) => {
                selectFromList(input, list, li, e, select);
            })
            list.appendChild(li);
        });

        items = Array.from(list.querySelectorAll("li:not(.empty)"));
        list.appendChild(empty);
        empty.style.display = "none";
    }
    loadOptions(options);

    const method = () => {
        if (input.disabled) return;
        focusWithInput(input, items, list, empty)
    };

    input.addEventListener("input", () => {
        if (input.disabled) return;
        filterList(input, items, list, empty);
    });
    input.addEventListener("focus", method);
    input.addEventListener("blur", () => { closeList(list); });
    return { input,
             updateOptions(options) {
                 input.value = "";
                 loadOptions(options);
             },
             setDisabled(disabled, placeholder) {
                 input.disabled = Boolean(disabled);
                 if (disabled) {
                     input.placeholder = placeholder;
                     input.value = "";
                     closeList(list);
                 } else input.placeholder = "";
             }
    };
}

async function loadSearchForm() {
    const location = document.getElementById("location").closest(".input-box");
    const category = document.getElementById("category").closest(".input-box");
    const room = document.getElementById("room").closest(".input-box");

    try {
        const res = await fetch("/api/booking-data");
        const result = await res.json();
        if (!res.ok || !result.ok) return;

        bookings.locations = Array.isArray(result.locations) ? result.locations : [];
        bookings.categories = Array.isArray(result.categories) ? result.categories : [];
        bookings.rooms = Array.isArray(result.rooms) ? result.rooms : [];
        bookings.records = Array.isArray(result.records) ? result.records : [];

        options.locations = bookings.locations.map((location) => location.name).filter(Boolean);
        options.category = [];
        options.rooms = [];

        const locationController = setUpSearch(location, options.locations, updateCategory);
        const categoryController = setUpSearch(category, [], updateRoom);
        const roomController = setUpSearch(room, [], null);

        if (categoryController) categoryController.setDisabled(true, "Select location first.");
        if (roomController) roomController.setDisabled(true, "Select category first.");

        function updateRoom() {
            if (!roomController || !categoryController || !locationController) return;
            const lName = locationController.input.value || "";
            const cName = categoryController.input.value || "";
            const location = find(bookings.locations, lName);
            const category = find(bookings.categories, cName);

            if (!location || !category || Number(location.lid) !== Number(category.lid)) {
                options.rooms = [];
                roomController.updateOptions([]);
                roomController.setDisabled(true, "Select category first.");
                return;
            }

            options.rooms = getRooms(lName, cName);
            roomController.updateOptions(options.rooms);
            roomController.setDisabled(false, options.rooms.length ? "" : "No rooms available");
        }

        function updateCategory() {
            if (!categoryController || !locationController) return;
            const name = locationController.input.value || "";
            const location = find(bookings.locations, name);

            if (!location) {
                options.categories = [];
                categoryController.updateOptions([]);
                categoryController.setDisabled(true, "Select location first.");
                updateRoom();
                return;
            }

            options.categories = getCategory(name);
            categoryController.updateOptions(options.categories);
            categoryController.setDisabled(false, options.categories.length ? "" : "No categories available");
            updateRoom();
        }

        if (locationController) {
            locationController.input.addEventListener("input", updateCategory);
            locationController.input.addEventListener("change", updateCategory);
        }

        if (categoryController) {
            categoryController.input.addEventListener("input", updateRoom);
            categoryController.input.addEventListener("change", updateRoom);
        }

        updateSearch();
    } catch (err) {
        console.error("Loading search form error: ", err);
    }
}

// ══════════════════════════════ Business Logic ══════════════════════════════
function formatDate(date) {
    if (!date) return null;
    const [year, month, day] = date.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function formatDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function isAllowedWeek(day, start, end) {
    if (start <= end) return day >= start && day <= end;
    return day >= start || day <= end;
}

function toMinute(time) {
    if (!time) return null;
    const times = time.split(":").map(Number);
    if (times.length !== 2 || Number.isNaN(times[0]) || Number.isNaN(times[1])) return null;
    return times[0] * 60 + times[1];
}

function toTime(mins) {
    const hour = String(Math.floor(mins / 60)).padStart(2, "0");
    const minute = String(mins % 60).padStart(2, "0");
    return `${hour}:${minute}`;
}

function getRoom(category, name) {
    const rooms = bookings.rooms.filter((room) => Number(room.cid) === category.cid);
    if (!name) return rooms;

    const matched = find(rooms, name);
    return matched ? [matched] : [];
}

function getDateRange(start_date, end_date) {
    const start = formatDate(start_date);
    const end = formatDate(end_date);
    if (!start || !end || start > end) return [];

    const dates = [];
    const pointer = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    while (pointer <= end) {
        dates.push(new Date(pointer.getFullYear(), pointer.getMonth(), pointer.getDate()));
        pointer.setDate(pointer.getDate() + 1);
    }
    return dates;
}

function buildSlots(location, date) {
    const day = date.getDay();
    const allowed = isAllowedWeek(day, location.weekly_start, location.weekly_end);
    if (!allowed) return [];

    const period = location.period === null ? null : Number(location.period);
    const dateStr = formatDateString(date);

    if (!period || period <= 0)  return [{ date: dateStr, label: dateStr, startTime: "00:00", endTime: "23:59", isDay: true }];

    const start = toMinute(location.time_start) ?? 0;
    const end = toMinute(location.time_end) ?? (23 * 60 + 59);
    const slots = [];
    for (let t = start; t + period <= end; t += period) {
        const slotStart = toTime(t);
        const slotEnd = toTime(Math.min(t + period, end));
        if (t >= end) break;
        slots.push({
            date: dateStr,
            label: `${slotStart}-${slotEnd}`,
            startTime: slotStart,
            endTime: slotEnd,
            isDay: false
        });
    }
    return slots;
}

function isUpdated(room, slot) {
    if (!isUpdate) return false;
    if (Number(isUpdate.rid) !== Number(room.rid)) return false;
    if (String(isUpdate.date) !== String(slot.date)) return false;

    const hasPeriod = Boolean(isUpdate.time_start && isUpdate.time_end);
    if (!hasPeriod && slot.isDay) return true;
    if (!hasPeriod) return false;

    return toMinute(isUpdate.time_start) === toMinute(slot.startTime) && toMinute(isUpdate.time_end) === toMinute(slot.endTime);
}

function isBooked(room, slot) {
    return bookings.records.some((booking) => {
        if (Number(booking.rid) !== Number(room.rid)) return false;
        if (booking.date !== slot.date) return false;
        if (isUpdate && Number(booking.bid) === Number(isUpdate.bid)) return false;

        if (slot.isDay) return true;
        const start = toMinute(booking.time_start);
        const end = toMinute(booking.time_end);
        const slotStart = toMinute(slot.startTime);
        const slotEnd = toMinute(slot.endTime);

        if (start === null || end === null || slotStart === null || slotEnd === null) return false;
        return start < slotEnd && end > slotStart;
    });
}

function updateCount(count) {
    const record = document.querySelector(".record-count");
    if (!record) return;
    record.textContent = String(count);
}

function selected(btn) {
    const active = btn.classList.contains("active");
    if (isUpdate) {
        document.querySelectorAll(".slot.active").forEach((selected) => {
            if (selected !== btn) selected.classList.remove("active");
        });
    }
    btn.classList.toggle("active", !active);
}

function setUpTable(location, rooms, dates) {
    const searchTable = document.querySelector(".search-table");

    const hasPeriod = !(location.period === null);
    const slots = dates.flatMap((column) => column.slots.map((slot, index) => ({...slot, isEnd: index === column.slots.length - 1})));

    // error handling: invalid room
    if (rooms.length === 0) {
        updateCount(0);
        searchTable.innerHTML = `<p class="empty-result">No matching rooms found.</p>`;
        return;
    }

    // error handling: invalid date range
    if (slots.length === 0) {
        updateCount(0);
        searchTable.innerHTML = `<p class="empty-result">No available booking in selected date range.</p>`;
        return;
    }

    const table = document.createElement("table");
    table.className = "booking-table";
    const thead = document.createElement("thead");
    const header = document.createElement("tr");
    const corner = document.createElement("th");
    corner.textContent = "ROOM";
    header.appendChild(corner);

    // date header in table
    if (hasPeriod) {
        dates.forEach((column) => {
            if (column.slots.length === 0) return;
            const th = document.createElement("th");
            th.colSpan = column.slots.length;
            th.textContent = column.date;
            th.className = "end"
            header.appendChild(th);
        });
    }
    thead.appendChild(header);

    const tbody = document.createElement("tbody");
    rooms.forEach((room) => {
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        th.textContent = room.name;
        tr.appendChild(th);

        slots.forEach((slot, index) => {
            const td = document.createElement("td");
            if (slot.isEnd && index < slots.length - 1) td.classList.add("end");

            const booked = isBooked(room, slot);
            const updated = !booked && isUpdated(room, slot);

            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = slot.label;
            btn.className = booked ? "slot booked" : updated ? "slot updated" : "slot";
            btn.disabled = booked;
            btn.setAttribute("aria-disabled", booked ? "true" : "false");
            if (!booked) {
                btn.dataset.rid = room.rid;
                btn.dataset.name = room.name;
                btn.dataset.date = slot.date;
                btn.dataset.start = slot.startTime;
                btn.dataset.end = slot.endTime;
                btn.dataset.isDay = String(Boolean(slot.isDay));

                btn.addEventListener("click", () => selected(btn))
            }
            td.appendChild(btn);
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });

    const count = rooms.length * slots.length;
    updateCount(count);

    table.appendChild(thead);
    table.appendChild(tbody);
    searchTable.innerHTML = "";
    searchTable.appendChild(table);
}

function search(e) {
    if (e) e.preventDefault();

    const lname = document.getElementById("location").value || "";
    const cname = document.getElementById("category").value || "";
    const rname = document.getElementById("room").value || "";
    const start = document.getElementById("start-date").value || "";
    const end = document.getElementById("end-date").value || "";

    const location = find(bookings.locations, lname);
    const category = find(bookings.categories, cname);

    if (!location) {
        alert("Invalid location.");
        return;
    }

    if (!category || Number(location.lid) !== Number(category.lid)) {
        alert("Invalid category for the chosen location.");
        return;
    }

    const dateList = getDateRange(start, end);
    if (dateList.length === 0) {
        alert("Please select valid date range.");
        return;
    }

    const data = dateList.map((date) => ({
        date: formatDateString(date),
        slots: buildSlots(location, date)
    }));

    const rooms = getRoom(category, rname);
    setUpTable(location, rooms, data);
}

function updateSearch() {
    if (!isUpdate) return;

    const lname = document.getElementById("location") || "";
    const cname = document.getElementById("category") || "";
    const start = document.getElementById("start-date") || "";
    const end = document.getElementById("end-date") || "";

    lname.value = isUpdate.l_name;
    cname.value = isUpdate.c_name;
    start.value = isUpdate.date;
    end.value = isUpdate.date;

    search();
}

async function submitBooking() {
    const active = [...document.querySelectorAll(".slot.active")];
    if (active.length === 0) {
        alert("Please select at least one booking.");
        return;
    }

    if (isUpdate) {
        const btn = active[0];
        const isDay = btn.dataset.isDay === "true";
        const data = {
            bid: Number(isUpdate.bid),
            rid: Number(btn.dataset.rid),
            date: btn.dataset.date,
            time_start: isDay ? null :(btn.dataset.start || null),
            time_end: isDay ? null : (btn.dataset.end || null)
        };

        try {
            const res = await fetch("/api/record-update", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const result = await res.json();

            if (!res.ok || !result.ok) {
                alert(result.message);
                return;
            }

            const updated = result.record;
            const idx = bookings.records.findIndex((booking) => Number(booking.bid) === Number(updated.bid));
            if (idx !== -1) bookings.records[idx] = { ...bookings.records[idx], ...updated };

            clearUpdate();
            alert("Booking updated!");
            window.location.href = "profile.html";
        } catch (err) {
            console.error("Update booking error: ", err);
        }
        return;
    }

    const items = active.map((btn) => {
        const isDay = btn.dataset.isDay === "true";
        return {
            uid: Number(getUser().uid),
            rid: Number(btn.dataset.rid),
            date: btn.dataset.date,
            time_start: isDay ? null :(btn.dataset.start || null),
            time_end: isDay ? null : (btn.dataset.end || null)
        };
    });

    try {
        const res = await fetch("/api/booking", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items })
        });
        const result = await res.json();

        if (!res.ok || !result.ok) {
            alert(result.message);
            return;
        }

        if (Array.isArray(result.records)) bookings.records.push(...result.records);
        else bookings.records.push(...items);

        active.forEach((btn) => {
            btn.classList.remove("active");
            btn.classList.add("booked");
            btn.disabled = true;
            btn.setAttribute("aria-disabled", true);
        })
        alert("Booking confirmed!");
    } catch (err) {
        console.error("Submit booking error: ", err);
    }
}
// ══════════════════════════════ Listener ══════════════════════════════
setupLoginButton(login, openPopup);
access(openPopup, (user) => { console.log("Current User: ", user); });
console.log("Updating record: ", sessionStorage.getItem(BOOKING_KEY));

document.addEventListener("DOMContentLoaded", async () => {
    setUpdate();
    await loadSearchForm();
});

document.querySelector(".search").addEventListener("click", search);

document.querySelector(".book").addEventListener("click", submitBooking);

