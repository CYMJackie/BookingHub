// fields in profile form
const form = document.getElementById("profile");
const name = document.getElementById("profile-name");
const password = document.getElementById("profile-password");
const role = document.getElementById("profile-role");
const edit = document.getElementById("profile-edit");

// bookings list + count
const record = document.getElementById("record-list");
const history = document.getElementById("history-list");
const recordCount = document.getElementById("record-count");
const historyCount = document.getElementById("history-count");
const clearAllBtn = document.querySelector(".history-delete");

const BOOKING_KEY = "booking";
let bookings = null;

let currentUser = null;
let isEdit = false;

const EDIT_HTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z"/></svg>
                        <span>Edit</span>`;
const SAVE_HTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H17l4,4v5.3q-0.47-0.2-0.99-0.26T19,12.05V7.82L16.18,5H5V19h6v0.1V21H5ZM5,5V7.82v4.22q0,0.08 0,0.31t0,0.61V19V5Zm8,18V19.93l5.53-5.5q0.22-0.22 0.5-0.32T19.58,14q0.3,0 0.57,0.11q0.27,0.11 0.5,0.34l0.93,0.93q0.2,0.22 0.31,0.5T22,16.43t-0.1,0.56q-0.1,0.29-0.32,0.51L16.08,23H13Zm7.5-6.57L19.58,15.5l0.92,0.93Zm-6,5.07h0.95l3.03-3.05l-0.45-0.47l-0.48-0.45L14.5,20.55V21.5Zm3.53-3.52l-0.48-0.45l0.93,0.93l-0.45-0.47ZM6,10h9V6H6v4Zm6,8q0.03,0 0.05,0t0.05,0L15,15.13q0-0.05 0-0.06T15,15q0-1.25-0.88-2.13T12,12T9.88,12.88T9,15t0.88,2.13T12,18Z"/></svg>
                        <span>Save</span>`;
const HISTORY_ADD_HTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M17,23V20H14V18h3V15h2v3h3v2H19v3H17ZM5,19V5V19Zm0,2q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5v8.82q-0.45-0.28-0.95-0.45T19,13.1V5H5V19h7q0,0.52 0.08,1.02T12.33,21H5Zm3.71-4.29Q9,16.43 9,16T8.71,15.29T8,15q-0.42,0-0.71,0.29T7,16t0.29,0.71T8,17t0.71-0.29Zm0-4Q9,12.43 9,12T8.71,11.29T8,11q-0.42,0-0.71,0.29T7,12t0.29,0.71T8,13t0.71-0.29Zm0-4Q9,8.42 9,8Q9,7.57 8.71,7.29T8,7Q7.58,7 7.29,7.29T7,8Q7,8.42 7.29,8.71T8,9T8.71,8.71ZM11,13h6V11H11v2Zm0-4h6V7H11V9Zm0,8h1.35q0.2-0.57 0.5-1.08q0.3-0.5 0.7-0.92H11v2Z"/></svg>`;

// ══════════════════════════════ Transition ══════════════════════════════
// return date in 3 values
function formatDate(date) {
    if (!date) return { year: "----", month: "--", day: "--" };
    const parts = String(date).split("-");
    const month = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const index = Number(parts[1] - 1);
    return {year: parts[0], month: month[index], day: parts[2]};
}

// return combined datetime
function formatDateTime(date, time) {
    if (!date) return null;
    date = String(date).trim();
    time = time ? String(time).trim() : "23:59";
    const datetime = new Date(`${date}T${time}`);
    return Number.isNaN(datetime.getTime()) ? null : datetime;
}

// check whether the time of booking is upcoming or outdated
function isHistory(booking, now = new Date()) {
    const target = formatDateTime(booking.date, booking.time_end);
    if (!target) return false;
    return target < now;
}

// load user information
function loadUser(user) {
    // load user profiles in the page
    name.placeholder = user.name;
    password.placeholder = "••••••••";
    role.textContent = user.role === 1 ? "Admin" : "User";
}

// create booking article
function createBooking(booking) {
    const { year, month, day } = formatDate(booking.date);
    const location = [booking.l_name, booking.c_name].join(" | ");
    const room = booking.r_name;
    const time = booking.time_start && booking.time_end ? `${booking.time_start} - ${booking.time_end}` : "N/A";

    const card = document.createElement("article");
    card.className = "record";
    card.dataset.bid = booking.bid;
    card.innerHTML = `
        <div class="booking-date">
            <span class="month">${month}</span>
            <strong>${day}</strong>
            <span>${year}</span>
        </div>
        <div class="record-body">
            <h4>${location}</h4>
            <div class="record-data">
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1F1F1F"><path d="M14.55,16.55L11,13V8h2v4.17l2.95,2.95l-1.4,1.43ZM11,6V4h2V6H11Zm7,7V11h2v2H18Zm-7,7V18h2v2H11ZM4,13V11H6v2H4Zm8,9q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.35,0 5.68-2.32T20,12T17.68,6.32T12,4T6.33,6.32T4,12t2.33,5.68T12,20Zm0-8Z"/></svg>
                    ${time}
                </span>
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1F1F1F"><path d="M13.41,11.41Q14,10.83 14,10q0-0.83-0.59-1.41T12,8T10.59,8.59T10,10t0.59,1.41T12,12t1.41-0.59ZM12,19.35q3.05-2.8 4.53-5.09Q18,11.98 18,10.2q0-2.73-1.74-4.46Q14.53,4 12,4T7.74,5.74Q6,7.47 6,10.2q0,1.78 1.48,4.06T12,19.35ZM12,22q-4.02-3.43-6.01-6.36T4,10.2Q4,6.45 6.41,4.22T12,2t5.59,2.22T20,10.2q0,2.5-1.99,5.44Q16.03,18.58 12,22Zm0-12Z"/></svg>
                    ${room}
                </span>
            </div>
        </div>
        <div class="booking-actions">
            <button class="record-edit" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1F1F1F"><path d="M5,19H6.43L16.2,9.23L14.78,7.8L5,17.58V19ZM3,21V16.75L16.2,3.57q0.3-0.28 0.66-0.43T17.63,3q0.4,0 0.78,0.15T19.05,3.6L20.43,5q0.3,0.27 0.44,0.65T21,6.4q0,0.4-0.14,0.76T20.43,7.82L7.25,21H3ZM19,6.4L17.6,5L19,6.4ZM15.48,8.52L14.78,7.8L16.2,9.23l-0.72-0.7Z"/></svg>
            </button>
            <button class="record-delete" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#1F1F1F"><path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z"/></svg>
            </button>
        </div>
    `;
    return card;
}

// load booking list
function loadList(list, bookings) {
    if (!list) return;
    list.innerHTML = "";

    if (!bookings.length) {
        list.innerHTML = `<p class="empty-booking">No record now.</p>`;
        return;
    }

    bookings.forEach((booking) => {
       list.appendChild(createBooking(booking));
    });
}

// update icons for history add record button
function updateHistoryAdd() {
    document.querySelectorAll("#history-list .record-edit").forEach((btn) => {
        btn.innerHTML = HISTORY_ADD_HTML;
    });
}

// update total bookings number
function updateBookingCount() {
    if (record && recordCount) {
        const count = record.querySelectorAll(".record").length;
        recordCount.textContent = String(count);
        if (count === 0) record.innerHTML = `<p class="empty-booking">No record now.</p>`;
    }

    if (history && historyCount) {
        const count = history.querySelectorAll(".record").length;
        historyCount.textContent = String(count);
        if (count === 0) history.innerHTML = `<p class="empty-booking">No record now.</p>`;
    }
}

// toggle edit mode for profile
function setEdit(editing, user) {
    isEdit = editing;
    name.disabled = !editing;
    password.disabled = !editing;

    if (editing) {
        name.value = user.name;
        password.value = "";
        password.placeholder = "Enter new password";
        edit.type = "submit";
        edit.classList.add("saving");
        edit.innerHTML = SAVE_HTML;
        name.focus();
    } else {
        name.value = "";
        password.value = "";
        password.placeholder = "••••••••";
        edit.classList.remove("saving");
        edit.innerHTML = EDIT_HTML;
    }
}

function adminHint() {
    const admin= document.querySelector(".admin");
    admin.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        alert("Organization management is not available yet (coming soon).");
    });
}

// ══════════════════════════════ Business Logic ══════════════════════════════
// load booking record + booking history
async function loadBookings(user) {
    try {
        const res = await fetch(`/api/profile-booking?uid=${encodeURIComponent(user.uid)}`);
        const result = await res.json();

        if (!res.ok || !result.ok) {
            record.innerHTML = "<p class=\"empty-booking\">Unable to load booking records.</p>";
            history.innerHTML = "<p class=\"empty-booking\">Unable to load booking records.</p>";
            return;
        }

        bookings = Array.isArray(result.bookings) ? result.bookings : [];
        const historyList = [];
        const recordList = [];
        const now = new Date();

        bookings.forEach(booking => {
            if (isHistory(booking, now)) historyList.push(booking);
            else recordList.push(booking);
        });

        recordCount.textContent = String(recordList.length);
        historyCount.textContent =  String(historyList.length);

        loadList(record, recordList);
        loadList(history, historyList);
        updateHistoryAdd();
    } catch (err) {
        console.error("Profile bookings error: ", err);
        record.innerHTML = "<p class=\"empty-bookings\">Unable to load booking records.</p>";
        history.innerHTML = "<p class=\"empty-bookings\">Unable to load booking records.</p>";
    }
}

// update user information
async function submitProfile(user) {
    const newName = name.value.trim();
    const newPassword = password.value;

    if (!newName) {
        alert("Typing error: Name cannot be empty.");
        name.focus();
        return;
    }

    if (newPassword.length < 8 && newPassword) {
        alert("Typing error: Password length must at least 8.");
        password.focus();
        return;
    }

    if (newPassword.includes(" ")) {
        alert("Typing error: Password cannot contain space.");
        password.focus();
        return;
    }

    try {
        const res = await fetch(`/api/profile-edit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                uid: user.uid,
                name: newName,
                password: newPassword || null
            })
        });
        const result = await res.json();

        // return error when validation check failed
        if (!result.ok || !res.ok) {
            alert(result.message);
            return;
        }

        // readable mode with new data when pass through all validation
        name.placeholder = newName;
        name.value = "";
        user.name = newName;
        if (typeof saveUser === "function") saveUser(user);
        setEdit(false, user);
    } catch (err) {
        console.error("edit fetch error: ", err);
    }
}

// delete record
async function deleteBooking({ bid, uid }) {
    const res = await fetch(`/api/record-delete`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({bid, uid})
    });
    const result = await res.json();

    if (!result.ok || !res.ok) throw new Error(result.message);
    return result;
}

// delete single record
async function clearSingle(item, btn) {
    const bid = item.dataset.bid;
    btn.disabled = true;

    try {
        await deleteBooking({bid : bid});
        item.remove();
        updateBookingCount();
    } catch (err) {
        console.error("delete booking fetch error: ",err);
        btn.disabled = false;
    }
}

// delete all history records
async function clearAll(user) {
    const clearHistory = document.querySelector(".history-delete");
    clearHistory.disabled = true;

    try {
        await deleteBooking({ uid: user.uid });
        history.innerHTML = `<p class="empty-booking">No record now.</p>`;
        historyCount.textContent = "0";
    } catch (err) {
        console.error("clear history error: ",err);
        alert(err.message);
    } finally {
        clearHistory.disabled = false;
    }
}

function updateBooking(item) {
    const target = bookings.find((booking) => Number(booking.bid) === Number(item.dataset.bid));
    sessionStorage.setItem(BOOKING_KEY, JSON.stringify(target));
    window.location.href = "../booking.html";
}

// setup button function
async function setBooking(e) {
    const article = e.target.closest(".record");
    const editBtn = e.target.closest(".record-edit");
    const deleteBtn = e.target.closest(".record-delete");
    if (editBtn) {
        updateBooking(article);
        return;
    }
    if (deleteBtn) await clearSingle(article, deleteBtn);
}

// ══════════════════════════════ Listener ══════════════════════════════
// setup profile page
setupLoginButton(login, openPopup);
adminHint();
access(openPopup, async (user) => {
    console.log("Current User: ", user);
    currentUser = user;
    loadUser(user);
    setEdit(false, user);
    await loadBookings(user);

    const admin = document.querySelectorAll(".admin");
    if (user.role === 0) {
        admin.forEach(item => {
            item.classList.toggle("hide", true);
            item.style.display = "none";
        });
    }
});

edit.addEventListener("click", async () => {
    if (!isEdit) setEdit(true, currentUser);
    else await submitProfile(currentUser);
});

form.addEventListener("submit", (e) => { e.preventDefault(); });

[record, history].filter(Boolean).forEach((item) => {
    item.addEventListener("click", (e) => setBooking(e, currentUser));
});

clearAllBtn.addEventListener("click", () => clearAll(currentUser));